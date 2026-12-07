// Même namespace que main.ts : les blocs sont dans le même menu "LAMPADAIRE AUTONOME"
namespace rgbled {

    /**
     * Lit la luminosité avec le Grove Light Sensor v1.3 (sortie analogique).
     * Valeur de 0 (sombre) à 1023 (très lumineux).
     * @param pin broche analogique où est branché le capteur
     */
    //% block="CAPTEUR DE LUMINOSITE sur %pin"
    //% subcategory="Capteur"
    //% pin.defl=AnalogPin.P2
    //% weight=90
    export function luminosite(pin: AnalogPin): number {
        return pins.analogReadPin(pin)
    }

    /**
     * Retourne vrai si le capteur PIR détecte un mouvement.
     * @param pin broche numérique où est branché le capteur PIR
     */
    //% block="CAPTEUR PIR sur %pin"
    //% subcategory="Capteur"
    //% pin.defl=DigitalPin.P8
    //% weight=80
    export function pir(pin: DigitalPin): boolean {
        return pins.digitalReadPin(pin) == 1
    }
}
