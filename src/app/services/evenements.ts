import { Service, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Service()
export class Evenements {
  private readonly _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._liste().find((e) => e.id === id);
  }
  ajouterPlaces(id: number, nbPlaces: number): void {
    this._liste.update((liste) =>
      liste.map((e) => (e.id === id ? { ...e, placesReservees: e.placesReservees + nbPlaces } : e)),
    );
  }
}