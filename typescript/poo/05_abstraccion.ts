// 04_polimorfismo.ts

abstract class fuenteEnergia {
  constructor(
    public nombre: string,
    protected capacidad: number,
    protected eficiencia: number
  ) {}

  abstract generarEnergia(horas: number): number;

  calcularCosto(horas: number): number {
    return horas * 100;
  }
}

class ReactorFotonico extends fuenteEnergia {
  constructor(nombre: string, capacidad: number, eficiencia: number) {
    super(nombre, capacidad, eficiencia);
  }

  override generarEnergia(horas: number): number {
    return horas * this.capacidad * this.eficiencia * 5;
  }

  override calcularCosto(horas: number): number {
    return horas * 1000;
  }
}

class GeneradorSolar extends fuenteEnergia {
  constructor(nombre: string, capacidad: number, eficiencia: number) {
    super(nombre, capacidad, eficiencia);
  }

  override generarEnergia(horas: number): number {
    return horas * this.capacidad * this.eficiencia;
  }

  override calcularCosto(horas: number): number {
    return horas * 500;
  }
}

// Polimorfismo: distintas fuentes tratadas como fuenteEnergia
const fuentes: fuenteEnergia[] = [
  new ReactorFotonico("Núcleo Fotónico Alfa", 100, 0.9),
  new GeneradorSolar("Panel Solar Sur", 100, 0.4),
];

const horasOperacion = 10;

for (const fuente of fuentes) {
  console.log(`=== ${fuente.nombre} ===`);
  console.log("Energía generada:", fuente.generarEnergia(horasOperacion));
  console.log("Costo de operación:", fuente.calcularCosto(horasOperacion));
}