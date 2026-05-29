# TASKS.md — Adivina la Multa
## CEA Armenia · Lista atómica de implementación

> Cada tarea es independiente y verificable. Ejecutar en orden.
> Agente recomendado: Claude Code, Cursor o GitHub Copilot Workspace.

---

## FASE 0 — Inicialización del proyecto

### T-001 · Crear proyecto Next.js con TypeScript y Tailwind
```bash
npx create-next-app@latest cea-adivina-multa \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"
```
**Verificación:** El proyecto corre en `localhost:3000` sin errores.

---

### T-002 · Instalar dependencias adicionales
```bash
npm install framer-motion
npm install uuid
npm install -D @types/uuid
```
**Verificación:** `package.json` contiene `framer-motion` y `uuid`.

---

### T-003 · Configurar fuentes Google en layout.tsx
- Importar `Syne` y `DM_Sans` desde `next/font/google`
- Aplicar `DM_Sans` como fuente base en `<body>`
- Exportar variable CSS `--font-syne` para uso en Tailwind
- Agregar metadata: `title: "CEA Armenia — Adivina la Multa"`, `description: "Juego educativo de infracciones viales colombianas"`

**Verificación:** El texto de la app usa DM Sans en el navegador.

---

### T-004 · Configurar colores y fuentes en tailwind.config.ts
- Agregar colores `cea.red: '#CC0000'` y `cea.gold: '#FFD700'`
- Agregar familias `font-syne` y `font-dm`
- Configurar `content` para incluir todos los archivos `.tsx`

**Verificación:** Clase `text-cea-red` aplica color rojo en un elemento de prueba.

---

### T-005 · Configurar next.config.ts para export estático
- Agregar `output: 'export'`
- Agregar `trailingSlash: true`
- Agregar `images: { unoptimized: true }`

**Verificación:** `npm run build` genera carpeta `/out` sin errores.

---

## FASE 1 — Tipos y datos

### T-006 · Crear archivo types/index.ts
Definir exactamente las interfaces especificadas en DESIGN.md sección 3:
- `Infraccion`
- `Jugador`
- `RespuestaJugador`
- `FaseJuego`
- `EstadoJuego`
- `Accion` (union type de todas las acciones)

**Verificación:** No hay errores de TypeScript en el archivo.

---

### T-007 · Crear archivo data/infracciones.ts
- Exportar constante `INFRACCIONES: Infraccion[]` con las 30 infracciones de REQUIREMENTS.md sección 5.2
- Cada infracción debe tener los 6 campos: `id`, `descripcion`, `categoria`, `valorSmdlv`, `norma`, `explicacion`
- La `explicacion` debe ser un texto educativo de 2-3 oraciones explicando por qué es infracción

**Verificación:** El array tiene exactamente 30 elementos. TypeScript no arroja errores.

---

### T-008 · Crear utils/shuffle.ts
- Implementar función `shuffle<T>(array: T[]): T[]` con algoritmo Fisher-Yates
- La función NO debe mutar el array original (usar spread)

**Verificación:** Test manual: `shuffle([1,2,3,4,5])` retorna array con los mismos 5 elementos en orden diferente.

---

### T-009 · Crear utils/calcularPuntos.ts
- Implementar `calcularPuntos(valorIngresado: number, valorReal: number): number`
- Implementar `mensajePuntos(puntos: number): string`
- Seguir exactamente la tabla de REQUIREMENTS.md sección 4

**Verificación:**
- `calcularPuntos(15, 15)` → `100`
- `calcularPuntos(14, 15)` → `80`
- `calcularPuntos(13, 15)` → `60`
- `calcularPuntos(12, 15)` → `30`
- `calcularPuntos(5, 15)`  → `0`

---

## FASE 2 — Estado global

### T-010 · Crear context/JuegoContext.tsx — estado inicial
- Definir `estadoInicial: EstadoJuego` con:
  - `fase: 'registro'`
  - `jugadores: []`
  - `jugadorActivoIndex: 0`
  - `preguntas: []`
  - `preguntaActualIndex: 0`
  - `valorSlider: 15`
  - `respuestaConfirmada: false`
  - `puntosUltimaRespuesta: null`

