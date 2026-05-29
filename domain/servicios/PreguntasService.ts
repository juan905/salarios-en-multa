import type { Infraccion } from "@/state/types"
import type { IRepositorioPreguntas } from "@/domain/interfaces"
import { INFRACCIONES } from "@/data/infracciones"
import { shuffle } from "@/utils/shuffle"

export class PreguntasService implements IRepositorioPreguntas {
  obtenerTodas(): Infraccion[] {
    return INFRACCIONES
  }

  obtenerMezcladas(): Infraccion[] {
    return shuffle(this.obtenerTodas())
  }
}
