import { Component, inject, signal } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  imports: [CarteEvenement],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  private readonly service = inject(Evenements);
  protected readonly evenements = this.service.liste;
  protected readonly nbFavoris = signal(0);

  protected ajouterFavori(e: Evenement): void {
    this.nbFavoris.update((n) => n + 1);
  }
}