**Verificación:** El archivo exporta `estadoInicial` sin errores de TypeScript.

---

### T-011 · Crear reducer juegoReducer en JuegoContext.tsx
Implementar cada acción:

- `AGREGAR_JUGADOR`: agrega jugador con `id: uuidv4()`, nombre recibido, `puntajeTotal: 0`, `respuestas: []`. No agrega si el nombre ya existe (case-insensitive).
- `ELIMINAR_JUGADOR`: filtra jugadores por id.
- `INICIAR_JUEGO`: cambia `fase` a `'jugando'`, llama `shuffle(INFRACCIONES)` y guarda en `preguntas`.
- `CAMBIAR_SLIDER`: actualiza `valorSlider` con el número recibido.
- `CONFIRMAR_RESPUESTA`: calcula puntos con `calcularPuntos`, actualiza `jugadores[jugadorActivoIndex]` (puntajeTotal y respuestas), cambia `fase` a `'retroalimentacion'`, guarda `puntosUltimaRespuesta`.
- `SIGUIENTE_PREGUNTA`: si `preguntaActualIndex + 1 < preguntas.length`, avanza pregunta, rota `jugadorActivoIndex`, resetea `valorSlider` a 15, `respuestaConfirmada` a false, `fase` a `'jugando'`. Si era la última pregunta, cambia `fase` a `'resultados'`.
- `REINICIAR_JUEGO`: vuelve a `estadoInicial`.

**Verificación:** TypeScript no arroja errores. Cada case del switch cubre todas las propiedades necesarias.

---

### T-012 · Crear Provider y hook useJuego en JuegoContext.tsx
- Exportar `JuegoProvider` que envuelve con `useReducer`
- Exportar hook `useJuego(): { estado: EstadoJuego; dispatch: Dispatch<Accion> }`
- Lanzar error si `useJuego` se usa fuera del Provider

**Verificación:** Importar `useJuego` en un componente no produce errores de TypeScript.

---

### T-013 · Envolver app con JuegoProvider en layout.tsx
- Importar `JuegoProvider` y envolver el `{children}` del layout raíz

**Verificación:** El contexto es accesible desde cualquier página.

---

## FASE 3 — Componentes UI

### T-014 · Crear components/registro/TarjetaJugador.tsx
Props: `{ jugador: Jugador; onEliminar: () => void }`

UI:
- Chip horizontal con nombre del jugador
- Ícono de X a la derecha para eliminar
- Color de fondo `bg-cea-red/10`, texto `text-cea-red`
- Animación de entrada con Framer Motion (`initial: opacity 0`, `animate: opacity 1`)

**Verificación:** Se renderiza visualmente con nombre y botón de eliminar funcional.

---

### T-015 · Crear components/registro/FormularioJugadores.tsx
Props: ninguna (consume useJuego internamente)

UI y lógica:
- Input de texto con placeholder "Nombre del jugador"
- Botón "Agregar" que dispara `AGREGAR_JUGADOR`
- Agregar también al presionar Enter en el input
- Lista de `TarjetaJugador` por cada jugador registrado
- Contador "X jugadores registrados"
- Mensaje de error si el nombre está vacío o ya existe
- Botón "Comenzar juego" que dispara `INICIAR_JUEGO` + `router.push('/juego')`
- Botón deshabilitado si no hay jugadores

**Verificación:** Se pueden agregar 3 jugadores, aparecen como chips, el botón "Comenzar" activa la navegación.

---

### T-016 · Crear components/juego/SliderMulta.tsx
Props: `{ valor: number; onChange: (v: number) => void; deshabilitado: boolean; valorReal?: number }`

UI y lógica:
- `<input type="range" min="1" max="30" step="1">`
- Número grande encima del thumb mostrando valor actual
- Track coloreado dinámicamente:
  - `1–9` → `bg-red-500`
  - `10–20` → `bg-yellow-400`
  - `21–30` → `bg-green-500`
