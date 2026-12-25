export abstract class FiguraGeometrica {
    constructor(public nombre: string) {}

    abstract calcularPerimetro(): number;
}

export class Circulo extends FiguraGeometrica {
    constructor(nombre: string, public radio: number) {
        super(nombre)
    }
    override calcularPerimetro(): number {
        return Math.round((this.radio * 2 * Math.PI) * 100) / 100;
    }
}

export class Triangulo extends FiguraGeometrica {
    constructor(nombre: string, public ladoA: number, public ladoB: number, public ladoC: number) {
        super(nombre)
    }
    override calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC;
    }
}