import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Bloc } from '../../models/bloc';
import { BlocService } from '../../services/bloc.service';
import { messageErreur } from '../../shared/http-error';

@Component({
  selector: 'app-bloc-list',
  imports: [FormsModule],
  templateUrl: './bloc-list.html',
})
export class BlocList implements OnInit {
  private readonly service = inject(BlocService);

  protected readonly blocs = signal<Bloc[]>([]);
  protected readonly chargement = signal(true);
  protected readonly erreur = signal<string | null>(null);
  protected readonly succes = signal<string | null>(null);
  protected nomBloc = '';
  protected capaciteBloc: number | null = null;
  protected idBloc: number | null = null;

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.chargement.set(true);
    this.service.getAll().subscribe({
      next: (blocs) => { this.blocs.set(blocs); this.chargement.set(false); },
      error: (err) => { this.erreur.set(messageErreur(err, 'Chargement des blocs')); this.chargement.set(false); },
    });
  }

  enregistrer(): void {
    if (!this.nomBloc.trim() || this.capaciteBloc === null) return;
    const bloc: Bloc = { idBloc: this.idBloc ?? undefined, nomBloc: this.nomBloc.trim(), capaciteBloc: this.capaciteBloc };
    const operation = this.idBloc ? this.service.update(bloc) : this.service.add(bloc);
    operation.subscribe({
      next: () => {
        this.succes.set(this.idBloc ? 'Bloc modifié.' : 'Bloc ajouté.');
        this.reinitialiser();
        this.charger();
      },
      error: (err) => this.erreur.set(messageErreur(err, 'Enregistrement du bloc')),
    });
  }

  modifier(bloc: Bloc): void {
    this.idBloc = bloc.idBloc ?? null;
    this.nomBloc = bloc.nomBloc;
    this.capaciteBloc = bloc.capaciteBloc;
  }

  reinitialiser(): void {
    this.idBloc = null;
    this.nomBloc = '';
    this.capaciteBloc = null;
  }

  supprimer(bloc: Bloc): void {
    if (!confirm(`Supprimer le bloc « ${bloc.nomBloc} » ?`)) return;
    this.service.delete(bloc.idBloc!).subscribe({
      next: () => { this.succes.set('Bloc supprimé.'); this.charger(); },
      error: (err) => this.erreur.set(messageErreur(err, 'Suppression du bloc')),
    });
  }
}
