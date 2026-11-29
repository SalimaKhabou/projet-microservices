import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Reservation } from '../../models/reservation';
import { ReservationService } from '../../services/reservation.service';
import { messageErreur } from '../../shared/http-error';

@Component({
  selector: 'app-reservation-list',
  imports: [FormsModule],
  templateUrl: './reservation-list.html',
})
export class ReservationList implements OnInit {
  private readonly service = inject(ReservationService);

  protected readonly reservations = signal<Reservation[]>([]);
  protected readonly chargement = signal(true);
  protected readonly erreur = signal<string | null>(null);
  protected readonly succes = signal<string | null>(null);
  protected idBloc: number | null = null;
  protected cinEtudiant: number | null = null;

  ngOnInit(): void { this.charger(); }

  charger(): void {
    this.chargement.set(true);
    this.service.getAll().subscribe({
      next: (reservations) => { this.reservations.set(reservations); this.chargement.set(false); },
      error: (err) => { this.erreur.set(messageErreur(err, 'Chargement des réservations')); this.chargement.set(false); },
    });
  }

  ajouter(): void {
    if (this.idBloc === null || this.cinEtudiant === null) return;
    this.service.ajouter(this.idBloc, this.cinEtudiant).subscribe({
      next: () => { this.succes.set('Réservation créée.'); this.idBloc = null; this.cinEtudiant = null; this.charger(); },
      error: (err) => this.erreur.set(messageErreur(err, 'Création de la réservation')),
    });
  }

  annuler(cin: number): void {
    if (!confirm(`Annuler la réservation de l'étudiant CIN ${cin} ?`)) return;
    this.service.annuler(cin).subscribe({
      next: () => { this.succes.set('Réservation annulée.'); this.charger(); },
      error: (err) => this.erreur.set(messageErreur(err, 'Annulation de la réservation')),
    });
  }

  supprimer(reservation: Reservation): void {
    if (!confirm(`Supprimer la réservation « ${reservation.idReservation} » ?`)) return;
    this.service.delete(reservation.idReservation).subscribe({
      next: () => { this.succes.set('Réservation supprimée.'); this.charger(); },
      error: (err) => this.erreur.set(messageErreur(err, 'Suppression de la réservation')),
    });
  }

  formatDate(date?: string | null): string {
    if (!date) return '—';
    const value = new Date(date);
    return Number.isNaN(value.getTime()) ? date : value.toLocaleDateString('fr-FR');
  }
}
