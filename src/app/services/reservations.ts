import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly evenements = inject(Evenements);
  private readonly session = inject(Session);

  private readonly _liste = signal<Reservation[]>([]);

  readonly mesReservations = computed(() => {
    const utilisateur = this.session.utilisateur();
    return utilisateur ? this._liste().filter((r) => r.email === utilisateur.email) : [];
  });
  readonly nombre = computed(() => this.mesReservations().length);

  dejaReserve(evenementId: number): boolean {
    return this.mesReservations().some((r) => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string): void {
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) {
      return;
    }
    const id = Math.max(0, ...this._liste().map((r) => r.id)) + 1;
    const reservation: Reservation = {
      id,
      evenementId,
      email: utilisateur.email,
      nbPlaces,
      telephone,
      dateReservation: new Date(),
    };
    this._liste.update((liste) => [...liste, reservation]);
    this.evenements.ajouterPlaces(evenementId, nbPlaces);
  }
    annuler(id: number): void {
    const reservation = this._liste().find((r) => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.ajouterPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}