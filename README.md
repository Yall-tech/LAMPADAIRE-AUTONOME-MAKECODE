# LAMPADAIRE AUTONOME pour micro:bit sur MakeCode

Extension MakeCode pour construire un lampadaire autonome. Le menu **LAMPADAIRE AUTONOME** contient deux sous-menus.

## Actionneur
Module Grove Chainable RGB LED 104020048 (les chaînes de LEDs ne sont pas prises en compte) :
- `Configurer broches LED RGB CLOCK # DATA #` (par défaut CLOCK = P8, DATA = P14)
- `Paramétrer LED RGB à R # G # B #` (valeurs de 0 à 255)

## Capteur
- `CAPTEUR DE LUMINOSITE sur #` : Grove Light Sensor v1.3 (entrée analogique, valeur de 0 à 1023, par défaut P0)
- `CAPTEUR PIR sur #` : capteur de mouvement PIR en lecture analogique (environ 0 au repos, 834 à 1012 lors d'un mouvement, seuil de détection 400), vrai si un mouvement est détecté (par défaut P2)

## Câblage conseillé (shield BitMaker V2)
- LED RGB : connecteur Grove P8/P14
- Capteur de luminosité : connecteur Grove P0/P1
- Capteur PIR : connecteur Grove P2/P12
- Les capteurs sont lus en analogique : seules les broches P0, P1, P2 (et P3, P4, P10, partagées avec l'écran) conviennent.
- Placer l'inverseur de niveau logique du shield sur 3,3 V.

## Installation
Dans un projet MakeCode, ouvrir **Extensions**, puis entrer l'URL du projet :
https://github.com/Yall-tech/LAMPADAIRE-AUTONOME-MAKECODE