- Etiquetas "1 SMDLV" y "30 SMDLV" en los extremos
- Cuando `deshabilitado=true` y `valorReal` existe: usar Framer Motion `animate` para mover visualmente el valor mostrado desde `valor` hasta `valorReal` en 800ms
- Cuando deshabilitado, mostrar línea vertical indicadora del valor real

**Verificación:** El slider se mueve libremente entre 1 y 30. Al deshabilitar con valorReal=15 y valor=5, se anima hasta 15.

---

### T-017 · Crear components/juego/TarjetaPregunta.tsx
Props: `{ infraccion: Infraccion; numero: number; total: number }`

UI:
- Badge de categoría (A/B/C/D) con color semántico:
  - A → gris, B → azul, C → naranja, D → rojo
- Número de pregunta "Pregunta 5 de 30"
- Descripción de la infracción en texto grande
- Fondo blanco, borde sutil, border-radius-lg

**Verificación:** La tarjeta muestra correctamente descripción y badge de categoría.

---

### T-018 · Crear components/juego/PanelRetroalimentacion.tsx
Props: `{ puntos: number; valorIngresado: number; valorReal: number; infraccion: Infraccion }`

UI:
- Solo visible cuando `fase === 'retroalimentacion'`
- Fondo verde (`bg-green-50 border-green-500`) si `puntos >= 60`
- Fondo rojo (`bg-red-50 border-red-500`) si `puntos < 60`
- Muestra: puntos obtenidos (número grande), mensaje (`mensajePuntos`), valor real en SMDLV, explicación de la infracción, norma legal
- Animación Framer Motion: `initial: { opacity: 0, y: 20 }` → `animate: { opacity: 1, y: 0 }`

**Verificación:** Panel verde aparece con puntos altos, rojo con bajos. La animación se ejecuta al montarse.

---

### T-019 · Crear components/juego/BarraTurno.tsx
Props: `{ jugadores: Jugador[]; jugadorActivoIndex: number; preguntaActual: number; totalPreguntas: number }`

UI:
- Nombre del jugador activo destacado en grande con color `cea-red`
- Barra de progreso: `(preguntaActual / totalPreguntas) * 100%` ancho
- Lista horizontal de todos los jugadores con su puntaje actual
- Jugador activo resaltado con subrayado o fondo distinto

**Verificación:** Al cambiar `jugadorActivoIndex`, el nombre destacado cambia correctamente.

---

### T-020 · Crear components/resultados/TablaRanking.tsx
Props: `{ jugadores: Jugador[] }`

UI:
- Ordenar jugadores de mayor a menor `puntajeTotal`
- Fila 1: medalla dorada, Fila 2: plateada, Fila 3: bronce (usar emojis 🥇🥈🥉)
- Columnas: posición, nombre, puntaje total, respuestas perfectas (puntos === 100)
- Animación de entrada escalonada: cada fila aparece con delay de 100ms × índice

**Verificación:** Con 3 jugadores en distintos puntajes, aparecen ordenados correctamente con medallas.

---

### T-021 · Crear components/resultados/TarjetaGanador.tsx
Props: `{ ganador: Jugador }`

UI:
- Card central destacada con nombre del ganador
- Puntaje total en número grande
- Porcentaje de aciertos `(respuestasConPuntos / total) * 100`%
- Texto motivacional según porcentaje

**Verificación:** Muestra correctamente el nombre y puntaje del jugador con mayor score.

---

## FASE 4 — Páginas

### T-022 · Crear app/registro/page.tsx
- Importar y renderizar `FormularioJugadores`
- Agregar logo/header de CEA Armenia
- Centrar verticalmente en pantalla completa
- Si `estado.fase !== 'registro'`, redirigir a `/juego` o `/resultados` según corresponda

**Verificación:** La página `/registro` muestra el formulario correctamente.

---

