import type { IPuntuacionStrategy } from "@/domain/interfaces"
import { PuntuacionEstandar } from "@/domain/estrategias/PuntuacionEstandar"

export class PuntuacionService {
  private estrategia: IPuntuacionStrategy

  constructor(estrategia?: IPuntuacionStrategy) {
    this.estrategia = estrategia ?? new PuntuacionEstandar()
  }

  cambiarEstrategia(estrategia: IPuntuacionStrategy): void {
    this.estrategia = estrategia
  }

  calcular(valorIngresado: number, valorReal: number): number {
    return this.estrategia.calcular(valorIngresado, valorReal)
  }

  mensaje(puntos: number): string {
    return this.estrategia.mensaje(puntos)
  }
}
