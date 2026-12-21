import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  readonly retour = input<string>();

  protected readonly erreur = signal(false);

  protected readonly formulaire = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    motDePasse: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  protected soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.formulaire.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      const retour = this.retour();
      this.router.navigateByUrl(retour && retour.startsWith('/') ? retour : '/evenements');
    } else {
      this.erreur.set(true);
    }
  }
}