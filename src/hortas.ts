// hortas.ts — core of ARA 1097 Urban Agriculture Atlas.
// Pure, deterministic, offline. Turns urban gardens supplied by the user
// (neighborhood, area m², production kg, families served, green cover %,
// relative x/y position on a schematic map) into per-garden yield
// (kg/m²), neighborhood aggregates, rankings and a summary.
// It is a schematic local atlas only: no geocoding, no official registry,
// no satellite or municipal data — it reasons over the numbers given.

export type FaixaRendimento = "high" | "medium" | "low";

export interface HortaEntrada {
  id: string;
  name: string;
  neighborhood: string;
  areaM2: number;
  productionKg: number;
  families: number;
  greenCoverPct: number; // 0..100
  x: number; // 0..100 relative position on the schematic map
  y: number; // 0..100 relative position on the schematic map
  mainCrop?: string;
}

export interface HortaMapeada extends HortaEntrada {
  yieldKgPerM2: number;
  kgPerFamily: number | null;
  areaPerFamilyM2: number | null;
  band: FaixaRendimento;
}

export interface Bairro {
  neighborhood: string;
  gardenCount: number;
  gardenIds: string[];
  totalAreaM2: number;
  totalProductionKg: number;
  totalFamilies: number;
  yieldKgPerM2: number;
  kgPerFamily: number | null;
  areaPerFamilyM2: number | null;
  greenCoverPct: number; // area-weighted
  productionSharePct: number;
  areaSharePct: number;
  rankByYield: number;
  rankByProduction: number;
}

export interface Resumo {
  referenceDate: string;
  gardenCount: number;
  neighborhoodCount: number;
  totalAreaM2: number;
  totalProductionKg: number;
  totalFamilies: number;
  overallYieldKgPerM2: number;
  kgPerFamily: number | null;
  areaPerFamilyM2: number | null;
  greenCoverPct: number; // area-weighted
  bands: Record<FaixaRendimento, number>;
  topYieldNeighborhood: string | null;
  topProductionNeighborhood: string | null;
  greenestNeighborhood: string | null;
  recommendations: string[];
}

export interface Atlas {
  gardens: HortaMapeada[];
  neighborhoods: Bairro[]; // ranked by yield, best first
  rankingByProduction: string[]; // neighborhood names, most kg first
  summary: Resumo;
}

export class ErroHorta extends Error {}

export const round2 = (v: number) => Math.round(v * 100) / 100;

function numero(v: unknown, campo: string, id: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) {
    throw new ErroHorta(`garden ${id}: field "${campo}" must be a finite number`);
  }
  return v;
}

export function validarHorta(raw: unknown, indice = 0): HortaEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    throw new ErroHorta(`garden at index ${indice} must be an object`);
  }
  const p = raw as Record<string, unknown>;
  const id = typeof p.id === "string" && p.id.trim() ? p.id.trim() : `G${indice + 1}`;
  const name = typeof p.name === "string" && p.name.trim() ? p.name.trim() : id;
  const neighborhood =
    typeof p.neighborhood === "string" && p.neighborhood.trim() ? p.neighborhood.trim() : "";
  if (!neighborhood) throw new ErroHorta(`garden ${id}: field "neighborhood" must be a non-empty string`);
  const areaM2 = numero(p.areaM2, "areaM2", id);
  const productionKg = numero(p.productionKg, "productionKg", id);
  const families = numero(p.families, "families", id);
  const greenCoverPct = numero(p.greenCoverPct, "greenCoverPct", id);
  const x = p.x === undefined ? 50 : numero(p.x, "x", id);
  const y = p.y === undefined ? 50 : numero(p.y, "y", id);
  if (areaM2 <= 0) throw new ErroHorta(`garden ${id}: areaM2 must be > 0`);
  if (productionKg < 0) throw new ErroHorta(`garden ${id}: productionKg must be >= 0`);
  if (!Number.isInteger(families) || families < 0)
    throw new ErroHorta(`garden ${id}: families must be an integer >= 0`);
  if (greenCoverPct < 0 || greenCoverPct > 100)
    throw new ErroHorta(`garden ${id}: greenCoverPct must be 0..100`);
  if (x < 0 || x > 100) throw new ErroHorta(`garden ${id}: x must be 0..100`);
  if (y < 0 || y > 100) throw new ErroHorta(`garden ${id}: y must be 0..100`);
  const mainCrop = typeof p.mainCrop === "string" && p.mainCrop.trim() ? p.mainCrop.trim() : undefined;
  return { id, name, neighborhood, areaM2, productionKg, families, greenCoverPct, x, y, mainCrop };
}

/** Yield band from kg/m²: high >= 4, medium >= 3, low below that. */
export function faixaRendimento(yieldKgPerM2: number): FaixaRendimento {
  if (yieldKgPerM2 >= 4) return "high";
  if (yieldKgPerM2 >= 3) return "medium";
  return "low";
}

export function mapearHorta(h: HortaEntrada): HortaMapeada {
  const yieldKgPerM2 = round2(h.productionKg / h.areaM2);
  return {
    ...h,
    yieldKgPerM2,
    kgPerFamily: h.families > 0 ? round2(h.productionKg / h.families) : null,
    areaPerFamilyM2: h.families > 0 ? round2(h.areaM2 / h.families) : null,
    band: faixaRendimento(yieldKgPerM2),
  };
}

