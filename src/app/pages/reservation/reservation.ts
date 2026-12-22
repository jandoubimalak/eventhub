import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { placesDisponibles } from '../../validateurs/places-disponibles';
import { nomComplet } from '../../validateurs/nom-complet';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-reservation',
  styleUrl: './reservation.css',
  templateUrl: './reservation.html',
})
export class Reservation implements OnInit {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  readonly id = input<string>();

  protected readonly confirme = signal(false);

  protected readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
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

  protected readonly formulaire = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet()],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl<number | null>(1, [
      Validators.required,
      Validators.min(1),
      Validators.max(4),
    ]),
    reglement: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  ngOnInit(): void {
    const controle = this.formulaire.controls.nbPlaces;
    controle.addValidators(placesDisponibles(this.restantes()));
    controle.updateValueAndValidity();
  }

  protected soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const { telephone, nbPlaces } = this.formulaire.getRawValue();
    this.reservations.reserver(Number(this.id()), Number(nbPlaces), telephone);
    this.confirme.set(true);
  }
}