# REQUIREMENTS.md — Adivina la Multa
## CEA Armenia · Juego educativo vial

---

## 1. Contexto del producto

**Academia:** CEA Armenia (Centro de Enseñanza Automovilística)
**País:** Colombia
**Marco legal de referencia:** Código Nacional de Tránsito — Ley 769 de 2002 y sus modificaciones (Ley 1383 de 2010, Ley 1696 de 2013)
**Plataforma:** Web (Next.js), desplegable en Vercel o Netlify
**Usuarios:** Estudiantes de conducción que se preparan para el examen teórico

---

## 2. Objetivo del juego

Entrenar a los estudiantes en el conocimiento de las multas del Código Nacional de Tránsito colombiano, mediante una mecánica de slider interactivo donde deben estimar el valor en SMDLV (Salarios Mínimos Diarios Legales Vigentes) de cada infracción.

---

## 3. Flujo general del juego

### 3.1 Pantalla de inicio — Registro de jugadores
- El juego soporta **sin límite de jugadores** por sesión
- Cada jugador ingresa su **nombre** antes de comenzar
- El nombre no puede estar vacío ni repetido
- Un botón "Comenzar juego" inicia la partida una vez haya al menos 1 jugador registrado

### 3.2 Pantalla de juego — Ronda por jugador
- El juego presenta **30 preguntas** en orden aleatorio (shuffled al inicio)
- Cada pregunta le corresponde al jugador activo (turno rotativo)
- Se muestra claramente **de quién es el turno** en la parte superior
- Cada pregunta muestra:
  - Descripción textual de la infracción
  - Categoría de la infracción (A, B, C o D)
  - Slider de 1 a 30 SMDLV con valor visible en tiempo real
  - Botón "Confirmar respuesta"
- Después de confirmar:
  - El slider se anima al valor correcto
  - Se muestra retroalimentación (verde si acertó, rojo si falló)
  - Se muestran los puntos obtenidos en esa ronda
  - Se muestra el artículo de la Ley 769 correspondiente
  - Botón "Siguiente pregunta" para continuar

### 3.3 Pantalla de resultados finales
- Tabla de posiciones con todos los jugadores ordenados por puntaje
- Puntaje total de cada jugador
- Medalla o badge según posición (1°, 2°, 3°)
- Botón "Jugar de nuevo" que reinicia completamente la sesión

---

## 4. Sistema de puntuación

| Diferencia con el valor real | Puntos obtenidos | Mensaje |
|---|---|---|
| Exacto (0 SMDLV de diferencia) | 100 pts | ¡Perfecto! |
| ±1 SMDLV | 80 pts | ¡Muy cerca! |
| ±2 SMDLV | 60 pts | Casi |
| ±3 a ±5 SMDLV | 30 pts | Sigue practicando |
| Más de 5 SMDLV | 0 pts | Muy lejos |

El puntaje máximo posible por jugador es **100 pts × 30 preguntas = 3.000 puntos.**

---

## 5. Banco de preguntas

El juego contiene exactamente **30 infracciones** del Código Nacional de Tránsito colombiano. Cada infracción tiene:

- `id`: identificador único
- `descripcion`: texto descriptivo de la situación
- `categoria`: A | B | C | D
- `valorSmdlv`: número entero (valor real de la multa)
- `norma`: artículo y ley de referencia
- `explicacion`: texto educativo que se muestra después de responder

### 5.1 Valores de referencia por categoría (Ley 769 de 2002)

| Categoría | Rango de multa | Ejemplos de infracciones |
|---|---|---|
| A | 4 SMDLV | No portar documentos, no usar cinturón (leve) |
| B | 8 SMDLV | Exceso de velocidad leve, mal estacionamiento simple |
| C | 15 SMDLV | Uso de celular, pasar semáforo rojo, no ceder al peatón |
| D | 30 SMDLV | Conducir ebrio, contraflujo, exceso en zona escolar |

### 5.2 Lista completa de infracciones

