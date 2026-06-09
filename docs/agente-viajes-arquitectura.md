# Arquitectura del agente de viajes `viajes`

> **Principio rector:** las herramientas con API/key son SOLO para **ofertas dinámicas con precio que cambian en el tiempo** (vuelos, hoteles, cruceros, paquetes). Todo lo demás —destinos, clima/mejor época, qué ver, rutas, itinerarios, info práctica, restaurantes para recomendar— **se investiga en internet** (WebSearch/conocimiento), NO se construye integración. Evitar sobre-ingeniería.
> Actualizado 2026-06-08.

## Con herramienta (datos dinámicos = ofertas con precio)

| Qué | Fuente | Estado |
|---|---|---|
| ✈️ Vuelos | SerpApi `google_flights` | ✅ listo (`buscar-vuelos.js`) |
| 🏨 Hoteles | SerpApi `google_hotels` | ✅ listo (`buscar-hoteles.js`) |
| 🚢 Cruceros | **Playwright** sobre Hurtigruten / Havila / agregadores (no hay API gratis) | a construir |
| 📦 Paquetes (vuelo+hotel / tours) | a investigar (OTAs; probablemente Playwright) | pendiente |

**Única key en uso:** `SERPAPI_KEY` (250 búsquedas/mes, compartidas). No se usan más keys por ahora.

## Sin herramienta (estático → se investiga en internet)

Destinos y cuándo ir · clima / mejor época · probabilidad de auroras para planificar · puntos de interés / qué ver · rutas e itinerarios · info práctica · recomendaciones de restaurantes.
→ Se resuelve con **WebSearch / conocimiento** y se guarda en `<viaje>/investigacion/` e `<viaje>/itinerario/`. No requiere API ni key.

## Descartado (era sobre-ingeniería)
Geoapify (POIs), OpenRouteService (rutas), Open-Meteo/NOAA (clima/auroras), Viator (actividades). La info es estática o researchable; no cambia como un precio. Se removieron `clima.js` y `auroras.js`.

## Cruceros — notas (gap clave)
- No hay API gratis tipo SerpApi. Widgety/Traveltek son B2B/pagas → descartadas para uso personal.
- Universo de auroras = **pocos operadores**: Hurtigruten y Havila (costeros de Noruega, salida Bergen) + expedición (HX, Ponant, Viking). Pocas webs → **Playwright** para sacar fechas + precios reales y guardarlos en `<viaje>/hallazgos/`.

## Paquetes — a investigar
Ofertas que combinan vuelo+hotel(+traslados) son dinámicas y "clave". SerpApi no las cubre. Investigar fuentes (OTAs/operadores) antes de construir; probable camino = Playwright sobre sitios concretos.
