---
name: viajes
description: Agente de viajes — busca OFERTAS reales y dinámicas (vuelos, hoteles, cruceros, paquetes) con fechas y precios; para destinos, itinerarios, qué hacer y clima usa investigación web. Usar cuando el usuario pide buscar vuelos, pasajes, precios, hoteles, alojamiento, cruceros, paquetes, o planificar/recomendar un viaje.
---

# Skill: viajes (agente de viajes)

Toolkit del workspace.

> **Principio:** las herramientas (con key) son SOLO para **ofertas dinámicas con precio** (vuelos, hoteles, cruceros, paquetes). Lo estático —destinos, clima/mejor época, qué ver, rutas, itinerarios, restaurantes— **se investiga en internet** (WebSearch/conocimiento), no se construyen integraciones. Ver `docs/agente-viajes-arquitectura.md`.

## Antes de empezar
1. Identificá el viaje (carpeta `<viaje>/`) y leé su `CLAUDE.md` si existe.
2. Para SerpApi, ver `referencia-serpapi.md`. Presupuesto: 250 búsquedas/mes (free), cada corrida = 1.
3. Guardá las ofertas/hallazgos en `<viaje>/hallazgos/` con la fecha de consulta.

## Herramientas (ofertas dinámicas)

### Vuelos — `buscar-vuelos.js`
```
node herramientas/buscar-vuelos.js PMI KEF 2026-10-02 2026-10-17 --tarde
```
Opciones: `--tarde` · `--directo` · `--adultos N` · `--moneda EUR` · `--clase 1-4` · `--max N` · `--json`.

### Hoteles — `buscar-hoteles.js`
```
node herramientas/buscar-hoteles.js "Tromso Noruega" 2026-10-02 2026-10-09 --estrellas 4 --orden precio
```
Opciones: `--adultos N` · `--moneda EUR` · `--estrellas 2-5` · `--rating 7|8|9` · `--min P` · `--max P` · `--orden precio|rating|reviews` · `--rentals` · `--top N` · `--json`.

### Cruceros / Paquetes — (a construir)
Sin API gratis → **Playwright** sobre operadores concretos para fechas + precios reales. Ver arquitectura.

## Lo estático → investigación web (sin key)
Destinos y cuándo ir, mejor época/clima, qué ver, rutas, itinerarios, restaurantes: **investigación web** (WebSearch/WebFetch/conocimiento), nunca integraciones. Volcar a `<viaje>/investigacion/` e `<viaje>/itinerario/`.

### Playbook de investigación a fondo (agentes en paralelo)
Para un plan de nivel agencia, lanzá **varios subagentes en paralelo** (un mensaje, varias tool calls), uno por dimensión. Cada agente: WebSearch/WebFetch para datos **actuales y estacionales**, **citar fuentes** (nombre/URL), precios en la moneda del usuario, y **ser honesto** (qué NO opera en esa época, qué es incierto → "a confirmar"). Pasale a cada uno: **fechas exactas, viajeros, origen, presupuesto/tope y objetivo** del viaje. Dimensiones genéricas (adaptar):

1. **Destino + clima + mejor época + luz/estacionalidad + el fenómeno clave** (auroras, ballenas, festival, buceo…): probabilidad/mejor momento, qué empacar.
2. **Ruta / itinerario**: sentido, distancias y tiempos reales, pacing cómodo, qué incluir/descartar según la época, plan B.
3. **Actividades / experiencias**: qué **sí opera** en esas fechas, precio/persona, si conviene reservar; shortlist final.
4. **Logística + presupuesto**: transporte local (auto/seguro/combustible o transporte público), alojamiento por categoría con nombres concretos, comida, conectividad/SIM, dinero/propinas, y **presupuesto por niveles**.
5. **Gastronomía**: almuerzo + cena por día/zona; distinciones (Michelin/guías) **solo donde existan**, el resto "mejor local".

Sintetizá vos; guardá lo útil en `investigacion/` y `hallazgos/`. **Económico con SerpApi:** lo estático NO gasta búsquedas — reservalas para vuelos/hoteles.

## Y después: el PDF
Con la investigación + los datos reales, armá el plan con la skill **`resumen-viaje`** (plantilla, tema visual, día a día, "Por qué" en cada decisión) → PDF → email a los destinatarios configurados.
