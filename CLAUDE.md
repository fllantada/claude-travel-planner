# claude-travel-planner — workspace

Workspace para planificar **cualquier viaje** con Claude Code. Las **herramientas, las skills y la documentación son compartidas**; cada viaje vive en **su propia carpeta** con lo que se va encontrando.

## Estructura

```
.
├── CLAUDE.md                      ← este archivo (reglas generales)
├── herramientas/                  ← scripts de búsqueda real (SerpApi) — COMPARTIDOS
│   ├── .env                       ← tus API keys (gitignored; copiar de .env.example)
│   ├── lib/serpapi.js
│   ├── buscar-vuelos.js
│   └── buscar-hoteles.js
├── .claude/skills/                ← skills del workspace
│   ├── viajes/                    ← búsqueda (SerpApi) + playbook de investigación
│   ├── resumen-viaje/             ← plan del viaje → PDF (tema + plantilla + componentes)
│   └── sendgrid/                  ← email del PDF (opcional)
├── docs/                          ← investigación de APIs + arquitectura
├── examples/                      ← outputs de ejemplo (PDFs)
└── <viaje>/                       ← UNA carpeta por viaje
    ├── CLAUDE.md                  ← datos específicos del viaje
    ├── investigacion/             ← destinos, clima, logística…
    ├── itinerario/                ← opciones de ruta y día a día
    └── hallazgos/                 ← resultados guardados (vuelos/hoteles, con fecha)
```

## Herramientas compartidas (SerpApi)

Fuente de **datos reales** (vuelos, hoteles) sin scraping propio. Una API key en `herramientas/.env` (`SERPAPI_KEY`).

| Comando (desde el root) | Qué hace |
|---|---|
| `node herramientas/buscar-vuelos.js PMI KEF 2026-10-02 2026-10-17 --tarde` | Vuelos reales (Google Flights) |
| `node herramientas/buscar-hoteles.js "Tromso" 2026-10-02 2026-10-09 --estrellas 4 --orden precio` | Hoteles (Google Hotels) |

- **Free tier: 250 búsquedas/mes**, compartidas entre motores y viajes. Cada ejecución = 1 búsqueda → **ser económico**.
- Antes de armar queries nuevas, leer `.claude/skills/viajes/referencia-serpapi.md`.
- El script lee la key del `.env`; no hace falta pasarla a mano.

## Skills del workspace

- **`viajes`** — busca ofertas reales (vuelos, hoteles) **+ playbook de investigación** (agentes en paralelo por dimensión).
- **`resumen-viaje`** — arma el **plan de viaje en PDF de nivel agencia** (día a día, precios, enlaces, **cada decisión fundamentada**) → email. Trae `estilo-viaje.css`, `plantilla-plan.md` y `componentes.md`.
- **`sendgrid`** — manda el PDF por email (a las direcciones del `.env`). Opcional.

## Cómo armar un plan de máxima calidad (cualquier viaje)
1. Crear `<viaje>/` con `CLAUDE.md` + `investigacion/ itinerario/ hallazgos/`, y confirmar los datos del viaje.
2. **Investigar a fondo** con el playbook de agentes de `viajes` → guardar en `investigacion/` y `hallazgos/`.
3. **Datos reales** de vuelos/hoteles con SerpApi (económico; guardar con fecha de consulta).
4. Escribir el `.md` desde `plantilla-plan.md` con los componentes (**"Por qué" en cada decisión, sin asumir**; nada inventado → "a confirmar").
5. PDF con `estilo-viaje.css` y **leerlo para verificar**.
6. Email (opcional) a los destinatarios del `.env`.

## Reglas de trabajo
- **No asumir datos del viaje** (fechas, viajeros, presupuesto, destino) → confirmarlos antes de gastar búsquedas o afirmar nada.
- **Fundamentar cada decisión** con un dato real; nunca inventar precios/enlaces → "a confirmar".
- **Guardar lo que se encuentra** en la carpeta del viaje correcto (con la fecha de consulta).
- **Datos reales > scraping.** Usar las herramientas SerpApi; Playwright solo como último recurso.
- Precios y disponibilidad cambian rápido: anotar siempre cuándo se consultó.
