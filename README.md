# EventHub

Plateforme de gestion et de réservation des événements des clubs étudiants.
Mini-projet Angular 22 — ISET Radès — 2026-2027.

## Lancer le projet

```bash
npm install
ng serve --open
```

L'application s'ouvre sur http://localhost:4200.

## Comptes de démonstration

| E-mail | Mot de passe | Rôle |
|---|---|---|
| etudiant@iset.tn | etudiant123 | étudiant |
| club@iset.tn | club123 | organisateur |

L'authentification est simulée côté client : elle ne protège pas de vraies données.
Les données sont en mémoire : actualiser la page les remet à zéro.

## Exigences réalisées

| Exigence | État |
|---|---|
| EF-01 Structure (en-tête, router-outlet, pied de page en `@defer`) | Réalisée |
| EF-02 Liste des événements (cartes, `@for`, `@switch`, favoris) | Réalisée |
| EF-03 Recherche, filtre, tri et 3 pipes | Réalisée |
| EF-04 Détail d'un événement | Réalisée |
| EF-05 Connexion et guards | Réalisée |
| EF-06 Réservation de places | Réalisée |
| EF-07 Mes réservations | Réalisée |
| EF-08 Création d'un événement | Réalisée |
| EF-09 Page introuvable | Réalisée |

## Bonus

- Interface responsive en CSS écrit à la main.

## Captures d'écran

![Liste](docs/liste.png)
![Détail](docs/detail.png)
![Réservation](docs/reservation.png)
![Création](docs/creation.png)

## Difficultés rencontrées

- Des erreurs de compilation dues à des oublis (un import, un fichier, une méthode de service) : je les ai résolues en lisant le message d'erreur du terminal.
- Comprendre comment le validateur `placesDisponibles` connaît les places restantes : il est créé avec ce nombre en paramètre.
- Comprendre pourquoi le compteur de l'en-tête se met à jour : tous les composants lisent les mêmes signals dans un service partagé.
- Les pipes purs, et pourquoi il faut copier le tableau avant de le trier.
