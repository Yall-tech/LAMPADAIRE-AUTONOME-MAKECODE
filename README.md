# LAMPADAIRE AUTONOME pour micro:bit sur MakeCode

Extension MakeCode pour construire un lampadaire autonome. Le menu **LAMPADAIRE AUTONOME** contient deux sous-menus.

## Actionneur
Module Grove Chainable RGB LED 104020048 (les chaînes de LEDs ne sont pas prises en compte) :
- `Configurer broches LED RGB CLOCK # DATA #` (par défaut CLOCK = P0, DATA = P1)
- `Paramétrer LED RGB à R # G # B #` (valeurs de 0 à 255)

## Capteur
- `CAPTEUR DE LUMINOSITE sur #` : Grove Light Sensor v1.3 (entrée analogique, valeur de 0 à 1023, par défaut P2)
- `CAPTEUR PIR sur #` : capteur de mouvement PIR, vrai si un mouvement est détecté (par défaut P8)

## Installation
Dans un projet MakeCode, ouvrir **Extensions**, puis entrer l'URL du projet :
https://github.com/Yall-tech/LAMPADAIRE-AUTONOME-MAKECODE
