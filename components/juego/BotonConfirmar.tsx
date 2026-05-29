interface Props {
  deshabilitado: boolean
  onClick: () => void
  label: string
}

export default function BotonConfirmar({ deshabilitado, onClick, label }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={deshabilitado}
      className="w-full max-w-md mx-auto py-3 bg-cea-magenta text-white font-bold text-lg rounded-xl transition-opacity disabled:opacity-40 hover:opacity-90 block"
    >
      {label}
    </button>
  )
}
