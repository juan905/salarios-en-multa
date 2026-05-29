import type { IPuntuacionStrategy } from "@/domain/interfaces"

export class PuntuacionEstandar implements IPuntuacionStrategy {
  calcular(valorIngresado: number, valorReal: number): number {
    const diferencia = Math.abs(valorIngresado - valorReal)
    if (diferencia === 0) return 100
    if (diferencia <= 1) return 80
    if (diferencia <= 2) return 60
    if (diferencia <= 5) return 30
    return 0
  }

  mensaje(puntos: number): string {
    if (puntos === 100) return "¡Perfecto!"
    if (puntos >= 80) return "¡Muy cerca!"
    if (puntos >= 60) return "Casi"
    if (puntos >= 30) return "Sigue practicando"
    return "Muy lejos"
  }
}
