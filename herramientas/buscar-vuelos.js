#!/usr/bin/env node
'use strict';
/**
 * buscar-vuelos.js — Vuelos REALES vía SerpApi (motor Google Flights).
 *
 * Uso:
 *   node buscar-vuelos.js <ORIGEN> <DESTINO> <IDA> [VUELTA] [opciones]
 * Ejemplo (Palma → Reikiavik, ~2 semanas, pareja, salida por la tarde):
 *   node buscar-vuelos.js PMI KEF 2026-10-02 2026-10-17 --tarde
 *
 * Opciones:
 *   --tarde        Solo vuelos de ida que salen a partir de las 12:00
 *   --directo      Solo vuelos sin escalas
 *   --adultos N    Nº de adultos (default 2)
 *   --moneda XXX   Moneda ISO (default EUR)
 *   --clase N      1 economy (def) · 2 premium · 3 business · 4 first
 *   --max N        Máximo de resultados (default 12)
 *   --json         Volcar el JSON crudo y salir
 */
const { serpapiSearch, fmtDur, hhmm, hourOf } = require('./lib/serpapi');

function parseArgs(argv) {
  const pos = [];
  const opt = { adultos: 2, moneda: 'EUR', clase: 1, max: 12, tarde: false, directo: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--tarde') opt.tarde = true;
    else if (a === '--directo') opt.directo = true;
    else if (a === '--json') opt.json = true;
    else if (a === '--adultos') opt.adultos = parseInt(argv[++i], 10);
    else if (a === '--moneda') opt.moneda = String(argv[++i]).toUpperCase();
    else if (a === '--clase') opt.clase = parseInt(argv[++i], 10);
    else if (a === '--max') opt.max = parseInt(argv[++i], 10);
    else if (a.startsWith('--')) { console.error(`Opción desconocida: ${a}`); process.exit(2); }
    else pos.push(a);
  }
  return { pos, opt };
}

function usage() {
  console.log(`
Uso:  node buscar-vuelos.js <ORIGEN> <DESTINO> <IDA> [VUELTA] [opciones]
Ej.:  node buscar-vuelos.js PMI KEF 2026-10-02 2026-10-17 --tarde

Códigos (auroras):  KEF Reikiavik · OSL Oslo · TOS Tromsø · HEL Helsinki · RVN Rovaniemi · ARN Estocolmo
Opciones: --tarde --directo --adultos N --moneda EUR --clase 1-4 --max N --json
`);
}

async function main() {
  const { pos, opt } = parseArgs(process.argv.slice(2));
  if (pos.length < 3) { usage(); process.exit(pos.length === 0 ? 0 : 2); }

  const [origen, destino, ida, vuelta] = pos;
  const roundTrip = Boolean(vuelta);

  const params = {
    engine: 'google_flights',
    departure_id: origen.toUpperCase(),
    arrival_id: destino.toUpperCase(),
    outbound_date: ida,
    type: roundTrip ? '1' : '2',
    adults: String(opt.adultos),
    travel_class: String(opt.clase),
    currency: opt.moneda,
    hl: 'es',
    gl: 'es',
  };
  if (roundTrip) params.return_date = vuelta;
  if (opt.directo) params.stops = '1';

  console.log(`\n🔎  ${origen.toUpperCase()} → ${destino.toUpperCase()}  ${ida}${roundTrip ? `  ↔  ${vuelta}` : ' (solo ida)'}  ·  ${opt.adultos} adulto(s) · ${opt.moneda}${opt.directo ? ' · solo directos' : ''}${opt.tarde ? ' · salida por la tarde' : ''}`);

  let data;
  try { data = await serpapiSearch(params); }
  catch (e) { console.error(`❌ ${e.message}`); process.exit(1); }

  if (opt.json) { console.log(JSON.stringify(data, null, 2)); return; }

  const pi = data.price_insights;
  if (pi) {
    const rango = Array.isArray(pi.typical_price_range) ? `${pi.typical_price_range[0]}–${pi.typical_price_range[1]} ${opt.moneda}` : '?';
    console.log(`💡  Más bajo visto: ${pi.lowest_price} ${opt.moneda} · rango típico: ${rango} · nivel: ${pi.price_level || '?'}\n`);
  }

  let flights = [...(data.best_flights || []), ...(data.other_flights || [])];
  if (opt.tarde) {
    flights = flights.filter(f => { const h = hourOf(f.flights?.[0]?.departure_airport?.time); return h != null && h >= 12; });
  }
  flights.sort((a, b) => (a.price || 1e9) - (b.price || 1e9));
  flights = flights.slice(0, opt.max);

  if (!flights.length) { console.log('Sin resultados para esos filtros. Probá sin --tarde / --directo o con otras fechas.'); return; }
  if (roundTrip) {
    console.log('ℹ️  Ida/vuelta: se listan opciones de IDA con el PRECIO TOTAL del round trip.');
    console.log('   (elegir un vuelo de vuelta concreto requiere una 2ª consulta con su token).\n');
  }

  flights.forEach((f, i) => {
    const segs = f.flights || [];
    const first = segs[0]?.departure_airport, last = segs[segs.length - 1]?.arrival_airport;
    const escalas = Math.max(0, segs.length - 1);
    const aerolineas = [...new Set(segs.map(s => s.airline).filter(Boolean))];
    const overnight = (f.layovers || []).some(l => l.overnight);
    const co2 = f.carbon_emissions?.difference_percent;
    const co2str = (typeof co2 === 'number') ? ` · CO₂ ${co2 > 0 ? '+' : ''}${co2}%` : '';
    console.log(`${String(i + 1).padStart(2)}. 💶 ${String(f.price ?? '?').padStart(5)} ${opt.moneda}  │  ${aerolineas.join(' / ') || '?'}`);
    console.log(`    ${first?.id || origen} ${hhmm(first?.time)} → ${last?.id || destino} ${hhmm(last?.time)}  ·  ${fmtDur(f.total_duration)}  ·  ${escalas === 0 ? 'directo' : `${escalas} escala(s)`}${overnight ? ' · nocturno' : ''}${co2str}`);
    if (escalas > 0) {
      const vias = (f.layovers || []).map(l => `${l.id || l.name}${l.duration ? ` (${fmtDur(l.duration)})` : ''}`).join(', ');
      if (vias) console.log(`       vía ${vias}`);
    }
  });
  console.log('');
}

main();
