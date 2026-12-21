import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';
import { RouterLink } from '@angular/router';
@Component({
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  readonly evenement = input.required<Evenement>();
  readonly favori = output<Evenement>();

  protected readonly termine = computed(() => this.evenement().date < new Date());
}