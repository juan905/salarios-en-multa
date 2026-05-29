import type { Infraccion } from "@/state/types"

export interface IPuntuacionStrategy {
  calcular(valorIngresado: number, valorReal: number): number
  mensaje(puntos: number): string
}

export interface IRepositorioPreguntas {
  obtenerTodas(): Infraccion[]
  obtenerMezcladas(): Infraccion[]
}
