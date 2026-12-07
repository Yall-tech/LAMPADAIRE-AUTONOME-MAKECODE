//% weight=100 color=#00aaff icon="\uf0eb" block="LAMPADAIRE AUTONOME"
//% subcategories='["Actionneur","Capteur"]'
namespace rgbled {

    // Broches inversées par rapport à la version précédente
    let dataPin: DigitalPin = DigitalPin.P2
    let clockPin: DigitalPin = DigitalPin.P1

    //% block="Configurer broches LED RGB CLOCK %clock DATA %data"
    //% subcategory="Actionneur"
    export function configure(clock: DigitalPin, data: DigitalPin): void {
        clockPin = clock
        dataPin = data       
        pins.digitalWritePin(dataPin, 0)
        pins.digitalWritePin(clockPin, 0)
    }

    function sendByte(b: number) {
        for (let i = 0; i < 8; i++) {
            pins.digitalWritePin(clockPin, 0)
            pins.digitalWritePin(dataPin, (b & 0x80) ? 1 : 0)
            b = (b << 1) & 0xFF
            pins.digitalWritePin(clockPin, 1)
        }
    }

    //% block="Paramétrer LED RGB à R %r G %g B %b"
    //% subcategory="Actionneur"
    //% r.min=0 r.max=255 g.min=0 g.max=255 b.min=0 b.max=255
    export function setColor(r: number, g: number, b: number): void {

        let prefix = 0xC0
        prefix |= ((~b >> 6) & 0x03) << 4
        prefix |= ((~g >> 6) & 0x03) << 2
        prefix |= ((~r >> 6) & 0x03)

        for (let i = 0; i < 4; i++) sendByte(0x00)

        sendByte(prefix)
        sendByte(b)
        sendByte(g)
        sendByte(r)

        for (let i = 0; i < 4; i++) sendByte(0x00)
    }
}