| # | Descripción | Categoría | SMDLV | Norma |
|---|---|---|---|---|
| 1 | Conductor usa celular sin manos libres mientras maneja | C | 15 | Art. 106 Ley 769/2002 |
| 2 | Conductor maneja en estado de embriaguez (BAC > 0.04%) | D | 30 | Ley 1696/2013 |
| 3 | Vehículo no porta el SOAT vigente | C | 15 | Art. 131 c) Ley 769/2002 |
| 4 | Conductor no lleva licencia de conducción consigo | A | 4 | Art. 131 a) Ley 769/2002 |
| 5 | Vehículo circula sin revisión técnico-mecánica vigente | C | 15 | Art. 131 c) Ley 769/2002 |
| 6 | Conductor no usa cinturón de seguridad en vía urbana | B | 8 | Art. 131 b) Ley 769/2002 |
| 7 | Motociclista circula sin casco homologado | C | 15 | Art. 94 Ley 769/2002 |
| 8 | Conductor pasa semáforo en rojo | C | 15 | Art. 131 c) Ley 769/2002 |
| 9 | Conductor no cede el paso al peatón en cruce demarcado | C | 15 | Art. 76 Ley 769/2002 |
| 10 | Vehículo estacionado sobre la ciclovía | C | 15 | Art. 77 Ley 769/2002 |
| 11 | Conductor realiza adelantamiento en curva peligrosa | D | 30 | Art. 74 Ley 769/2002 |
| 12 | Conductor invade carril de contraflujo | D | 30 | Art. 60 Ley 769/2002 |
| 13 | Vehículo circula a 90 km/h en zona escolar (límite 30) | D | 30 | Res. 3258/2018 MINTRANSPORTE |
| 14 | Conductor da reversa en autopista | D | 30 | Art. 72 Ley 769/2002 |
| 15 | Vehículo sin luces en condición de baja visibilidad | C | 15 | Art. 101 Ley 769/2002 |
| 16 | Conductor no respeta señal de PARE | C | 15 | Art. 131 c) Ley 769/2002 |
| 17 | Vehículo de carga descarga en horario restringido | C | 15 | Art. 131 c) Ley 769/2002 |
| 18 | Taxi cobra tarifa no autorizada por taxímetro | C | 15 | Res. 7811/2013 MINTRANSPORTE |
| 19 | Conductor no respeta distancia mínima de seguimiento | B | 8 | Art. 63 Ley 769/2002 |
| 20 | Conductor gira a la izquierda donde está prohibido | B | 8 | Art. 131 b) Ley 769/2002 |
| 21 | Vehículo estacionado en zona de cargue y descargue ajena | B | 8 | Art. 131 b) Ley 769/2002 |
| 22 | Conductor no porta tarjeta de propiedad del vehículo | A | 4 | Art. 131 a) Ley 769/2002 |
| 23 | Conductor conduce bajo efectos de sustancias psicoactivas | D | 30 | Art. 152 Ley 769/2002 |
| 24 | Motociclista transporta más de un pasajero sin autorización | C | 15 | Art. 94 Ley 769/2002 |
| 25 | Conductor no lleva el extintor reglamentario en el vehículo | B | 8 | Art. 131 b) Ley 769/2002 |
| 26 | Conductor realiza carrera ilegal en vía pública | D | 30 | Art. 131 d) Ley 769/2002 |
| 27 | Vehículo circula con vidrios polarizados no homologados | B | 8 | Art. 131 b) Ley 769/2002 |
| 28 | Conductor no enciende luces al ingresar a un túnel | C | 15 | Art. 101 Ley 769/2002 |
| 29 | Conductor abandona vehículo averiado en calzada sin señalizar | C | 15 | Art. 131 c) Ley 769/2002 |
| 30 | Conductor no obedece instrucción de agente de tránsito | D | 30 | Art. 131 d) Ley 769/2002 |

---

## 6. Requisitos no funcionales

- La aplicación debe funcionar sin backend ni base de datos (todo en memoria / estado de React)
- El tiempo de carga inicial debe ser menor a 3 segundos en conexión 4G
- Debe ser responsive: funcionar correctamente en desktop, tablet y móvil
- Compatible con Chrome, Firefox, Safari y Edge (versiones actuales)
- No requiere autenticación ni registro de usuarios persistente
- El estado del juego no se persiste entre sesiones (intencional)

---

## 7. Identidad visual

- **Nombre del producto:** CEA Armenia — Adivina la Multa
- **Colores principales:** Rojo institucional `#CC0000`, Amarillo dorado `#FFD700`, Blanco, Gris neutro
- **Tipografía sugerida:** Syne (títulos), DM Sans (cuerpo) — disponibles en Google Fonts
- **Tono de comunicación:** Educativo, dinámico, directo — sin tecnicismos innecesarios
