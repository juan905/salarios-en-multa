"use client"

import { useState, type FormEvent } from "react"
import { useJuego } from "@/state/JuegoContext"
import { useRouter } from "next/navigation"
import TarjetaJugador from "@/components/registro/TarjetaJugador"

export default function FormularioJugadores() {
  const { estado, dispatch } = useJuego()
  const router = useRouter()
  const [nombre, setNombre] = useState("")
  const [error, setError] = useState("")

  function agregarJugador() {
    const trim = nombre.trim()
    if (!trim) {
      setError("El nombre no puede estar vacío")
      return
    }
    if (estado.jugadores.some((j) => j.nombre.toLowerCase() === trim.toLowerCase())) {
      setError("Ese nombre ya existe")
      return
    }
    dispatch({ type: "AGREGAR_JUGADOR", nombre: trim })
    setNombre("")
    setError("")
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    agregarJugador()
  }

  function comenzarJuego() {
    dispatch({ type: "INICIAR_JUEGO" })
    router.push("/juego")
  }

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={nombre}
          onChange={(e) => {
            setNombre(e.target.value)
            setError("")
          }}
          placeholder="Nombre del jugador"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cea-magenta/40 focus:border-cea-magenta"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-cea-magenta text-white rounded-lg text-sm font-semibold hover:bg-rose-700 transition-colors"
        >
          Agregar
        </button>
      </form>

      {error && <p className="text-red-600 text-sm -mt-4">{error}</p>}

      <div className="flex flex-wrap gap-2">
        {estado.jugadores.map((j) => (
          <TarjetaJugador
            key={j.id}
            jugador={j}
            onEliminar={() => dispatch({ type: "ELIMINAR_JUGADOR", id: j.id })}
          />
        ))}
      </div>

      <p className="text-sm text-gray-500">
        {estado.jugadores.length} jugador{estado.jugadores.length !== 1 ? "es" : ""} registrado{estado.jugadores.length !== 1 ? "s" : ""}
      </p>

      <button
        onClick={comenzarJuego}
        disabled={estado.jugadores.length === 0}
        className="w-full py-3 bg-cea-amber text-cea-dark font-bold text-lg rounded-xl transition-opacity disabled:opacity-40 hover:opacity-90"
      >
        Comenzar juego
      </button>
    </div>
  )
}