### T-023 · Crear app/juego/page.tsx
- Proteger ruta: si `jugadores.length === 0`, redirigir a `/registro`
- Renderizar en orden vertical:
  1. `BarraTurno`
  2. `TarjetaPregunta` con la infracción actual (`preguntas[preguntaActualIndex]`)
  3. `SliderMulta`
  4. Botón "Confirmar respuesta" (deshabilitado si `respuestaConfirmada`)
  5. `PanelRetroalimentacion` (visible solo en fase `retroalimentacion`)
  6. Botón "Siguiente pregunta" (visible solo en fase `retroalimentacion`)
- Botón "Confirmar" dispara `CONFIRMAR_RESPUESTA`
- Botón "Siguiente" dispara `SIGUIENTE_PREGUNTA` y si `fase === 'resultados'` hace `router.push('/resultados')`

**Verificación:** El flujo completo de una pregunta (slider → confirmar → ver resultado → siguiente) funciona sin errores.

---

### T-024 · Crear app/resultados/page.tsx
- Proteger ruta: si `fase !== 'resultados'`, redirigir a `/registro`
- Renderizar:
  1. Header "Resultados finales"
  2. `TarjetaGanador` con el jugador de mayor puntaje
  3. `TablaRanking` con todos los jugadores
  4. Botón "Jugar de nuevo" que dispara `REINICIAR_JUEGO` + `router.push('/registro')`

**Verificación:** La página muestra el ranking correcto y el botón reinicia el juego.

---

### T-025 · Crear app/page.tsx con redirect
```typescript
import { redirect } from 'next/navigation'
export default function Home() {
  redirect('/registro')
}
```

**Verificación:** Navegar a `/` redirige automáticamente a `/registro`.

---

## FASE 5 — Pulido y deploy

### T-026 · Agregar responsive design
- Revisar todas las páginas en mobile (375px), tablet (768px) y desktop (1280px)
- En mobile: slider ocupa ancho completo, tarjeta de pregunta con texto legible (mínimo 16px)
- En mobile: BarraTurno colapsa lista de jugadores en modo scroll horizontal

**Verificación:** La app es usable en iPhone SE (375px).

---

### T-027 · Agregar manejo de error en registro
- Si el usuario intenta ir a `/juego` directamente sin jugadores, mostrar mensaje "Primero debes registrar los jugadores" antes del redirect
- Usar `useEffect` para el redirect con delay de 1.5s

**Verificación:** Navegar directamente a `/juego` muestra mensaje y redirige.

---

### T-028 · Verificar build de producción
```bash
npm run build
```
- Corregir todos los errores de TypeScript y ESLint que aparezcan
- Verificar que la carpeta `/out` se genera correctamente

**Verificación:** `npm run build` termina sin errores ni warnings críticos.

---

### T-029 · Desplegar en Vercel
```bash
npm install -g vercel
vercel --prod
```
O conectar repositorio GitHub a vercel.com con configuración automática.

**Verificación:** La URL pública de Vercel carga la app correctamente.

---

### T-030 · Prueba de aceptación final
Ejecutar el flujo completo:
1. Registrar 3 jugadores con nombres distintos
2. Completar las 30 preguntas rotando turnos
3. Verificar que los puntos se acumulan correctamente
4. Verificar que la tabla de resultados ordena correctamente
5. Presionar "Jugar de nuevo" y verificar que vuelve al inicio limpio

**Verificación:** Todo el flujo funciona sin errores de consola.

---

## Resumen de tareas

| Fase | Tareas | Descripción |
|---|---|---|
| 0 · Setup | T-001 a T-005 | Proyecto, dependencias, configuración |
| 1 · Datos | T-006 a T-009 | Tipos, infracciones, utilidades |
| 2 · Estado | T-010 a T-013 | Context, reducer, acciones |
| 3 · Componentes | T-014 a T-021 | Todos los componentes UI |
| 4 · Páginas | T-022 a T-025 | Routing y páginas completas |
| 5 · Deploy | T-026 a T-030 | Responsive, build y despliegue |

**Total: 30 tareas atómicas**
