import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Categorie } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nouvel-evenement',
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);

  protected readonly formulaire = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', { nonNullable: true }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, dateFuture()],
    }),
    capacite: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^\d+$/),
    ]),
    gratuit: new FormControl(true, { nonNullable: true }),
  });

  protected publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const valeurs = this.formulaire.getRawValue();
    const nouveau = this.evenements.ajouter({
      titre: valeurs.titre,
      description: valeurs.description,
      categorie: valeurs.categorie,
      club: valeurs.club,
      lieu: valeurs.lieu,
      date: new Date(valeurs.date),
      capacite: Number(valeurs.capacite),
      gratuit: valeurs.gratuit,
    });
    this.router.navigate(['/evenements', nouveau.id]);
  }
}