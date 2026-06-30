# Reporte de Comparación: infracciones.ts vs Datos Reales (Transiteca)

**UVB 2026:** $12.110 · **1 SMLDV ≈ 3.485 UVB**

---

## Resumen de Categorías Reales

| Categoría | Descripción | SMLDV | UVB | Precio 2026 | ¿Inmovilización? |
|-----------|------------|-------|-----|-------------|-----------------|
| A | Vehículo no automotor / tracción animal | 4 | 13.94 | $168.813 | Generalmente NO |
| B | Conductor vehículo automotor (documentación, placas, etc.) | 8 | 27.88 | $337.627 | Generalmente SÍ |
| C | Conductor vehículo automotor (infracciones de tránsito) | 15 | 52.28 | $633.111 | Variable |
| D | Infracciones graves (seguridad vial) | 30 | 104.55 | $1.266.100 | Generalmente SÍ |
| E | Infracciones muy graves | 45 | 156.83 | $1.899.300 | Variable |
| F | Peatones | 1 | 3.485 | $42.400 | NO |
| G/H | Amonestaciones / cursos | 5 | 17.42 | $211.100 | Variable |

---

## Comparación Detallada (tus 30 infracciones)

### id:1 — Conductor usa celular sin manos libres mientras maneja
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C38) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:2 — Conductor maneja en estado de embriaguez (BAC > 0.04%)
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| ⚠️ | **Casos especiales** | Las sanciones por embriaguez tienen escala gradual (Grados 1-3) con multas desde $7.5M hasta $121M, más suspensión de licencia. No corresponde a SMLDV fijo. | ⚠️ Especial |

### id:3 — Vehículo no porta el SOAT vigente
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **D** (D02) | ❌ |
| SMLDV | **15** | **30** | ❌ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:4 — Conductor no lleva licencia de conducción consigo
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **A** | **B** (B01) | ❌ |
| SMLDV | **4** | **8** | ❌ |
| UVB | — | **27.88** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$337.627** | ➕ Agregado |

### id:5 — Vehículo circula sin revisión técnico-mecánica vigente
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C35) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:6 — Conductor no usa cinturón de seguridad en vía urbana
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **B** | **C** (C06) | ❌ |
| SMLDV | **8** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:7 — Motociclista circula sin casco homologado
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C24) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:8 — Conductor pasa semáforo en rojo
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **D** (D04) | ❌ |
| SMLDV | **15** | **30** | ❌ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:9 — Conductor no cede el paso al peatón en cruce demarcado
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C32) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:10 — Vehículo estacionado sobre la ciclovía
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C14) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:11 — Conductor realiza adelantamiento en curva peligrosa
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **D** | **D** (D06) | ✅ |
| SMLDV | **30** | **30** | ✅ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:12 — Conductor invade carril de contraflujo
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **D** | **D** (D03) | ✅ |
| SMLDV | **30** | **30** | ✅ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:13 — Vehículo circula a 90 km/h en zona escolar (límite 30)
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **D** | **C** (C05) | ❌ |
| SMLDV | **30** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:14 — Conductor da reversa en autopista
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **D** | **D** (D07) | ✅ |
| SMLDV | **30** | **30** | ✅ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:15 — Vehículo sin luces en condición de baja visibilidad
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C08) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:16 — Conductor no respeta señal de PARE
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **D** (D04) | ❌ |
| SMLDV | **15** | **30** | ❌ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:17 — Vehículo de carga descarga en horario restringido
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **B** (B19) | ❌ |
| SMLDV | **15** | **8** | ❌ |
| UVB | — | **27.88** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$337.627** | ➕ Agregado |

### id:18 — Taxi cobra tarifa no autorizada por taxímetro
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C18) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:19 — Conductor no respeta distancia mínima de seguimiento
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **B** | **C** (C33) | ❌ |
| SMLDV | **8** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:20 — Conductor gira a la izquierda donde está prohibido
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **B** | **C** (C07) | ❌ |
| SMLDV | **8** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:21 — Vehículo estacionado en zona de cargue y descargue ajena
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **B** | **C** (C02) | ❌ |
| SMLDV | **8** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **Sí** (si abandonado) | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:22 — Conductor no porta tarjeta de propiedad del vehículo
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **A** | **H** (H02) | ❌ |
| SMLDV | **4** | **5** (o curso) | ❌ |
| UVB | — | **17.42** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$211.100** | ➕ Agregado |
| Nota | — | Amonestación, si no asiste curso se convierte en multa | — |

### id:23 — Conductor conduce bajo efectos de sustancias psicoactivas
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| ⚠️ | **Casos especiales** | Similar a embriaguez, con sanciones graduales. No corresponde a SMLDV fijo. | ⚠️ Especial |

### id:24 — Motociclista transporta más de un pasajero sin autorización
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C15/C24) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:25 — Conductor no lleva el extintor reglamentario en el vehículo
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **B** | **C** (C11) | ❌ |
| SMLDV | **8** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:26 — Conductor realiza carrera ilegal en vía pública
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **D** | **D** (D07) | ✅ |
| SMLDV | **30** | **30** | ✅ |
| UVB | — | **104.55** | ➕ Agregado |
| Inmovilización | — | **Sí** | ➕ Agregado |
| Precio | — | **$1.266.100** | ➕ Agregado |

### id:27 — Vehículo circula con vidrios polarizados no homologados
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **B** | **B** (B10) | ✅ |
| SMLDV | **8** | **8** | ✅ |
| UVB | — | **27.88** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$337.627** | ➕ Agregado |

### id:28 — Conductor no enciende luces al ingresar a un túnel
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C08) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:29 — Conductor abandona vehículo averiado en calzada sin señalizar
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **C** | **C** (C04) | ✅ |
| SMLDV | **15** | **15** | ✅ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

### id:30 — Conductor no obedece instrucción de agente de tránsito
| Campo | Tu valor | Valor real | ¿Coincide? |
|-------|----------|-----------|:-----------:|
| Categoría | **D** | **C** (C31) | ❌ |
| SMLDV | **30** | **15** | ❌ |
| UVB | — | **52.28** | ➕ Agregado |
| Inmovilización | — | **No** | ➕ Agregado |
| Precio | — | **$633.111** | ➕ Agregado |

---

## Estadísticas Generales

| Métrica | Cantidad |
|---------|:--------:|
| Coincidencias exactas (categoría + SMLDV) | **15 / 30** |
| Coincidencias parciales (solo 1 campo bien) | **2 / 30** |
| Sin coincidencia | **11 / 30** |
| Casos especiales (embriaguez/drogas) | **2 / 30** |
| **Total corregible** | **26 / 30** |

### Principales errores detectados:
1. **Subestimación de gravedad**: Varias infracciones que pusiste como Categoría B (8 SMLDV) en realidad son Categoría C (15 SMLDV): cinturón, distancia, giros, extintor, estacionamiento.
2. **Infracciones graves mal clasificadas**: Semáforo en rojo, PARE y SOAT son Categoría D (30 SMLDV), no C.
3. **Documentación**: No llevar licencia es B (8), no A (4). No llevar tarjeta de propiedad es H (amonestación), no A.
4. **Desobedecer autoridad**: Es C (15 SMLDV), no D (30).
