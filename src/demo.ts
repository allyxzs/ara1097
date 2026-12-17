// demo.ts — deterministic offline demo: 12 fictional urban gardens in
// 5 fictional neighborhoods, fixed reference date. Also renders the CLI
// report in EN (default), PT or ES for `--lang en|pt|es`.
import { mapear } from "./hortas.ts";
import type { Atlas, HortaEntrada } from "./hortas.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Idioma = "en" | "pt" | "es";

export const HORTAS_DEMO: HortaEntrada[] = [
  { id: "R1", name: "Riverbank Beds", neighborhood: "Riverside", areaM2: 1800, productionKg: 7200, families: 96, greenCoverPct: 68, x: 18, y: 72, mainCrop: "leafy greens" },
  { id: "R2", name: "Floodplain Rows", neighborhood: "Riverside", areaM2: 1200, productionKg: 5400, families: 70, greenCoverPct: 61, x: 27, y: 81, mainCrop: "beans" },
  { id: "R3", name: "Levee Herbs", neighborhood: "Riverside", areaM2: 500, productionKg: 2250, families: 34, greenCoverPct: 55, x: 10, y: 60, mainCrop: "herbs" },
  { id: "M1", name: "Market Roof Garden", neighborhood: "Old Market", areaM2: 450, productionKg: 1620, families: 38, greenCoverPct: 44, x: 47, y: 45, mainCrop: "tomatoes" },
  { id: "M2", name: "Arcade Courtyard", neighborhood: "Old Market", areaM2: 300, productionKg: 840, families: 25, greenCoverPct: 36, x: 54, y: 39, mainCrop: "peppers" },
  { id: "H1", name: "Terrace Steps", neighborhood: "Hilltop", areaM2: 900, productionKg: 2700, families: 54, greenCoverPct: 58, x: 72, y: 21, mainCrop: "potatoes" },
  { id: "H2", name: "Slope Orchard", neighborhood: "Hilltop", areaM2: 1500, productionKg: 4200, families: 61, greenCoverPct: 72, x: 83, y: 30, mainCrop: "fruit" },
  { id: "S1", name: "Rail Yard Beds", neighborhood: "Station District", areaM2: 2100, productionKg: 7350, families: 120, greenCoverPct: 33, x: 62, y: 67, mainCrop: "corn" },
  { id: "S2", name: "Depot Greens", neighborhood: "Station District", areaM2: 800, productionKg: 3200, families: 47, greenCoverPct: 29, x: 71, y: 77, mainCrop: "leafy greens" },
  { id: "G1", name: "Community Orchard", neighborhood: "Garden Suburb", areaM2: 2400, productionKg: 9600, families: 88, greenCoverPct: 81, x: 14, y: 23, mainCrop: "fruit" },
  { id: "G2", name: "School Garden", neighborhood: "Garden Suburb", areaM2: 600, productionKg: 2100, families: 90, greenCoverPct: 52, x: 24, y: 32, mainCrop: "vegetables" },
  { id: "G3", name: "Herb Spiral Collective", neighborhood: "Garden Suburb", areaM2: 350, productionKg: 1400, families: 30, greenCoverPct: 47, x: 33, y: 17, mainCrop: "herbs" },
];

export function executarDemo(): Atlas {
  return mapear(HORTAS_DEMO, DATA_REFERENCIA);
}

