import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Chambre, TypeChambre } from '../../models/chambre';
import { ChambreService } from '../../services/chambre.service';
import { messageErreur } from '../../shared/http-error';

@Component({
  selector: 'app-chambre-list',
  imports: [FormsModule],
  templateUrl: './chambre-list.html',
})
export class ChambreList implements OnInit {
  private readonly service = inject(ChambreService);

  protected readonly chambres = signal<Chambre[]>([]);
  protected readonly chargement = signal(true);
  protected readonly erreur = signal<string | null>(null);
  protected readonly succes = signal<string | null>(null);
  protected readonly types: TypeChambre[] = ['SIMPLE', 'DOUBLE', 'TRIPLE'];
  protected idChambre: number | null = null;
  protected numeroChambre: number | null = null;
  protected typeChambre: TypeChambre = 'SIMPLE';

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.chargement.set(true);
    this.service.getAll().subscribe({
      next: (chambres) => { this.chambres.set(chambres); this.chargement.set(false); },
      error: (err) => { this.erreur.set(messageErreur(err, 'Chargement des chambres')); this.chargement.set(false); },
    });
  }

  enregistrer(): void {
    if (this.numeroChambre === null) return;
    const chambre: Chambre = { idChambre: this.idChambre ?? undefined, numeroChambre: this.numeroChambre, typeChambre: this.typeChambre };
    const operation = this.idChambre ? this.service.update(chambre) : this.service.add(chambre);
    operation.subscribe({
      next: () => { this.succes.set(this.idChambre ? 'Chambre modifiée.' : 'Chambre ajoutée.'); this.reinitialiser(); this.charger(); },
      error: (err) => this.erreur.set(messageErreur(err, 'Enregistrement de la chambre')),
    });
  }

  modifier(chambre: Chambre): void {
    this.idChambre = chambre.idChambre ?? null;
    this.numeroChambre = chambre.numeroChambre;
    this.typeChambre = chambre.typeChambre;
  }

  reinitialiser(): void { this.idChambre = null; this.numeroChambre = null; this.typeChambre = 'SIMPLE'; }

  supprimer(chambre: Chambre): void {
    if (!confirm(`Supprimer la chambre n° ${chambre.numeroChambre} ?`)) return;
    this.service.delete(chambre.idChambre!).subscribe({
      next: () => { this.succes.set('Chambre supprimée.'); this.charger(); },
      error: (err) => this.erreur.set(messageErreur(err, 'Suppression de la chambre')),
    });
  }
}
