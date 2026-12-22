import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie, Evenement } from '../../modeles/evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { CritereTri, TriEvenements } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  imports: [FormsModule, CarteEvenement, FiltreEvenements, TriEvenements],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  private readonly service = inject(Evenements);
  protected readonly evenements = this.service.liste;
  protected readonly nbFavoris = signal(0);

  protected readonly recherche = signal('');
  protected readonly categorie = signal<Categorie | 'toutes'>('toutes');
  protected readonly tri = signal<CritereTri>('date-asc');

  protected changerCategorie(evenement: Event): void {
    const valeur = (evenement.target as HTMLSelectElement).value;
    this.categorie.set(valeur as Categorie | 'toutes');
  }

  protected changerTri(evenement: Event): void {
    const valeur = (evenement.target as HTMLSelectElement).value;
    this.tri.set(valeur as CritereTri);
  }

  protected ajouterFavori(e: Evenement): void {
    this.nbFavoris.update((n) => n + 1);
  }
}