const TEXTOS: Record<Idioma, Record<string, string>> = {
  en: {
    title: "ARA 1097 Urban Agriculture Atlas",
    demo: "demo (fictional gardens)",
    analysisOf: "atlas of",
    gardens: "Gardens", neighborhoods: "neighborhoods", area: "Area",
    production: "Production", families: "families", yield: "Overall yield",
    green: "Green cover (area-weighted)",
    bands: "Yield bands", high: "high", medium: "medium", low: "low",
    ranking: "Neighborhoods ranked by yield (kg/m²):",
    share: "of production", kgFam: "kg/family",
    topYield: "Top yield", topProd: "Top production", greenest: "Greenest",
    rec: "Recommendations",
    note1: "Note: schematic local map over data you provide (fictional in",
    note2: "the demo) — it does not replace an official registry or",
    note3: "municipal/agricultural agency records.",
  },
  pt: {
    title: "ARA 1097 Atlas de Agricultura Urbana",
    demo: "demo (hortas fictícias)",
    analysisOf: "atlas de",
    gardens: "Hortas", neighborhoods: "bairros", area: "Área",
    production: "Produção", families: "famílias", yield: "Rendimento geral",
    green: "Cobertura verde (ponderada pela área)",
    bands: "Faixas de rendimento", high: "alto", medium: "médio", low: "baixo",
    ranking: "Bairros por rendimento (kg/m²):",
    share: "da produção", kgFam: "kg/família",
    topYield: "Maior rendimento", topProd: "Maior produção", greenest: "Mais verde",
    rec: "Recomendações",
    note1: "Nota: mapa esquemático local sobre dados que você fornece",
    note2: "(fictícios na demo) — não substitui cadastro oficial nem",
    note3: "registros de órgãos municipais/agrícolas.",
  },
  es: {
    title: "ARA 1097 Atlas de Agricultura Urbana",
    demo: "demo (huertas ficticias)",
    analysisOf: "atlas de",
    gardens: "Huertas", neighborhoods: "barrios", area: "Área",
    production: "Producción", families: "familias", yield: "Rendimiento general",
    green: "Cobertura verde (ponderada por área)",
    bands: "Niveles de rendimiento", high: "alto", medium: "medio", low: "bajo",
    ranking: "Barrios por rendimiento (kg/m²):",
    share: "de la producción", kgFam: "kg/familia",
    topYield: "Mayor rendimiento", topProd: "Mayor producción", greenest: "Más verde",
    rec: "Recomendaciones",
    note1: "Nota: mapa esquemático local sobre datos que tú proporcionas",
    note2: "(ficticios en la demo) — no reemplaza un registro oficial ni",
    note3: "los registros de organismos municipales/agrícolas.",
  },
};

export function relatorioDemo(
  a: Atlas = executarDemo(),
  lang: Idioma = "en",
  origem?: string,
): string {
  const t = TEXTOS[lang] ?? TEXTOS.en;
  const s = a.summary;
  const titulo = origem ? `${t.analysisOf} ${origem}` : t.demo;
  const lines = [
    `${t.title} — ${titulo} (${s.referenceDate})`,
    `${t.gardens}: ${s.gardenCount} · ${s.neighborhoodCount} ${t.neighborhoods} · ${t.area}: ${s.totalAreaM2} m² · ${t.production}: ${s.totalProductionKg} kg · ${s.totalFamilies} ${t.families}`,
    `${t.yield}: ${s.overallYieldKgPerM2} kg/m² · ${s.kgPerFamily} ${t.kgFam} · ${t.green}: ${s.greenCoverPct}%`,
    `${t.bands}: ${t.high} ${s.bands.high} · ${t.medium} ${s.bands.medium} · ${t.low} ${s.bands.low}`,
    "",
    t.ranking,
    ...a.neighborhoods.map((b) =>
      `  #${b.rankByYield} ${b.neighborhood.padEnd(18)} ${String(b.yieldKgPerM2).padStart(5)} kg/m²  ${String(b.totalProductionKg).padStart(6)} kg (${b.productionSharePct}% ${t.share})  ${b.totalAreaM2} m²  ${b.totalFamilies} ${t.families}  ${t.green.split(" (")[0].toLowerCase()} ${b.greenCoverPct}%`),
    "",
    `${t.topYield}: ${s.topYieldNeighborhood} · ${t.topProd}: ${s.topProductionNeighborhood} · ${t.greenest}: ${s.greenestNeighborhood}`,
    `${t.rec}: ${s.recommendations.join(", ")}`,
    t.note1, t.note2, t.note3,
  ];
  return lines.join("\n") + "\n";
}
