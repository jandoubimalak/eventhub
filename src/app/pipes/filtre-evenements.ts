import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(evenements: Evenement[], texte: string, categorie: Categorie | 'toutes'): Evenement[] {
    const t = texte.trim().toLowerCase();
    return evenements.filter(
      (e) =>
        (categorie === 'toutes' || e.categorie === categorie) &&
        (e.titre.toLowerCase().includes(t) || e.club.toLowerCase().includes(t)),
    );
  }
}
