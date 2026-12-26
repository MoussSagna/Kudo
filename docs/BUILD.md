# Kubo — produire un build

Ce document explique comment obtenir une version de Kubo installable hors d'Expo Go.
Les builds se font dans le cloud avec EAS Build. Ce qui est marqué **Moussa** demande ton intervention.

## Ce qui marche, et ce qui ne marche pas
- **Vérifié : build EAS avec Xcode 26.6 sous SDK 57.** Le build iOS `simulator` du 9 octobre 2026 démarre sans planter sur le simulateur iOS 27 : splash natif, animation de lancement sans flash, tutoriel, accueil, aucun outil de développement.
- **SDK 58 et Xcode 27.2** sont maintenant configurés. SDK 58 adopte le cycle de vie « UIScene » requis par iOS 27 ; le build local et les builds natifs SDK 58 restent à vérifier.

## Ce qui est en place
- `app.json` : nom « Kubo », identifiant `com.moussasagna.kubo` (iOS et Android), portrait, iPhone uniquement, icône, icône adaptative Android, splash natif sur fond `#12162B`, et le lien vers le projet EAS `@mousgamee/kubo` (`extra.eas.projectId`, `owner`).
- `eas.json` : trois profils, chacun avec son canal EAS Update du même nom.
  - `simulator` : build iOS pour le simulateur, sans signature ni compte Apple.
  - `preview` : installation interne, hors stores. iOS : un `.ipa` signé pour les appareils enregistrés. Android : un `.apk`.
  - `production` : build pour les stores, numéro de build incrémenté automatiquement. Non utilisé pour l'instant.
- **Image de compilation iOS** : `macos-tahoe-26.6-xcode-27.2`, fixée dans les trois profils. Cette image est documentée par EAS ; SDK 58 adopte le cycle de vie iOS 27.
- Projet EAS : <https://expo.dev/accounts/mousgamee/projects/kubo>. La clé de signature Android a été créée par EAS au premier build et y est conservée.
- Les outils de développement (variables `EXPO_PUBLIC_*`, scénario `stress`) sont ignorés dans tout build qui n'est pas en mode développement.

## Ce qui demande ton intervention
| Étape | Pourquoi |
|---|---|
| `eas login` | La connexion à ton compte Expo se fait dans ton terminal ; l'agent ne saisit jamais d'identifiants |
| Compte Apple Developer (payant) | Obligatoire pour installer un build sur un iPhone hors Expo Go |
| Enregistrer ton iPhone (`eas device:create`) | Un build interne iOS ne s'installe que sur les appareils déclarés |
| Répondre aux questions d'EAS sur les certificats Apple | EAS crée et garde le certificat et le profil de provisionnement ; il te demande ton identifiant Apple |
| Autoriser l'installation sur le téléphone | iOS : mode développeur à activer. Android : autoriser les sources inconnues |

## Avant tout build
```
npm install
npm run check
eas whoami
```
`npm run check` doit passer sans erreur ni avertissement. `eas whoami` doit afficher ton compte ; sinon, `eas login` (**Moussa**). EAS envoie les fichiers suivis par git : committe avant de lancer un build.

## Build iOS pour le simulateur
Sans compte Apple. C'est le moyen de vérifier la version finale sur ton Mac.
```
eas build --platform ios --profile simulator
```
1. À la fin (une dizaine de minutes), EAS affiche le lien d'une archive `.tar.gz`. Télécharge-la et décompresse-la : elle contient `Kubo.app`.
2. Ouvre un simulateur, puis installe et lance :
   ```
   xcrun simctl install booted Kubo.app
   xcrun simctl launch booted com.moussasagna.kubo
   ```
   Tu peux aussi répondre « oui » quand `eas build` propose d'installer le build sur le simulateur.

## Build iOS installable sur ton iPhone
1. **Moussa** — enregistre ton iPhone, une seule fois :
   ```
   eas device:create
   ```
   La commande donne un lien ou un QR code à ouvrir sur l'iPhone, qui installe un profil d'enregistrement.
2. **Moussa** — lance le build :
   ```
   eas build --platform ios --profile preview
   ```
   Au premier lancement, EAS demande ton identifiant Apple et propose de créer le certificat et le profil : accepte.
3. À la fin, EAS affiche un lien et un QR code. Ouvre-le sur l'iPhone et installe.
4. Au premier lancement de l'app, iOS peut demander d'activer le mode développeur : Réglages › Confidentialité et sécurité › Mode développeur, puis redémarrage.

Si tu ajoutes un autre iPhone plus tard, refais `eas device:create` puis un nouveau build : la liste des appareils est figée dans chaque build.
Ce build n'a pas encore été fait : seul le build `simulator` a été vérifié.

## APK Android
```
eas build --platform android --profile preview
```
1. Télécharge le `.apk` depuis le lien affiché, ou scanne le QR code sur le téléphone.
2. Sur le téléphone, autorise l'installation depuis cette source si Android le demande.

