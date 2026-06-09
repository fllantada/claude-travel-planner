<!--
  PLANTILLA DE PLAN DE VIAJE — copiar a viajes/<viaje>/plan-<viaje>.md y rellenar.
  Sirve para CUALQUIER destino y CUALQUIER fecha. Borrá las secciones que no apliquen
  (ej. si no hay crucero, o si es un solo destino sin "Parte 2").
  Snippets de cada componente: ver componentes.md. Reglas/flujo: ver SKILL.md.
  Regla dura: NO inventar precios ni enlaces → "a confirmar". Cada decisión, su caja .why.
-->

<div class="cover">
<div class="kicker">Asistente de Viajes · Plan a medida</div>
<div class="title">{{TÍTULO}}<br>{{SUBTÍTULO}}</div>
<div class="subtitle">{{una línea — tipo de viaje, duración}}</div>
<div class="rule"></div>
<div class="meta">
<b>Para:</b> {{viajeros}}<br>
<b>Origen:</b> {{ciudad/aeropuerto}}<br>
<b>Fechas:</b> {{rango}} · <b>{{N noches}}</b><br>
<b>Ruta:</b> {{resumen de ruta/destinos}}<br>
<b>Presupuesto:</b> {{tope/objetivo, si lo hay}}
</div>
<div class="foot">Preparado el {{fecha}}. Vuelos y hoteles con precios reales a esa fecha; el resto, estimaciones fundamentadas. Cambian rápido: reconfirmar al reservar. Documento para decidir, no es una compra.</div>
</div>

# Resumen ejecutivo

::: {.quick}
**La idea en una frase:** {{síntesis del viaje}}.

- **Transporte:** {{vuelos/tren/auto/crucero}} — {{precio real}}.
- **Por qué {{esta época}}:** {{ventaja estacional — clima, temporada del fenómeno clave, precios}}.
- **Estructura:** {{cómo se reparten las noches}}.
- **Coste total estimado:** **≈ {{total}}** {{(nivel recomendado / vs tope)}}.
- **Lo honesto:** {{la verdad incómoda — ej. el fenómeno no se garantiza, el clima manda, etc.}}.
:::

# Por qué este plan (las decisiones, fundamentadas)

<!-- Una caja .why por cada decisión grande: destino(s), duración/reparto, transporte, ruta, vehículo, nivel. -->

::: {.why}
**Por qué {{decisión 1}}.** {{razón con dato real}}. *Alternativas descartadas y por qué:* {{...}}.
:::

::: {.why}
**Por qué {{decisión 2}}.** {{razón con dato real}}.
:::

---

# Cómo llegar y moverse — {{transporte}}

Búsqueda real ({{fuente}}) del {{fecha}}. **Precio total {{los N viajeros}}.**

| Tramo | Operador | Horario | Tipo | Precio |
|--------------------|--------------|----------------------|------------|----------------|
| {{...}} | {{...}} | {{...}} | {{...}} | **{{...}}** |

::: {.why}
**Por qué estos {{vuelos/trenes}}.** {{justificación: precio, horario, llegada con luz, conexión, etc.}}
:::

<!-- Si hay self-drive: tabla de auto (tipo, seguro, combustible) + caja .warn con reglas de manejo locales. -->

---

# {{PARTE 1 · Destino A}} — {{N noches}} ({{fechas}})

## Dónde dormir — alojamientos elegidos

Hoteles reales con precio y valoración (consultados el {{fecha}}). **{{€/noche}} para {{N}}.**

| Base · noches | Hotel | ⭐ | {{€/noche}} | Reservar |
|------------------|------------------------------------|--------|------------|------------|
| {{base}} · N{{x–y}} | {{hotel}} | {{4.x}} | {{precio}} | [web]({{url}}) |

::: {.why}
**Por qué estos.** {{razón — ubicación, rating, cocina, encanto, precio}}. Reservar pronto: {{motivo}}.
:::

## Día a día

::: {.day}
<p class="dtag">Día 1 · {{fecha}} · {{km/tiempo}} · {{tipo}}</p>

### {{Título evocativo}}

**Hoy:** {{recorrido en orden lógico; lugares en negrita}}.

