# Componentes visuales — tema `estilo-viaje.css`

Cheat-sheet copy-paste para armar el PDF de cualquier viaje con nivel "agencia". El tema corre con **pandoc + WeasyPrint**. Las tablas siguen las reglas de columnas por **proporción de guiones** del separador.

## Comando de build
```bash
pandoc "<viaje>/plan-<viaje>.md" -o "<viaje>/plan-<viaje>.pdf" \
  --pdf-engine=weasyprint \
  --css=".claude/skills/resumen-viaje/estilo-viaje.css" \
  --metadata title=" "
```
Después **leé el PDF** (Read con `pages`) para verificar portada, tablas y tarjetas antes de mandarlo.

> **Glifos seguros** en WeasyPrint: `★ · → ✓ € — «»`. **Evitá emojis pictográficos** en texto crítico (pueden salir en blanco y negro o como tofu). Un emoji suelto al cierre suele ir bien, pero no dependas de ellos.

---

## Portada (HTML crudo, primera línea del `.md`)
La página 1 va a sangre completa (el CSS le quita márgenes con `@page :first`).
```html
<div class="cover">
<div class="kicker">Plan a medida</div>
<div class="title">{{TÍTULO}}<br>{{SUBTÍTULO CORTO}}</div>
<div class="subtitle">{{una línea descriptiva, en cursiva}}</div>
<div class="rule"></div>
<div class="meta">
<b>Para:</b> {{viajeros}}<br>
<b>Origen:</b> {{ciudad/aeropuerto}}<br>
<b>Fechas:</b> {{rango}} · <b>{{N noches}}</b><br>
<b>Ruta:</b> {{resumen}}<br>
<b>Presupuesto:</b> {{tope/objetivo}}
</div>
<div class="foot">Preparado el {{fecha}}. Precios reales a esa fecha; reconfirmar al reservar. Documento para decidir, no es una compra.</div>
</div>
```
Usá `&amp;` para el signo `&` dentro del HTML.

## Títulos
- `# Sección` → H1 (serif, subrayado). Para hitos grandes (`# PARTE 1 · {{destino}}`).
- `## Subsección` → H2. `### / ####` → menores y títulos de tarjetas.

## Caja destacada oscura — `.quick` (resumen ejecutivo)
```markdown
::: {.quick}
**La idea en una frase:** {{síntesis}}.

- **{{clave 1}}:** {{...}}
:::
```

## Caja "Por qué" — `.why` + span `.pq` (OBLIGATORIO fundamentar)
Cada decisión importante lleva su razón **con un dato real**, nunca asumida.
```markdown
::: {.why}
**Por qué {{la decisión}}.** {{razón concreta y fundamentada}}. *Alternativas descartadas y por qué:* {{...}}.
:::
```
Versión en línea (dentro de una tarjeta de día):
```markdown
- <span class="pq">Por qué:</span> {{razón breve fundamentada}}
```

## Callouts de color
```markdown
::: {.tip}     **Truco / recomendación.** {{verde — ahorros, reservas}} :::
::: {.warn}    **Advertencia.** {{ámbar — seguridad, cierres, riesgos}} :::
::: {.note}    **Nota.** {{azul — aclaración, transición}} :::
::: {.destacado} **{{Experiencia/dato clave}}.** {{violeta — el highlight del viaje}} :::
```
(`.aurora` es alias de `.destacado`.)

## Tarjeta de día — `.day`
```markdown
::: {.day}
<p class="dtag">Día {{N}} · {{fecha}} · {{km/tiempo}} · {{tipo}}</p>

### {{Título evocativo}}

**Hoy:** {{recorrido en orden lógico; lugares en negrita}}.

- <span class="lbl">Actividad</span> {{opcional}} ~{{precio}}
- <span class="lbl-c">Comer</span> Almuerzo en **{{X}}** ~{{€/2}} <span class="local">mejor local</span> · Cena en **{{Y}}** <span class="michelin">★ Michelin</span>
- <span class="lbl-h">Dormir</span> **{{hotel}}** — {{€/noche}}
- <span class="lbl-a">{{Experiencia clave}}</span> {{tip}}
- <span class="pq">Por qué:</span> {{razón de la elección}}
:::
```
Etiquetas: `.lbl` (azul) · `.lbl-c` (verde, comer) · `.lbl-h` (ámbar, dormir) · `.lbl-a` (violeta, experiencia clave).

## Chips (sellos en línea)
```html
<span class="michelin">★ Michelin</span>   <!-- rojo: distinción de guía -->
<span class="local">mejor local</span>      <!-- verde: mejor opción de la zona -->
<span class="star">noche especial</span>    <!-- dorado: capricho/upgrade -->
```

## Tablas (reglas de proporción)
El ancho de cada columna = **proporción de guiones** del separador (el contenido no influye). ~80 guiones repartidos por ancho esperado; **mínimo ~12 por columna** para que un encabezado de una palabra no se parta.
```markdown
| Tramo | Aerolínea | Horario | Tipo | Precio · 2 pax |
|--------------------|--------------|----------------------|------------|----------------|
| **A → B** | {{op}} | 09:55 → 16:15 | 1 escala | **213 €** |
```
Para enlaces de reserva, usá `[web](url)` (columna angosta).

## Cierre del documento
```html
<div style="text-align:center; margin-top: 18pt; color:#5b7488; font-size:9pt;">{{frase de cierre}}<br>Plan generado con claude-travel-planner</div>
```
