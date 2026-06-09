'use strict';
/**
 * lib/serpapi.js — helper compartido por todas las herramientas de viajes.
 * Lee la SERPAPI_KEY del archivo herramientas/.env (el propio script lo lee;
 * nadie necesita ver el valor) y hace la request a SerpApi.
 */
const fs = require('node:fs');
const path = require('node:path');

// herramientas/lib/ -> herramientas/.env
function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m) continue;
    const v = m[2].replace(/^["']|["']$/g, '').trim();
    if (!(m[1] in process.env)) process.env[m[1]] = v;
  }
}

async function serpapiSearch(params) {
  loadEnv();
  const key = process.env.SERPAPI_KEY;
  if (!key) {
    throw new Error('Falta SERPAPI_KEY en herramientas/.env — conseguila gratis en https://serpapi.com/manage-api-key y pegala ahi.');
  }
  const usp = new URLSearchParams({ ...params, api_key: key });
  const res = await fetch(`https://serpapi.com/search.json?${usp.toString()}`);
  let data;
  try { data = await res.json(); }
  catch { throw new Error(`Respuesta no-JSON de SerpApi (HTTP ${res.status})`); }
  if (!res.ok || data.error) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

// ── Helpers de formato compartidos ───────────────────────────────────────────
function fmtDur(min) {
  if (min == null) return '?';
  const h = Math.floor(min / 60), m = min % 60;
  return `${h}h${m ? ` ${m}m` : ''}`;
}
function hhmm(t) { if (!t) return '??:??'; const p = String(t).split(' '); return p[1] || t; }
function hourOf(t) { if (!t) return null; const p = String(t).split(' '); if (!p[1]) return null; return parseInt(p[1].split(':')[0], 10); }

module.exports = { loadEnv, serpapiSearch, fmtDur, hhmm, hourOf };
