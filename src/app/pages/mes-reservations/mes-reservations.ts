import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-mes-reservations',
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations {
  private readonly evenements = inject(Evenements);
  protected readonly reservations = inject(Reservations);

  protected readonly lignes = computed(() =>
    this.reservations.mesReservations().map((reservation) => ({
      reservation,
      evenement: this.evenements.trouver(reservation.evenementId),
    })),
  );

  protected annuler(id: number): void {
    this.reservations.annuler(id);
  }
}