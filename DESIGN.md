# DESIGN.md — Adivina la Multa
## CEA Armenia · Arquitectura técnica Next.js

---

## 1. Stack tecnológico

| Capa | Tecnología | Justificación |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSG estático, despliegue trivial en Vercel/Netlify |
| Lenguaje | TypeScript | Tipado fuerte, previene errores en lógica de puntos |
| Estilos | Tailwind CSS v3 | Utilidades rápidas, responsive nativo |
| Animaciones | Framer Motion | Animación suave del slider al revelar respuesta |
| Estado global | React Context + useReducer | Sin dependencias externas, suficiente para este scope |
| Fuentes | next/font (Google Fonts) | Syne + DM Sans, optimizadas automáticamente |
| Deploy | Vercel (recomendado) o Netlify | Sin servidor, export estático |

---

## 2. Estructura de carpetas

```
cea-adivina-multa/
├── app/
│   ├── layout.tsx              # Layout raíz, fuentes, metadata
│   ├── page.tsx                # Redirige a /registro
│   ├── registro/
│   │   └── page.tsx            # Pantalla de registro de jugadores
│   ├── juego/
│   │   └── page.tsx            # Pantalla principal del juego
│   └── resultados/
│       └── page.tsx            # Pantalla de resultados finales
├── components/
│   ├── registro/
│   │   ├── FormularioJugadores.tsx   # Input + lista de jugadores
│   │   └── TarjetaJugador.tsx        # Chip con nombre y botón eliminar
│   ├── juego/
│   │   ├── BarraTurno.tsx            # Indicador del jugador activo y progreso
│   │   ├── TarjetaPregunta.tsx       # Card con descripción e infracción
│   │   ├── SliderMulta.tsx           # Slider + valor en tiempo real
│   │   ├── BotonConfirmar.tsx        # Botón de confirmación
│   │   └── PanelRetroalimentacion.tsx # Resultado + puntos + norma legal
│   └── resultados/
│       ├── TablaRanking.tsx          # Posiciones finales
│       └── TarjetaGanador.tsx        # Podio top 3
├── context/
│   └── JuegoContext.tsx         # Estado global + dispatch
├── hooks/
│   ├── useJuego.ts              # Consume JuegoContext
│   └── usePuntuacion.ts         # Lógica de cálculo de puntos
├── data/
│   └── infracciones.ts          # Banco de 30 preguntas tipado
├── types/
│   └── index.ts                 # Interfaces TypeScript
├── utils/
│   ├── shuffle.ts               # Fisher-Yates shuffle
│   └── calcularPuntos.ts        # Función pura de puntuación
├── public/
│   └── favicon.ico
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## 3. Tipos TypeScript

```typescript
// types/index.ts

export interface Infraccion {
  id: number
  descripcion: string
  categoria: 'A' | 'B' | 'C' | 'D'
  valorSmdlv: number
  norma: string
  explicacion: string
}

export interface Jugador {
  id: string          // uuid generado en cliente
  nombre: string
  puntajeTotal: number
  respuestas: RespuestaJugador[]
}

export interface RespuestaJugador {
  infraccionId: number
  valorIngresado: number
  valorReal: number
  puntos: number
}

export type FaseJuego = 'registro' | 'jugando' | 'retroalimentacion' | 'resultados'

export interface EstadoJuego {
  fase: FaseJuego
  jugadores: Jugador[]
  jugadorActivoIndex: number
  preguntas: Infraccion[]         // shuffled al inicio
  preguntaActualIndex: number
  valorSlider: number
  respuestaConfirmada: boolean
  puntosUltimaRespuesta: number | null
}
```

---

## 4. Estado global — JuegoContext

```typescript
// context/JuegoContext.tsx

type Accion =
  | { type: 'AGREGAR_JUGADOR'; nombre: string }
  | { type: 'ELIMINAR_JUGADOR'; id: string }
  | { type: 'INICIAR_JUEGO' }
  | { type: 'CAMBIAR_SLIDER'; valor: number }
  | { type: 'CONFIRMAR_RESPUESTA' }
  | { type: 'SIGUIENTE_PREGUNTA' }
  | { type: 'REINICIAR_JUEGO' }
```

### Transiciones de fase

```
registro
   │
   └─ INICIAR_JUEGO ──► jugando
                            │
                            └─ CONFIRMAR_RESPUESTA ──► retroalimentacion
                                                            │
                                   ┌────────────────────────┘
                                   │
                                   ├─ SIGUIENTE_PREGUNTA (quedan preguntas) ──► jugando
                                   │
                                   └─ SIGUIENTE_PREGUNTA (última pregunta)  ──► resultados
                                                                                      │
                                                                         REINICIAR_JUEGO ──► registro
