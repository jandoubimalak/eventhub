import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations'; ;
@Component({
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces],
  selector: 'app-detail',
  styleUrl: './detail.css',
  templateUrl: './detail.html',
})
export class Detail {
  private readonly service = inject(Evenements);
  private readonly reservations = inject(Reservations);
  readonly id = input<string>();

  protected readonly evenement = computed(() => this.service.trouver(Number(this.id())));
  protected readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });
  protected readonly termine = computed(() => {
    const e = this.evenement();
    return e ? e.date < new Date() : false;
  });
  protected readonly dejaInscrit = computed(() =>
    this.reservations.dejaReserve(Number(this.id())),
  );
}