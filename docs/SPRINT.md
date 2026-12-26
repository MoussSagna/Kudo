# Sprint en cours : Annuler un coup

**But** : en partie libre, le joueur peut revenir sur son dernier coup.
**Hors périmètre** : annuler dans le défi du jour, annuler plusieurs coups de suite, annuler après la fin de partie.
**Branche** : `claude/project-thread-rvm93m`, créée depuis `sprint/release`

## Stories

- [x] **K-42 — Annuler le dernier coup**
  - En partie libre, un bouton rond en haut à droite de l'écran de jeu annule le dernier coup : grille, plateau, score, série et statistiques redeviennent ce qu'ils étaient avant la pose.
  - Un seul coup en arrière : après une annulation, le bouton est inactif jusqu'à la pose suivante. Le nombre d'annulations par partie n'est pas limité.
  - Si le coup annulé avait fait venir trois nouvelles pièces, l'ancien plateau revient ; les mêmes nouvelles pièces arriveront ensuite.
  - Le bouton est inactif avant le premier coup et une fois la partie finie, et sans effet pendant qu'une pièce est tenue.
  - Pas de bouton dans le défi du jour.
  - Tests sur la logique d'annulation.

## Questions ouvertes
_L'agent note ici ce qui le bloque._
- `docs/SPEC.md` ne parle pas d'annulation. Il n'a pas été modifié ; ligne proposée sous « Partie libre » : « Le dernier coup peut être annulé, une fois par pose, tant que la partie n'est pas finie. »

## Revue de sprint

### Branche
`claude/project-thread-rvm93m`, créée depuis `sprint/release`, qui n'est pas encore dans `main`. Le nom ne suit pas `sprint/<nom>` : c'est la seule branche que l'agent peut pousser depuis cet environnement. Non fusionnée : c'est Moussa qui fusionne après validation.

### Ce qui a été livré
- **K-42** `src/game/undo.ts` (règle pure, testée), `src/components/UndoButton.tsx` (bouton de 44 pt, « Annuler le dernier coup » pour VoiceOver), `undo` et `canUndo` dans `src/hooks/useGame.ts`. L'annulation joue le son et la vibration de la prise d'une pièce.
- Le plateau est recréé à chaque nouveau tirage, pour qu'un doigt resté sur une ancienne pièce ne bloque pas les nouvelles.

### Comment le vérifier
- `npm run check` : sans erreur ni avertissement, 243 tests réussis.
- **Non vérifié** : l'app n'a pas été lancée. Il n'y a ni simulateur ni téléphone dans cet environnement, donc aucune capture, aucun passage de la boucle d'intégration, et le scénario `stress` n'a pas été relancé.

### Liste de contrôle à dérouler à la main
Dans Expo Go, le bouton d'outils flottant peut recouvrir le bouton d'annulation : déplace-le d'abord.

| # | Action | Ce que tu dois observer |
|---|---|---|
| 1 | Ouvrir une partie libre | Flèche de retour en haut à droite, atténuée |
| 2 | Poser une pièce, puis annuler | La pièce revient à sa place dans le plateau, le score revient à 0, la flèche s'atténue |
| 3 | Effacer une ligne, puis annuler, y compris pendant l'animation | Les blocs de la ligne reviennent, le score et la série aussi |
| 4 | Poser la troisième pièce du plateau, annuler, puis la reposer | L'ancien plateau revient avec cette seule pièce ; après la pose, les mêmes trois nouvelles pièces arrivent |
| 5 | Tenir une pièce et toucher la flèche d'un autre doigt | Rien ne se passe |
| 6 | Ouvrir le défi du jour | Pas de flèche |
| 7 | Relancer le scénario `stress` | Zéro `[KUBO-DIVERGENCE]` |

### Dépendances ajoutées et pourquoi
- Aucune.

### Écarts par rapport au plan
- `docs/design/jeu.png` montre un bouton pause en haut à droite, jamais développé : le bouton d'annulation prend cette place en partie libre. Il n'a pas de maquette, sa forme est un choix de l'agent.
- L'annulation est immédiate, sans animation de retour.
