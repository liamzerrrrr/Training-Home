# ⚽ Training Home

Application web pour gérer et tirer au sort les consignes d'un jeu d'entraînement
football pour enfants, installé au sol d'un appartement. Usage 100 % numérique
sur écran : tablette ou téléphone posé au sol pendant le jeu, desktop pour
préparer les séances.

## Les 4 zones du parcours

| Zone | Thème | Matériel au sol |
| --- | --- | --- |
| ⚡ Zone Éclair | Vitesse | Échelle de rythme 10 barreaux, dégradé bleu → rouge |
| 🎯 Zone Maestro | Précision & contrôle | Base de départ, flèches, cible stop/contrôle |
| 🌀 Zone Feinte | Appuis & changements de direction | Empreintes zigzag (bleu = pied gauche, rouge = pied droit) |
| 🏁 Zone Slalom | Conduite de balle | 8 plots colorés (jaune, vert, violet, orange) |

## Fonctionnalités

- **🎲 Pioche** : tirage aléatoire d'une consigne (globale ou filtrée par zone),
  affichée plein écran, gros texte lisible de loin par l'enfant, avec bouton
  « Retirer » si elle ne convient pas.
- **🏟 Mode séance** : enchaîne 3, 5, 7 ou 10 consignes tirées au hasard sans
  doublon, avec chrono de circuit optionnel et temps intermédiaire à chaque
  consigne.
- **📚 Bibliothèque** : 30 consignes de départ réparties sur les 4 zones,
  filtrables par zone, modifiables, supprimables, plus un formulaire pour créer
  les siennes (titre, zone, texte, type d'objectif : chrono / répétitions /
  précision / sans faute / chrono cumulé).
- **⏱ Chronomètre intégré** : sur chaque consigne de type chrono, gros contrôles
  démarrer / pause / stop / réinitialiser, bips sonores optionnels (Web Audio).
- **📈 Historique & progrès** : chaque chrono est enregistré avec date et heure,
  lié à sa consigne ou à son circuit. Liste filtrable par zone et par exercice,
  record personnel mis en évidence (★), mini graphique de progression par
  exercice.
- **🗺 Vue des zones** : schéma visuel des 4 zones avec leur couleur signature.

Les données (consignes, historique, réglages) sont persistées en
`localStorage` — aucune inscription, aucun serveur nécessaire.

## Lancer le projet

```bash
npm install
npm run dev       # serveur de développement
npm run build     # build de production
npm run preview   # prévisualiser le build
```

## Tests

La logique métier (machine à états du chronomètre, tirage aléatoire, formats)
est écrite en modules purs avec horloge et générateur aléatoire injectables,
et couverte par des tests Vitest :

```bash
npx vitest run
```

## Structure

```
src/
  data/zones.js        # définition des 4 zones + types d'objectifs
  data/seed.js         # 30 consignes de départ
  lib/timer.js         # machine à états du chrono (pure, testée)
  lib/random.js        # tirage aléatoire + construction de séance (pur, testé)
  lib/history.js       # records et progression par exercice
  lib/storage.js       # persistance localStorage
  lib/beep.js          # bips Web Audio
  hooks/useTimer.js    # hook React autour du chrono
  hooks/useAppData.js  # état global : consignes, historique, réglages
  components/          # écrans : Pioche, Séance, Bibliothèque, Zones, Historique
```
