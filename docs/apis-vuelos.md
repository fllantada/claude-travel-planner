# Investigación — APIs / fuentes de datos de vuelos

> Objetivo: obtener vuelos reales y actualizados (fechas, precios, aerolíneas/proveedores)
> de forma **simple y sin hacer scraping propio**, para una skill de viajes.
> Fecha de la investigación: **2026-06**. Los free tiers y el estado de estas APIs cambian seguido — reverificar antes de implementar.

## TL;DR — recomendación

| Para qué | Opción | Por qué |
|----------|--------|---------|
| **Precios reales YA, mínimo setup** | **SerpApi – Google Flights** | Es Google Flights "servido" por API. REST simple (GET + `api_key`). 250 búsquedas/mes gratis. Precios reales + price_insights. No scrapeás vos. |
| **Motor reservable, para crecer** | **Duffel** | Ofertas reales y *bookables* (NDC + aerolíneas). Alta gratis, SDK Node/Python, podés llegar a reservar. Más pasos (offer request → offers). |
| **Explorar fechas/mes más barato (gratis)** | **Travelpayouts / Aviasales Data API** | Token gratis al instante. Calendario de precios "más baratos por día/mes". OJO: datos **cacheados** (2-7 días), no live. |

**Stack de esta skill:** SerpApi como fuente principal de precios reales (vuelos + hoteles). Duffel si más adelante se quiere reservar por API. Scraping con Playwright solo como último recurso.

---

## Descartados (no sirven hoy)
- **Amadeus for Developers (Self-Service)** ❌ — Anunció que **decomisiona el portal Self-Service el 17/07/2026**. Construir sobre esto ahora = dead end. Fuente: [PhocusWire](https://www.phocuswire.com/amadeus-shut-down-self-service-apis-portal-developers).
- **Booking.com** ❌ — **No hay API pública** de vuelos; solo "Connectivity Partners" con aprobación, y su Demand API es de hoteles/autos. Fuente: [developers.booking.com/demand](https://developers.booking.com/demand).
- **Kiwi.com / Tequila API** ❌ — Pasó a **invitation-only**; sin acceso público auto-servicio. Fuente: [Kiwi media](https://media.kiwi.com/articles-and-interviews/better-for-business-kiwi-com-takes-a-new-approach-to-partnerships/).

---

## Viables (detalle)

### 1. SerpApi — Google Flights / Google Hotels ⭐ (recomendada)
- **Qué da:** resultados reales de Google Flights/Hotels — precios actuales, aerolíneas, escalas, duración, `price_insights`.
- **Free tier:** **250 búsquedas/mes gratis** (sin tarjeta). Pago: $25/mes = 1.000 búsquedas, etc.
- **Auth:** API key simple en el query string. Una sola env var (`SERPAPI_KEY`). REST GET, sin OAuth.
- **Matiz honesto:** "sin scraping" = vos no scrapeás; SerpApi scrapea Google como servicio (de pago, legítimo).
- Fuentes: [serpapi.com/google-flights-api](https://serpapi.com/google-flights-api), [pricing](https://serpapi.com/pricing).

### 2. Duffel (para reservar)
- **Qué da:** ofertas reales y reservables vía NDC. Flujo: *Offer Request* → *Offers*.
- **Free/test:** alta en ~1 min; sandbox con precios no realistas. Producción gratis de activar (cobran ~1% por reserva).
- **Auth:** token. SDK oficial Node/Python. Único que permite **reservar** por API.
- Fuentes: [duffel.com/pricing](https://duffel.com/pricing).

### 3. Travelpayouts / Aviasales Data API (gratis, complemento)
- **Qué da:** precios más baratos por ruta/fecha, calendario de precios por día/mes.
- **Matiz:** datos **cacheados** (2-7 días) → no es live; ideal para "¿qué semana conviene?", no para el precio exacto del día.
- Fuentes: [Aviasales Data API](https://support.travelpayouts.com/hc/en-us/articles/203956163-Aviasales-Data-API).

---

## Fallback: scraping con Playwright (último recurso)
Scrapear Google Flights / Skyscanner / aerolíneas es posible pero **frágil** (DOM cambiante, bloqueos, captchas) y roza los ToS. Solo si se descartan todas las APIs.
