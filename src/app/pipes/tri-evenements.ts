import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], critere: CritereTri): Evenement[] {
    const restantes = (e: Evenement) => e.capacite - e.placesReservees;
    return [...evenements].sort((a, b) => {
      switch (critere) {
        case 'date-asc':
          return a.date.getTime() - b.date.getTime();
        case 'date-desc':
          return b.date.getTime() - a.date.getTime();
        case 'places':
          return restantes(b) - restantes(a);
      }
    });
  }
}