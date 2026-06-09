# Referencia SerpApi — motores de viajes (cheat-sheet)

> Consultá este archivo ANTES de construir cualquier query a SerpApi, para usar los
> nombres de parámetros y campos correctos. Para un motor que no esté detallado acá,
> traé su doc oficial con WebFetch: `https://serpapi.com/<engine-con-guiones>-api`
> (ej. `https://serpapi.com/google-flights-api`).
>
> Verificado el 2026-06-08. SerpApi puede cambiar campos — si algo no matchea, reverificá la doc.

## Básico (común a todos los motores)
- **Endpoint:** `GET https://serpapi.com/search.json`
- **Auth:** parámetro `api_key` (lo inyecta `lib/serpapi.js` desde `herramientas/.env`; no hace falta pasarlo a mano).
- **Localización por defecto del proyecto:** `hl=es`, `gl=es`, `currency=EUR`.
- **Presupuesto:** plan gratis = **250 búsquedas/mes COMPARTIDAS** entre todos los motores. Cada request = 1 búsqueda. Ver consumo en https://serpapi.com/account
- Respuesta siempre trae `search_metadata` (id, status) y `search_parameters` (eco de lo pedido).

## Motores disponibles para viajes
| Motor | `engine` | Para qué | Doc |
|-------|----------|----------|-----|
| Google Flights | `google_flights` | Vuelos reales, precios, escalas | `/google-flights-api` |
| Google Flights Deals | `google_flights_deals` | Mejores chollos de vuelos | `/google-flights-deals-api` |
| Google Hotels | `google_hotels` | Hoteles y alojamientos vacacionales | `/google-hotels-api` |
| Google Local | `google_local` | Cosas para hacer / restaurantes / lugares | `/google-local-api` |
| Google Maps | `google_maps` | Lugares con `ll` (lat,long,zoom) y más detalle | `/google-maps-api` |
| Google Events | `google_events` | Eventos por fecha y ciudad | `/google-events-api` |
| Google Travel Explore | `google_travel_explore` | Inspiración: destinos/precios | `/google-travel-explore-api` |
| Tripadvisor | `tripadvisor` | Búsqueda/reseñas Tripadvisor | `/tripadvisor-api` |

---

## google_flights
**Params:** `departure_id` (IATA, p.ej. PMI), `arrival_id` (KEF/OSL/TOS/HEL/RVN/ARN), `outbound_date` (YYYY-MM-DD), `return_date` (req. si round trip), `type` (1=ida/vuelta def · 2=solo ida · 3=multi-city), `adults`, `children`, `travel_class` (1 economy · 2 premium · 3 business · 4 first), `stops` (0 cualquiera · 1 directo · 2 ≤1 escala · 3 ≤2), `currency`, `hl`, `gl`.
**Respuesta:** `best_flights[]`, `other_flights[]`. Cada item: `price` (int), `total_duration` (min), `carbon_emissions{this_flight, typical_for_this_route, difference_percent}`, `departure_token` (para traer la vuelta), `booking_token`, y `flights[]{departure_airport{name,id,time}, arrival_airport{name,id,time}, airline, flight_number, duration, airplane, travel_class}`, `layovers[]{duration,name,id,overnight}`. Además `price_insights{lowest_price, price_level, typical_price_range[min,max], price_history}`.
> Round trip: los resultados son las opciones de IDA con el **precio TOTAL**; para fijar la vuelta hay que repetir la consulta con `departure_token`.

## google_hotels
**Params:** `q` (lugar/zona, p.ej. "Tromso Noruega"), `check_in_date`, `check_out_date` (YYYY-MM-DD, **ambos obligatorios**), `adults` (def 2), `children`, `currency`, `gl`, `hl`, `sort_by` (3=precio más bajo · 8=mejor valorados · 13=más reseñados), `min_price`, `max_price`, `rating` (7=3.5+ · 8=4.0+ · 9=4.5+), `hotel_class` (2-5 estrellas), `vacation_rentals` (bool → alojamientos vacacionales), `next_page_token`.
**Respuesta:** `properties[]`. Cada item: `name`, `type` ("hotel"/"vacation rental"), `rate_per_night{lowest, extracted_lowest}`, `total_rate{lowest, extracted_lowest}`, `overall_rating`, `reviews`, `hotel_class`/`extracted_hotel_class`, `amenities[]`, `gps_coordinates{latitude,longitude}`, `link`, `images[]`.

## google_local
**Params:** `q` (consulta, p.ej. "things to do in Tromso" o "restaurantes romanticos Reikiavik"), `location` (ciudad), `gl`, `hl`, `tbs` (filtros avanzados), `start` (paginación).
**Respuesta:** `local_results[]`. Cada item: `title`, `place_id`, `rating`, `reviews`, `type` (categoría), `price`, `address`, `gps_coordinates{latitude,longitude}`, `hours`, `links` (acciones).

## google_events
**Params:** `q` (incluí la ciudad en el texto, p.ej. "Events in Tromso"), `location`, `gl`, `hl`, `htichips` (filtro de fecha: `date:today|tomorrow|week|next_week|month|next_month`; combinables con coma), `start`.
**Respuesta:** `events_results[]`. Cada item: `title`, `date{start_date, when}`, `address[]`, `link`, `venue{name, rating, reviews}`, `ticket_info[]`, `thumbnail`.

---

## Herramientas ya construidas (en `viajes/herramientas/`)
- `buscar-vuelos.js` → motor `google_flights`
- `buscar-hoteles.js` → motor `google_hotels`

## Aún no construidas (se pueden agregar con el mismo patrón usando `lib/serpapi.js`)
- `buscar-lugares.js` (google_local / google_maps) — qué hacer, restaurantes románticos
- `buscar-eventos.js` (google_events)
- `inspiracion.js` (google_travel_explore) — comparar destinos/precios
