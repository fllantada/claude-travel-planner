#!/usr/bin/env node
'use strict';
/**
 * buscar-hoteles.js — Hoteles / alojamientos vía SerpApi (motor Google Hotels).
 *
 * Uso:
 *   node buscar-hoteles.js "<LUGAR/CONSULTA>" <CHECKIN> <CHECKOUT> [opciones]
 * Ejemplo (Tromsø, 1 semana, pareja, 4★, ordenado por precio):
 *   node buscar-hoteles.js "Tromso Noruega" 2026-10-02 2026-10-09 --estrellas 4 --orden precio
 *
 * Opciones:
 *   --adultos N    Nº de adultos (default 2)
 *   --moneda XXX   Moneda ISO (default EUR)
 *   --estrellas N  Categoría mínima 2-5 (hotel_class)
 *   --rating R     Nota mínima: 7 (3.5+) · 8 (4.0+) · 9 (4.5+)
 *   --min P        Precio mínimo por noche
 *   --max P        Precio máximo por noche
 *   --orden X      precio | rating | reviews   (sort_by)
 *   --rentals      Buscar alojamientos vacacionales en vez de hoteles
 *   --top N        Máximo de resultados (default 12)
 *   --json         Volcar el JSON crudo y salir
 */
const { serpapiSearch } = require('./lib/serpapi');

const ORDEN = { precio: '3', rating: '8', reviews: '13' };

function parseArgs(argv) {
  const pos = [];
  const opt = { adultos: 2, moneda: 'EUR', top: 12, json: false, rentals: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') opt.json = true;
    else if (a === '--rentals') opt.rentals = true;
    else if (a === '--adultos') opt.adultos = parseInt(argv[++i], 10);
    else if (a === '--moneda') opt.moneda = String(argv[++i]).toUpperCase();
    else if (a === '--estrellas') opt.estrellas = parseInt(argv[++i], 10);
    else if (a === '--rating') opt.rating = parseInt(argv[++i], 10);
    else if (a === '--min') opt.min = parseInt(argv[++i], 10);
    else if (a === '--max') opt.max = parseInt(argv[++i], 10);
    else if (a === '--orden') opt.orden = String(argv[++i]).toLowerCase();
    else if (a === '--top') opt.top = parseInt(argv[++i], 10);
    else if (a.startsWith('--')) { console.error(`Opción desconocida: ${a}`); process.exit(2); }
    else pos.push(a);
  }
  return { pos, opt };
}

function usage() {
  console.log(`
Uso:  node buscar-hoteles.js "<LUGAR/CONSULTA>" <CHECKIN> <CHECKOUT> [opciones]
Ej.:  node buscar-hoteles.js "Tromso Noruega" 2026-10-02 2026-10-09 --estrellas 4 --orden precio

Opciones: --adultos N --moneda EUR --estrellas 2-5 --rating 7|8|9 --min P --max P
          --orden precio|rating|reviews --rentals --top N --json
`);
}

async function main() {
  const { pos, opt } = parseArgs(process.argv.slice(2));
  if (pos.length < 3) { usage(); process.exit(pos.length === 0 ? 0 : 2); }

  const [q, checkin, checkout] = pos;
  const params = {
    engine: 'google_hotels',
    q,
    check_in_date: checkin,
    check_out_date: checkout,
    adults: String(opt.adultos),
    currency: opt.moneda,
    hl: 'es',
    gl: 'es',
  };
  if (opt.estrellas) params.hotel_class = String(opt.estrellas);
  if (opt.rating) params.rating = String(opt.rating);
  if (opt.min != null) params.min_price = String(opt.min);
  if (opt.max != null) params.max_price = String(opt.max);
  if (opt.orden && ORDEN[opt.orden]) params.sort_by = ORDEN[opt.orden];
  if (opt.rentals) params.vacation_rentals = 'true';

  console.log(`\n🏨  "${q}"  ${checkin} → ${checkout}  ·  ${opt.adultos} adulto(s) · ${opt.moneda}${opt.estrellas ? ` · ${opt.estrellas}★+` : ''}${opt.orden ? ` · orden: ${opt.orden}` : ''}${opt.rentals ? ' · alojamientos vacacionales' : ''}`);

  let data;
  try { data = await serpapiSearch(params); }
  catch (e) { console.error(`❌ ${e.message}`); process.exit(1); }

  if (opt.json) { console.log(JSON.stringify(data, null, 2)); return; }

  let props = data.properties || [];
  props = props.slice(0, opt.top);
  if (!props.length) { console.log('Sin resultados. Probá otra consulta/fechas o aflojá los filtros.'); return; }

  props.forEach((p, i) => {
    const noche = p.rate_per_night?.lowest || (p.rate_per_night?.extracted_lowest != null ? `${p.rate_per_night.extracted_lowest} ${opt.moneda}` : '?');
    const total = p.total_rate?.lowest || (p.total_rate?.extracted_lowest != null ? `${p.total_rate.extracted_lowest} ${opt.moneda}` : null);
    const estrellas = p.extracted_hotel_class || p.hotel_class || '';
    const rating = p.overall_rating != null ? `⭐${p.overall_rating}${p.reviews ? ` (${p.reviews})` : ''}` : 's/valoración';
    console.log(`${String(i + 1).padStart(2)}. ${rating}  │  💶 ${noche}/noche${total ? ` · total ${total}` : ''}`);
    console.log(`    ${p.name}${estrellas ? ` [${estrellas}★]` : ''}${p.type ? ` · ${p.type}` : ''}`);
    if (Array.isArray(p.amenities) && p.amenities.length) console.log(`    ✓ ${p.amenities.slice(0, 6).join(' · ')}`);
    if (p.link) console.log(`    ${p.link}`);
  });
  console.log('');
}

main();
