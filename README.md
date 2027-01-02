# Portfolio 2024

Bienvenue dans mon portfolio de 2024 ! Ce référentiel contient une collection de mes projets, compétences et réalisations récentes.

## Aperçu

Ce portfolio est une vitrine de mes compétences en développement, design et autres domaines connexes. Il comprend une variété de projets, allant de petits exercices de codage à des applications plus importantes.

![Vue du site lycdev.tech](public/social-image.png)

## Contenu

- **Projets:** Une liste de mes projets récents avec des descriptions détaillées et des liens vers les projets correspondants.
  
- **Présentation:** Une rapide présentation de moi-même ainsi que mes appétences.

- **Contact:** Un formulaire de contact disponible, ainsi que mon CV.

## Installation

Le projet demande Node 24 (version indiquée dans `.nvmrc`).

```bash
npm ci                 # installe les versions exactes de package-lock.json
npm start              # serveur de développement, http://localhost:3000
npm run build          # construit le site et pré-rend le HTML dans build/
npm run preview        # sert le contenu de build/, http://localhost:4173
npm run lint           # vérifie le code avec ESLint
npm run typecheck      # vérifie les types avec TypeScript
npm test               # lance les tests et les relance à chaque modification
npm test -- --run      # lance les tests une fois
```

Pour ajouter ou mettre à jour une dépendance, utilisez `npm install`, puis commitez `package.json` et `package-lock.json` ensemble.

## Branches

- **`develop`** : branche de travail. Toute évolution part de `develop` et y revient par une pull request.
- **`main`** : version publiée sur [www.lycdev.tech](https://www.lycdev.tech). Elle ne change qu'à la publication, par une pull request de `develop` vers `main`.
- **Correctif urgent** : il part de `main`, y revient par une pull request, puis est reporté dans `develop`.

Chaque pull request vers `develop` ou `main` lance automatiquement le lint, la vérification des types, le build et les tests.

## Comment contribuer

Si vous avez des suggestions pour l'amélioration de mes projets existants, des idées pour de nouveaux projets ou des commentaires généraux, n'hésitez pas à ouvrir une issue ou à soumettre une demande de pull request. Votre contribution est appréciée !

## Contact

Vous pouvez me contacter directement sur mon site :

  **Site Web:** [www.lycdev.tech](https://www.lycdev.tech)

N'hésitez pas à me contacter pour toute question, opportunité ou collaboration potentielle.

Merci d'avoir visité mon portfolio !
