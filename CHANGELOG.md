# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1097 Urban Agriculture Atlas (Atlas de
  Agricultura Urbana), family 10xx Mundo Físico & Ambiente.
- Urban gardens (neighborhood, area m², production kg, families,
  green cover, relative x/y) mapped into per-garden yield (kg/m²)
  with bands, neighborhood aggregates (totals, area-weighted green
  cover, production/area shares), yield and production rankings,
  city summary and recommendations.
- CLI: `demo`, `map <gardens.json>`, `grafico`, `serve`, `--version`,
  with `--lang en|pt|es` on the text report.
- Local API on 127.0.0.1:10970 (`/api/health`, `/api/demo`,
  `POST /api/map`) and a trilingual schematic-map page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (12 fictional gardens, 5 neighborhoods,
  2026-12-17) and chart.
