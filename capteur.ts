// Même namespace que main.ts : les blocs sont dans le même menu "LAMPADAIRE AUTONOME"
namespace rgbled {

    /**
     * Lit la luminosité avec le Grove Light Sensor v1.3 (sortie analogique).
     * Valeur de 0 (sombre) à 1023 (très lumineux).
     * @param pin broche analogique où est branché le capteur
     */
    //% block="CAPTEUR DE LUMINOSITE sur %pin"
    //% subcategory="Capteur"
    //% pin.defl=AnalogPin.P0
    //% weight=90
    export function luminosite(pin: AnalogPin): number {
        return pins.analogReadPin(pin)
    }

    /**
     * Retourne vrai si le capteur PIR détecte un mouvement.
     * Lecture analogique : environ 0 au repos, 834 à 1012 lors d'un mouvement
     * (selon la tension d'alimentation). Seuil de détection : 400.
     * @param pin broche analogique où est branché le capteur PIR
     */
    //% block="CAPTEUR PIR sur %pin"
    //% subcategory="Capteur"
    //% pin.defl=AnalogPin.P2
    //% weight=80
    export function pir(pin: AnalogPin): boolean {
        return pins.analogReadPin(pin) > 400
    }
}