Aucun compte Google n'est nécessaire pour un APK installé à la main. Android n'a pas été testé pendant le développement : prévois une vérification complète sur le premier APK.

## Ouvrir Kubo dans Expo Go
Le projet utilise maintenant Expo SDK 58, requis par la version actuelle d'Expo Go sur iPhone. La mise à jour SDK 58 est publiée sur le canal `preview`.

**Lancement local**
```
npm install
npm run start
```
Ouvre Expo Go SDK 58 et scanne le QR code affiché dans le terminal. Le téléphone et le Mac doivent être sur le même réseau. Sur iPhone, Expo Go peut demander une connexion pour les projets lancés en mode développement.

**Version hébergée avec EAS Update**
Pour publier les prochaines modifications, après les avoir commitées :
```
npm run check
eas update --channel preview --environment preview --message "Upgrade to Expo SDK 58"
```
Le QR code permanent est `docs/kubo-expo-go-qr.svg`, ou cette page : <https://qr.expo.dev/eas-update?projectId=2e1e7757-6391-46fa-bde8-0897acc36bde&runtimeVersion=exposdk:58.0.0&channel=preview>. Il ouvre la mise à jour SDK 58 publiée et continuera de pointer vers les publications suivantes.

Mise à jour publiée le 29 novembre 2026 : <https://expo.dev/accounts/mousgamee/projects/kubo/updates/bcde6b8f-3d5a-45d0-827c-309062ba2b96>.

**Ce que dit la documentation d'Expo**
- Page [Updates](https://docs.expo.dev/versions/latest/sdk/updates/) : « To test the content of an update in Expo Go, run eas update and then browse to the update in Expo Go. » Avec deux réserves : cela « only simulates what an update will look like in your app » et « only updates using Expo Go-compatible libraries are supported ». Kubo n'utilise que des bibliothèques présentes dans Expo Go.
- Page [qr.expo.dev](https://docs.expo.dev/more/qr-codes/) : les QR codes d'EAS Update servent à ouvrir une mise à jour « in development builds and Expo Go ».
- Le projet utilise la politique `sdkVersion`, qui donne `exposdk:58.0.0`.
- Annonce [Login now required for running projects in Expo Go](https://expo.dev/changelog/expo-go-57-login) : sur iPhone, Expo Go exige une connexion pour lancer un projet « in development mode ». Elle ne dit pas si une mise à jour publiée l'exige aussi : à vérifier sur ton iPhone. Si Expo Go la demande, chaque testeur devra créer un compte Expo gratuit.
Après publication, le lien et le QR code restent les mêmes à chaque nouvelle version ; les testeurs retrouvent la mise à jour en les rouvrant.

**Limites**
- Le bouton d'outils d'Expo Go (roue bleue) flotte par-dessus l'app, et recouvre le bouton des réglages en haut à droite tant qu'on ne le déplace pas.
- L'icône, le nom sous l'icône et le splash natif sont ceux d'Expo Go, pas ceux de Kubo.
- Quand Expo Go passera à un SDK ultérieur, il n'ouvrira plus cette version : il faudra migrer le projet.
- La politique `sdkVersion` s'applique aussi aux builds : un build et une mise à jour du même SDK sont considérés comme compatibles. Ne publie pas sur le canal d'un build une mise à jour qui dépend d'un module natif absent de ce build.

## Build local
```
npx expo run:ios --configuration Release --no-bundler
```
- SDK 57 plantait au lancement avec Xcode 27. SDK 58 ajoute le cycle de vie UIScene requis ; le build local sous SDK 58 n'a pas encore été vérifié.
- **Le chemin du projet ne doit contenir aucun espace**, sinon la compilation échoue dans un script d'`expo-constants` (« No such file or directory »). Le dossier de travail `~/dev/kubo` convient.
- La commande génère le dossier `ios/` (ignoré par git) et modifie les scripts `ios` et `android` de `package.json` : annule ce changement avec `git checkout package.json` pour garder le lancement dans Expo Go.

## Liste de contrôle sur le build installé
| # | Action | Ce que tu dois observer |
|---|---|---|
| 1 | Écran d'accueil du téléphone | L'icône de Kubo, avec « Kubo » dessous |
| 2 | Premier lancement | Splash natif sur fond bleu nuit, puis l'animation du logo, sans flash blanc |
| 3 | Suite du premier lancement | Le tutoriel en trois étapes, puis l'accueil |
| 4 | Défi du jour | Une partie complète, sons et vibrations, écran de fin avec « Prochain défi dans… » |
| 5 | Partie libre | Une partie complète, le meilleur score est conservé |
| 6 | Réglages | Les deux interrupteurs, « Revoir le tutoriel », la version |
| 7 | Fermer et rouvrir | Pas de tutoriel la deuxième fois ; défi, série et réglages conservés |
| 8 | VoiceOver sur l'accueil et les réglages | Chaque bouton est annoncé en français, les interrupteurs disent leur état |
| 9 | Nulle part | Aucun bouton d'outils, aucune date ni partie d'exemple |