export function mapear(entradas: unknown, referenceDate = "2026-12-17"): Atlas {
  const lista = Array.isArray(entradas)
    ? entradas
    : (entradas as { gardens?: unknown })?.gardens;
  if (!Array.isArray(lista) || lista.length === 0)
    throw new ErroHorta('expected a non-empty array of gardens or {"gardens":[...]}');
  if (lista.length > 1000) throw new ErroHorta("at most 1000 gardens per atlas");
  const entradasValidadas = lista.map((r, i) => validarHorta(r, i));
  const ids = new Set<string>();
  for (const h of entradasValidadas) {
    if (ids.has(h.id)) throw new ErroHorta(`duplicate garden id: ${h.id}`);
    ids.add(h.id);
  }
  const gardens = entradasValidadas.map(mapearHorta);

  const totalAreaM2 = round2(gardens.reduce((s, g) => s + g.areaM2, 0));
  const totalProductionKg = round2(gardens.reduce((s, g) => s + g.productionKg, 0));
  const totalFamilies = gardens.reduce((s, g) => s + g.families, 0);
  const overallYieldKgPerM2 = round2(totalProductionKg / totalAreaM2);
  const greenCoverPct = round2(
    gardens.reduce((s, g) => s + g.greenCoverPct * g.areaM2, 0) / totalAreaM2);

  // Aggregate by neighborhood.
  const porBairro = new Map<string, HortaMapeada[]>();
  for (const g of gardens) {
    const arr = porBairro.get(g.neighborhood) ?? [];
    arr.push(g);
    porBairro.set(g.neighborhood, arr);
  }
  const bairrosSemRank: Omit<Bairro, "rankByYield" | "rankByProduction">[] =
    [...porBairro.entries()].map(([neighborhood, gs]) => {
      const area = round2(gs.reduce((s, g) => s + g.areaM2, 0));
      const prod = round2(gs.reduce((s, g) => s + g.productionKg, 0));
      const fams = gs.reduce((s, g) => s + g.families, 0);
      return {
        neighborhood,
        gardenCount: gs.length,
        gardenIds: gs.map((g) => g.id),
        totalAreaM2: area,
        totalProductionKg: prod,
        totalFamilies: fams,
        yieldKgPerM2: round2(prod / area),
        kgPerFamily: fams > 0 ? round2(prod / fams) : null,
        areaPerFamilyM2: fams > 0 ? round2(area / fams) : null,
        greenCoverPct: round2(gs.reduce((s, g) => s + g.greenCoverPct * g.areaM2, 0) / area),
        productionSharePct: totalProductionKg > 0 ? round2((prod / totalProductionKg) * 100) : 0,
        areaSharePct: round2((area / totalAreaM2) * 100),
      };
    });

  const porRendimento = [...bairrosSemRank].sort(
    (a, b) => b.yieldKgPerM2 - a.yieldKgPerM2 || b.totalProductionKg - a.totalProductionKg
      || a.neighborhood.localeCompare(b.neighborhood));
  const porProducao = [...bairrosSemRank].sort(
    (a, b) => b.totalProductionKg - a.totalProductionKg || b.yieldKgPerM2 - a.yieldKgPerM2
      || a.neighborhood.localeCompare(b.neighborhood));
  const rankYield = new Map(porRendimento.map((b, i) => [b.neighborhood, i + 1]));
  const rankProd = new Map(porProducao.map((b, i) => [b.neighborhood, i + 1]));
  const neighborhoods: Bairro[] = porRendimento.map((b) => ({
    ...b,
    rankByYield: rankYield.get(b.neighborhood) ?? 0,
    rankByProduction: rankProd.get(b.neighborhood) ?? 0,
  }));

  const bands: Record<FaixaRendimento, number> = { high: 0, medium: 0, low: 0 };
  for (const g of gardens) bands[g.band]++;

  const greenest = [...neighborhoods].sort(
    (a, b) => b.greenCoverPct - a.greenCoverPct || a.neighborhood.localeCompare(b.neighborhood))[0];

  const recommendations: string[] = [];
  if (neighborhoods.some((b) => b.greenCoverPct < 35)) recommendations.push("expand-green-cover");
  if (neighborhoods.some((b) => b.yieldKgPerM2 < overallYieldKgPerM2 * 0.8))
    recommendations.push("support-low-yield-neighborhoods");
  if (neighborhoods.length > 1 && neighborhoods[0].yieldKgPerM2 >= overallYieldKgPerM2 * 1.1)
    recommendations.push("replicate-top-yield-practices");
  const areaPerFamilyM2 = totalFamilies > 0 ? round2(totalAreaM2 / totalFamilies) : null;
  if (areaPerFamilyM2 !== null && areaPerFamilyM2 < 10) recommendations.push("more-space-per-family");
  if (recommendations.length === 0) recommendations.push("keep-mapping");

  return {
    gardens,
    neighborhoods,
    rankingByProduction: porProducao.map((b) => b.neighborhood),
    summary: {
      referenceDate,
      gardenCount: gardens.length,
      neighborhoodCount: neighborhoods.length,
      totalAreaM2,
      totalProductionKg,
      totalFamilies,
      overallYieldKgPerM2,
      kgPerFamily: totalFamilies > 0 ? round2(totalProductionKg / totalFamilies) : null,
      areaPerFamilyM2,
      greenCoverPct,
      bands,
      topYieldNeighborhood: neighborhoods[0]?.neighborhood ?? null,
      topProductionNeighborhood: porProducao[0]?.neighborhood ?? null,
      greenestNeighborhood: greenest?.neighborhood ?? null,
      recommendations,
    },
  };
}
