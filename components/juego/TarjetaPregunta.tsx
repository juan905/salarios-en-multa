import type { Infraccion } from "@/state/types"

interface Props {
  infraccion: Infraccion
  numero: number
  total: number
}

const colorCategoria: Record<string, string> = {
  A: "bg-gray-200 text-gray-700",
  B: "bg-blue-100 text-blue-700",
  C: "bg-orange-100 text-orange-700",
  D: "bg-red-100 text-red-700",
  E: "bg-purple-100 text-purple-700",
  F: "bg-green-100 text-green-700",
  G: "bg-yellow-100 text-yellow-700",
  H: "bg-pink-100 text-pink-700",
  I: "bg-indigo-100 text-indigo-700",
}

export default function TarjetaPregunta({ infraccion, numero, total }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm w-full max-w-lg mx-auto">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-gray-500 font-medium">
          Pregunta {numero} de {total}
        </span>
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${colorCategoria[infraccion.categoria]}`}
        >
          Categoría {infraccion.categoria}
        </span>
      </div>
      <p className="text-lg leading-relaxed text-gray-900">
        {infraccion.descripcion}
      </p>

      {infraccion.codigoReal && infraccion.valorUvb && (
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs font-mono font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
            {infraccion.codigoReal}
          </span>
          <span className="text-xs font-mono text-gray-500">
            {infraccion.valorUvb} UVB
          </span>
        </div>
      )}
    </div>
  )
}
