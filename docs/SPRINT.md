# Sprint en cours : Changer les pièces

**But** : en partie libre, le joueur peut remplacer ses pièces par trois nouvelles.
**Hors périmètre** : changer les pièces dans le défi du jour, changer une seule pièce, gagner des changements en jouant.
**Branche** : `claude/project-thread-bn2isb`, créée depuis `sprint/release`

## Stories

- [x] **K-43 — Changer les pièces du plateau**
  - En partie libre, un bouton rond à gauche du bouton d'annulation remplace tout le plateau par trois nouvelles pièces, même si une ou deux ont déjà été posées. Grille, score, série et statistiques ne changent pas.
  - Trois changements par partie (`REROLLS_PER_GAME` dans `src/game/reroll.ts`) ; le nombre restant est affiché sur le bouton.
  - Au moins une des nouvelles pièces peut toujours être posée : un changement ne termine jamais la partie.
  - Un changement ne s'annule pas, et le coup joué juste avant non plus.
  - Le bouton est inactif quand il ne reste plus de changement ou que la partie est finie, et sans effet pendant qu'une pièce est tenue.
  - Pas de bouton dans le défi du jour.
  - Tests sur la logique de changement.

- [x] **K-44 — Continuer une partie bloquée**
  - En partie libre, quand plus aucune pièce ne rentre et qu'il reste un changement, la partie ne se termine pas : le plateau se couvre du message « Plus aucune pièce ne rentre » et d'un bouton « Changer les pièces (N) ».
  - Le changement donne au moins une pièce qui rentre, et la partie continue. Annuler le dernier coup reste possible.
  - Sans changement restant, et dans le défi du jour, la partie se termine comme avant.
  - Tests sur la fin de partie avec et sans changement restant.

## Questions ouvertes
_L'agent note ici ce qui le bloque._
- Moussa a validé K-44 le 26 décembre 2026, mais `docs/SPEC.md` n'a pas été modifié. Lignes proposées :
  - sous « Partie libre » : « Le joueur peut remplacer tout son plateau par trois nouvelles pièces, trois fois par partie. »
  - sous « Fin de partie » : « En partie libre, la partie continue tant qu'il reste un changement de pièces. »

## Revue de sprint

### Branche
`claude/project-thread-bn2isb`, créée depuis `sprint/release`, qui n'est pas encore dans `main`. Le nom ne suit pas `sprint/<nom>` : c'est la seule branche que l'agent peut pousser depuis cet environnement. Non fusionnée : c'est Moussa qui fusionne après validation.

### Ce qui a été livré
- **K-43** `src/game/reroll.ts` (règle pure, testée), `src/components/RerollButton.tsx` (bouton de 44 pt, « Changer les pièces » et nombre restant pour VoiceOver), `reroll`, `rerollsLeft` et `canReroll` dans `src/hooks/useGame.ts`. Le changement joue le son et la vibration de la prise d'une pièce.
- **K-44** `isStuck` et le paramètre `canReroll` de `playMove` dans `src/game/moves.ts`, `src/components/StuckNotice.tsx` (message et bouton sur le plateau).
- La revue du sprint précédent est dans `docs/reviews/undo.md` ; sa liste de contrôle reste à dérouler.

### Comment le vérifier
- `npm run check` : sans erreur ni avertissement, 251 tests réussis.
- **Non vérifié** : l'app n'a pas été lancée. Il n'y a ni simulateur ni téléphone dans cet environnement, donc aucune capture, aucun passage de la boucle d'intégration, et le scénario `stress` n'a pas été relancé.

### Liste de contrôle à dérouler à la main
Dans Expo Go, le bouton d'outils flottant peut recouvrir les boutons du haut : déplace-le d'abord.

| # | Action | Ce que tu dois observer |
|---|---|---|
| 1 | Ouvrir une partie libre | Deux flèches opposées avec un « 3 » jaune, à gauche de la flèche d'annulation ; « PARTIE LIBRE » ne touche aucun bouton |
| 2 | Toucher le bouton | Trois nouvelles pièces apparaissent, le compteur passe à 2, le score ne bouge pas |
| 3 | Poser une pièce, puis changer | Le plateau est de nouveau complet, la grille ne bouge pas, la flèche d'annulation s'atténue |
| 4 | Poser une pièce après un changement, puis annuler | La pièce revient, le compteur ne bouge pas |
| 5 | Utiliser les trois changements | Le compteur affiche 0 et le bouton est atténué |
| 6 | Tenir une pièce et toucher le bouton d'un autre doigt | Rien ne se passe |
| 7 | Commencer une nouvelle partie libre | Le compteur est revenu à 3 |
| 8 | Ouvrir le défi du jour | Ni changement, ni annulation ; le titre reste centré |
| 9 | `EXPO_PUBLIC_SAMPLE_GAME=end`, poser le point jaune en haut à gauche | Après une demi-seconde, « Plus aucune pièce ne rentre » et « Changer les pièces (3) » couvrent le plateau ; la partie n'est pas finie |
| 10 | Toucher « Changer les pièces (3) » | Le message disparaît, au moins une nouvelle pièce rentre, le compteur passe à 2 |
| 11 | Revenir au même blocage et toucher la flèche d'annulation | Le message disparaît et la pièce revient dans le plateau |
| 12 | Se bloquer une fois les trois changements utilisés | La partie se termine, avec l'écran de fin |
| 13 | Relancer le scénario `stress` | Zéro `[KUBO-DIVERGENCE]` |

### Dépendances ajoutées et pourquoi
- Aucune.

### Écarts par rapport au plan
- Le bouton n'a pas de maquette : sa forme et sa place sont un choix de l'agent.
- En partie libre, le titre est centré entre le bouton retour et les deux boutons de droite, donc un peu à gauche du milieu de l'écran.
- `EXPO_PUBLIC_SAMPLE_GAME=end` ne termine plus la partie en un coup : il faut d'abord utiliser les trois changements.
- La fusion de K-43 a précédé K-44 : K-44 a sa propre pull request.
