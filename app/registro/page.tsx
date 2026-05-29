"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useJuego } from "@/state/JuegoContext"
import FormularioJugadores from "@/components/registro/FormularioJugadores"

export default function RegistroPage() {
  const { estado } = useJuego()
  const router = useRouter()

  useEffect(() => {
    if (estado.fase === "jugando") router.push("/juego")
    if (estado.fase === "resultados") router.push("/resultados")
  }, [estado.fase, router])

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold font-syne text-cea-magenta">
          Adivina el salario de la multa
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
          CEA Armenia — Juego educativo vial
        </p>
      </div>
      <FormularioJugadores />
    </div>
  )
}
