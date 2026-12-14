import { Component, inject } from '@angular/core';
import { Evenements } from '../../services/evenements';

@Component({
  imports: [],
  selector: 'app-liste',
  styleUrl: './liste.css',
  templateUrl: './liste.html',
})
export class Liste {
  private readonly service = inject(Evenements);
  protected readonly evenements = this.service.liste;
}
