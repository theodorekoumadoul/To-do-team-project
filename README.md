# To-do-team-project# ToDo Team Project

Mini application de liste de tâches (To-Do List) réalisée en équipe dans le cadre du cours *Outils et méthodes de développement* (L2-S3, Développement des Applications Web et Mobile, ENASTIC, année 2025-2026).

L'objectif pédagogique est de pratiquer le travail en équipe avec Git et GitHub : branches, Pull Requests, code review et résolution de conflits.

## Fonctionnalités

- Ajouter une tâche (bouton **Ajouter** ou touche **Entrée**).
- Refuser l'ajout d'une tâche vide (le champ passe en rouge).
- Supprimer une tâche avec le bouton **Supprimer**.
- Marquer une tâche comme terminée en cliquant sur son texte (le texte est barré, un second clic annule).
- Affichage adapté aux écrans de téléphone (responsive).

## Lancer l'application

Aucune installation n'est nécessaire.

1. Cloner le dépôt : `git clone https://github.com/<pseudo-du-propriétaire>/todo-team-project.git`
2. Ouvrir le dossier `todo-team-project`.
3. Ouvrir le fichier `index.html` dans un navigateur (double-clic, ou clic droit puis « Ouvrir avec »).

## Structure du projet

```
todo-team-project/
├── index.html    structure de la page
├── style.css     mise en forme et responsive
├── script.js     logique : ajout, suppression, tâche terminée
└── README.md     ce fichier
```

## L'équipe

| Étudiant | Nom | Pseudo GitHub | Rôle | Branche |
|---|---|---|---|---|
TEBOUBE GUINBA YVES-teboubeyves-dev-collaborateur, HTML | `feature/html` |
ISSAKA SALEH GAO-issakasaleh86-star-collaborateur, CSS | `feature/css` |
 KOUMANDOUL KASSIGUE THEODORE-theodorekoumandoul-chef du depot, JavaScript : ajout et suppression | `feature/javascript` |
NDOUBAHIDI NARCISSE-narcissendoubahidinoudjilengar-prog-collaborateur, JavaScript : tâche terminée, README | `feature/js-done`, `feature/readme` |

## Méthode de travail

- La branche `main` contient toujours la version qui fonctionne. Personne n'y code directement.
- Chaque étudiant travaille sur sa propre branche `feature/...`.
- Chaque modification passe par une **Pull Request** relue par un autre membre de l'équipe avant d'être fusionnée.
- Relectures : A est relu par B, B par C, C par D, D par A.
- Les messages de commit sont rédigés en français et décrivent le changement (par exemple « Ajout interface HTML »).

## Outils

- Git et GitHub (gestion de version et collaboration)
- Visual Studio Code (éditeur)
- HTML, CSS et JavaScript (sans framework ni bibliothèque)

## Limites connues

- Les tâches ne sont pas sauvegardées : recharger la page efface la liste.
- Pas de modification du texte d'une tâche après son ajout.

## Améliorations possibles

- Sauvegarder les tâches dans le navigateur.
- Ajouter un compteur de tâches restantes.
- Proposer un mode sombre.