- <span class="lbl">Actividad</span> {{opcional}} ~{{precio/pers}}
- <span class="lbl-c">Comer</span> Almuerzo en **{{X}}** ~{{€/2}} <span class="local">mejor local</span> · Cena en **{{Y}}** <span class="michelin">★ Michelin</span>
- <span class="lbl-h">Dormir</span> **{{hotel}}** — {{€/noche}}
- <span class="lbl-a">{{Experiencia clave}}</span> {{tip}}
- <span class="pq">Por qué:</span> {{razón de la base/elección}}
:::

::: {.day}
<p class="dtag">Día 2 · {{fecha}} · {{...}}</p>

### {{Título}}

**Hoy:** {{...}}.

- <span class="lbl-c">Comer</span> {{...}}
- <span class="lbl-h">Dormir</span> {{...}}
- <span class="pq">Por qué:</span> {{...}}
:::

<!-- ...repetir tarjetas hasta cubrir todas las noches... -->

::: {.destacado}
**{{Experiencia/fenómeno clave del viaje}} — cómo aprovecharlo.** {{guía práctica: mejor momento, herramienta de pronóstico, dónde, expectativa honesta}}.
:::

<!-- Si el viaje tiene 2+ destinos, repetir bloque "# PARTE 2 · Destino B" con sus alojamientos y día a día. -->

---

# Experiencias destacadas

Lo que **sí opera** en {{la época}}, con **precio por persona**.

| Experiencia | Dónde | {{€/pers}} | ¿{{Temporada}}? | Reservar |
|------------------------------|--------------------|------------|----------|------------|
| {{...}} | {{...}} | {{...}} | {{Sí/No}} | [web]({{url}}) |

::: {.note}
**Qué NO opera / cuidado en {{la época}}:** {{honestidad sobre temporada, cierres, lo que no conviene prometer}}.
:::

---

# La mesa: guía gastronómica

<!-- Si aplica: Michelin/guía solo donde exista; resto = mejor local, marcado como tal. -->

| Restaurante | Distinción | Cocina | Aprox./persona | Reserva |
|--------------------|------------------|--------------------|----------------|------------|
| {{...}} | {{★ / Selected / —}} | {{...}} | {{...}} | {{...}} |

::: {.tip}
**Reservas que conviene hacer ya:** {{lista}}. Fuera de temporada, **confirmá horarios** antes de cada día.
:::

---

# El presupuesto

Estimación para **{{N viajeros}}**, {{N noches}}. Vuelos y hoteles con precios reales; el resto, fundamentado.

<!-- Una columna si hay tope fijo; o 3 niveles (Económico / Confort / Lujo) si conviene comparar. -->

| Rubro | Coste ({{N}} pax) |
|------------------------------------------------------|--------------|
| Transporte | {{...}} |
| Alojamiento | {{...}} |
| Comida | {{...}} |
| Actividades | {{...}} |
| Extras (conectividad, seguro, tasas, imprevistos) | {{...}} |
| **TOTAL** | **≈ {{...}}** |
| **Por persona** | **≈ {{...}}** |
<!-- Si hay tope: agregar filas "Tope fijado" y "Margen libre". -->

::: {.tip}
**Caprichos opcionales que entran en el presupuesto:** {{lista con precios}}.
:::

---

# Antes de viajar — checklist

**Reservar (por orden):** {{prioridades}}.

**Qué llevar:** {{lista adaptada al clima/actividades de la época}}.

**Práctico:** {{apps útiles · conectividad/SIM · moneda y pagos · propinas · documentación · emergencias}}.

---

# Notas, supuestos y advertencias

- **Supuestos** (decime si cambiás alguno): {{nivel, ritmo, viajeros, decisiones tomadas que son recomendación}}.
- **Precios:** {{qué es real a fecha X}} y {{qué es estimación}}. Lo no fijado va marcado *a confirmar*.
- **{{Fenómeno clave}}:** {{expectativa honesta / sin garantía}}.
- **Clima / riesgos de la época:** {{advertencias + plan B}}.

<div style="text-align:center; margin-top: 18pt; color:#5b7488; font-size:9pt;">{{frase de cierre}} 🌌<br>Generado con claude-travel-planner</div>
