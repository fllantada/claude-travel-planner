---
name: resumen-viaje
description: Arma el plan/informe de un viaje en PDF de nivel "agencia" (día a día, con precios, enlaces para reservar, decisiones fundamentadas) y lo manda por email. Usar cuando el usuario pide el plan del viaje, el resumen/informe, reporte en PDF, mandame el plan por mail, o un plan para revisar/decidir. Sirve para cualquier destino y cualquier fecha.
---

# Skill: resumen-viaje — plan de viaje PDF de nivel agencia

Convierte la investigación + los datos reales de un viaje en un **PDF hermoso, día a día, listo para decidir y reservar**, y lo manda por email. **Genérico: cualquier destino, cualquier fecha, mismo nivel de calidad.** Usa pandoc + WeasyPrint con el tema `estilo-viaje.css`, y la skill `sendgrid` para el email.

## Archivos de esta skill
- **`estilo-viaje.css`** — el tema visual (portada a sangre, tarjetas de día, chips, cajas de color). NO es específico de ningún viaje.
- **`componentes.md`** — cheat-sheet copy-paste de cada componente (portada, `.quick`, `.why`, `.day`, callouts, chips, tablas) + comando de build.
- **`plantilla-plan.md`** — esqueleto rellenable para arrancar cualquier plan. Copialo y completá.

## Flujo end-to-end (de viaje a PDF en la casilla)

**0. Contexto.** Leé el `CLAUDE.md` del viaje si existe. **No asumas** fechas/viajeros/presupuesto/destino: si falta algo central, confirmá. Convertí fechas relativas a absolutas.

**1. Investigación a fondo.** Usá el playbook de agentes en paralelo de la skill **`viajes`** (destino+clima+mejor época, ruta/itinerario, actividades+precios+temporada, logística+presupuesto, gastronomía). Guardá lo que vuelve en `<viaje>/investigacion/` y `<viaje>/hallazgos/`.

**2. Datos reales (dinámicos).** Vuelos y hoteles con las herramientas SerpApi de `viajes` (`buscar-vuelos.js`, `buscar-hoteles.js`). **Ser económico** (free tier de 250/mes); guardá los outputs en `<viaje>/hallazgos/` con la **fecha de consulta**.

**3. Escribir el markdown.** Copiá `plantilla-plan.md` a `<viaje>/plan-<viaje>.md` y completá con los componentes de `componentes.md`. Respetá la **barra de calidad** y las **reglas duras** (abajo).

**4. PDF + verificación.** Convertí con pandoc + WeasyPrint y el tema (rutas relativas al root del repo):
```bash
pandoc "<viaje>/plan-<viaje>.md" -o "<viaje>/plan-<viaje>.pdf" \
  --pdf-engine=weasyprint \
  --css=".claude/skills/resumen-viaje/estilo-viaje.css" \
  --metadata title=" "
```
**Leé el PDF** (Read con `pages`) para confirmar portada, tablas (que no se parta ningún encabezado) y tarjetas. Si una columna se rompe, ajustá la **proporción de guiones** del separador (mínimo ~12 guiones/columna).

**5. Email.** Mandá el PDF con la skill **`sendgrid`** (Patrón A, con adjunto) a **los destinatarios configurados en `.env`** (`EMAIL_TO` / `EMAIL_TO2`). Subject corto sin emojis: `"Viaje <destino> — <tema> <fecha>"`. Confirmá al final: PDF (tamaño) + email (HTTP 202).

## Barra de calidad — qué DEBE tener el plan (obligatorio)
1. **Portada** a sangre con título, viajeros, fechas, ruta, presupuesto.
2. **Resumen ejecutivo** (`.quick`): la idea en una frase + claves + coste total + la verdad honesta.
3. **Decisiones fundamentadas** (`.why` + `.pq`): **cada** elección grande (destino, reparto de noches, transporte, ruta, vehículo, hotel, actividad) con su **"Por qué" con un dato real**, y las alternativas descartadas. **Nunca asumir.**
4. **Transporte real**: tabla con precio, horarios, escalas, enlace/operador.
5. **Alojamientos**: tabla con €/noche, rating y **enlace para reservar** (link real de la búsqueda).
6. **Día a día** en tarjetas `.day`: recorrido en orden lógico, **almuerzo + cena** (con chip `★ Michelin` donde exista la guía, o `mejor local`), hotel de la noche, la **experiencia clave** del viaje y un **Por qué** del día/base.
7. **Experiencias** con precio/persona y **qué sí/no opera** en la época (honestidad de temporada).
8. **Presupuesto** (una columna si hay tope; niveles si conviene comparar), con por-persona y, si hay tope, **margen libre** + caprichos opcionales que entran.
9. **Checklist** (reservar / qué llevar según clima / práctico) y **Notas, supuestos y advertencias** (qué es real vs estimado, sin garantías del fenómeno clave, plan B de clima).

## Reglas duras
- **No inventar** precios ni enlaces → marcar **"a confirmar"**. Anotar siempre la **fecha de cotización**.
- **Fundamentar, no asumir.** Si no hay dato, decir que falta; no rellenar con suposiciones.
- **Guardar** el `.md` y el `.pdf` en `<viaje>/`, y los outputs de búsqueda en `hallazgos/`.
- Es un informe **para decidir**, no una compra: no se reserva ni se paga nada.

## Adaptar a cualquier viaje
- **El "fenómeno/experiencia clave"** cambia (auroras, ballenas, un festival, buceo, una temporada): usá la caja `.destacado` y la etiqueta `.lbl-a` para lo que sea el corazón de ese viaje.
- **El transporte** puede ser vuelo, tren, auto, ferry o crucero: misma tabla, mismo "Por qué".
- **Uno o varios destinos**: repetí el bloque `# PARTE N · <destino>` con sus alojamientos y día a día.
- **Michelin/guías** solo donde existan; en el resto, "mejor local" marcado como tal — nunca inventar una distinción.
