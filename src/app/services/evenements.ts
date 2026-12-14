import { Service, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Service()
export class Evenements {
  private readonly _liste = signal<Evenement[]>(EVENEMENTS);
  readonly liste = this._liste.asReadonly();
}