```

---

## 5. Lógica de puntuación

```typescript
// utils/calcularPuntos.ts

export function calcularPuntos(valorIngresado: number, valorReal: number): number {
  const diferencia = Math.abs(valorIngresado - valorReal)
  if (diferencia === 0) return 100
  if (diferencia <= 1)  return 80
  if (diferencia <= 2)  return 60
  if (diferencia <= 5)  return 30
  return 0
}

export function mensajePuntos(puntos: number): string {
  if (puntos === 100) return '¡Perfecto!'
  if (puntos === 80)  return '¡Muy cerca!'
  if (puntos === 60)  return 'Casi'
  if (puntos === 30)  return 'Sigue practicando'
  return 'Muy lejos'
}
```

---

## 6. Componentes clave — especificación detallada

### 6.1 SliderMulta

```
Props:
  - valor: number
  - onChange: (v: number) => void
  - deshabilitado: boolean
  - valorReal?: number   (solo visible después de confirmar)

Comportamiento:
  - Rango: min=1, max=30, step=1
  - Color del track cambia según valor:
      1–9   → rojo     (categorías A y B)
      10–20 → amarillo (categoría C)
      21–30 → verde    (categoría D)
  - Cuando deshabilitado=true y valorReal está presente:
      → Framer Motion anima el thumb desde `valor` hasta `valorReal` en 800ms
  - Muestra el valor numérico actual grande encima del thumb
```

### 6.2 PanelRetroalimentacion

```
Props:
  - puntos: number
  - valorIngresado: number
  - valorReal: number
  - infraccion: Infraccion

Comportamiento:
  - Visible solo en fase 'retroalimentacion'
  - Fondo verde si puntos >= 60, rojo si puntos < 60
  - Muestra: puntos obtenidos, valor real, explicación, norma legal
  - Entrada con animación fade-in desde abajo (Framer Motion)
```

### 6.3 BarraTurno

```
Props:
  - jugadores: Jugador[]
  - jugadorActivoIndex: number
  - preguntaActual: number
  - totalPreguntas: number

Comportamiento:
  - Muestra el nombre del jugador activo destacado
  - Barra de progreso: preguntaActual / totalPreguntas
  - Lista horizontal de jugadores con puntaje en tiempo real
```

### 6.4 TablaRanking

```
Props:
  - jugadores: Jugador[]

Comportamiento:
  - Ordena jugadores de mayor a menor puntaje
  - Top 1: badge dorado, Top 2: plateado, Top 3: bronce
  - Muestra nombre, puntaje total y número de respuestas perfectas (100 pts)
  - Animación de entrada escalonada por fila (Framer Motion stagger)
```

---

## 7. Shuffle de preguntas

```typescript
// utils/shuffle.ts — Fisher-Yates
export function shuffle<T>(array: T[]): T[] {
  const arr = [...array]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}
```

El shuffle se ejecuta **una sola vez** en el dispatch `INICIAR_JUEGO`, guardando el array ordenado en el estado. Todos los jugadores responden las mismas 30 preguntas en el mismo orden (equitativo).

---

## 8. Routing y navegación

| Ruta | Componente | Condición de acceso |
|---|---|---|
| `/` | Redirect a `/registro` | Siempre |
| `/registro` | FormularioJugadores | Siempre accesible |
| `/juego` | PantallaJuego | Requiere jugadores en contexto, redirige a `/registro` si no |
| `/resultados` | PantallaResultados | Requiere fase=resultados, redirige a `/registro` si no |

La navegación entre pantallas se maneja con `router.push()` de Next.js, disparada desde los dispatchers del contexto.

---

## 9. Configuración Next.js para despliegue estático

```typescript
// next.config.ts
const nextConfig = {
  output: 'export',    // Genera carpeta /out estática
  trailingSlash: true,
  images: { unoptimized: true }
}
export default nextConfig
```

Con `output: 'export'` el build genera HTML/CSS/JS estático desplegable directamente en Vercel, Netlify o cualquier CDN sin servidor Node.js.

---

## 10. Paleta de colores Tailwind personalizada

```typescript
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      cea: {
        red:    '#CC0000',
        gold:   '#FFD700',
        dark:   '#1a1a1a',
      }
    },
    fontFamily: {
      syne:   ['Syne', 'sans-serif'],
      dm:     ['DM Sans', 'sans-serif'],
    }
  }
}
```
