import { test } from "node:test";
import assert from "node:assert/strict";
import { mapear, mapearHorta, faixaRendimento, ErroHorta } from "../src/hortas.ts";
import { executarDemo, relatorioDemo, HORTAS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const base = {
  id: "X", name: "X", neighborhood: "Riverside", areaM2: 1000,
  productionKg: 4000, families: 50, greenCoverPct: 60, x: 20, y: 30,
};

test("per-garden yield, kg/family and band", () => {
  const g = mapearHorta(base);
  assert.equal(g.yieldKgPerM2, 4);
  assert.equal(g.kgPerFamily, 80);
  assert.equal(g.areaPerFamilyM2, 20);
  assert.equal(g.band, "high");
  assert.equal(faixaRendimento(3), "medium");
  assert.equal(faixaRendimento(2.99), "low");
  assert.equal(mapearHorta({ ...base, families: 0 }).kgPerFamily, null);
});

test("demo: 12 gardens, 5 neighborhoods, summary consistent", () => {
  const a = executarDemo();
  const s = a.summary;
  assert.equal(s.gardenCount, 12);
  assert.equal(s.neighborhoodCount, 5);
  assert.equal(s.referenceDate, "2026-12-17");
  assert.equal(s.totalAreaM2, 12900);
  assert.equal(s.totalProductionKg, 47860);
  assert.equal(s.totalFamilies, 753);
  assert.equal(s.overallYieldKgPerM2, 3.71);
  assert.equal(s.kgPerFamily, 63.56);
  assert.equal(s.greenCoverPct, 58.02);
  assert.deepEqual(s.bands, { high: 6, medium: 4, low: 2 });
  assert.equal(s.topYieldNeighborhood, "Riverside");
  assert.equal(s.topProductionNeighborhood, "Riverside");
  assert.equal(s.greenestNeighborhood, "Garden Suburb");
});

test("neighborhood aggregates and rankings", () => {
  const a = executarDemo();
  assert.deepEqual(
    a.neighborhoods.map((b) => b.neighborhood),
    ["Riverside", "Garden Suburb", "Station District", "Old Market", "Hilltop"]);
  assert.deepEqual(a.neighborhoods.map((b) => b.rankByYield), [1, 2, 3, 4, 5]);
  const riverside = a.neighborhoods[0];
  assert.equal(riverside.gardenCount, 3);
  assert.deepEqual(riverside.gardenIds, ["R1", "R2", "R3"]);
  assert.equal(riverside.totalAreaM2, 3500);
  assert.equal(riverside.totalProductionKg, 14850);
  assert.equal(riverside.yieldKgPerM2, 4.24);
  assert.equal(riverside.greenCoverPct, 63.74); // area-weighted
  assert.equal(riverside.productionSharePct, 31.03);
  const station = a.neighborhoods.find((b) => b.neighborhood === "Station District")!;
  assert.equal(station.greenCoverPct, 31.9);
  assert.equal(station.rankByProduction, 3);
  assert.deepEqual(a.rankingByProduction,
    ["Riverside", "Garden Suburb", "Station District", "Hilltop", "Old Market"]);
  const shareSum = a.neighborhoods.reduce((sum, b) => sum + b.productionSharePct, 0);
  assert.ok(Math.abs(shareSum - 100) < 0.1);
});

test("recommendations fire on the demo city", () => {
  const rec = executarDemo().summary.recommendations;
  assert.ok(rec.includes("expand-green-cover")); // Station District 31.9%
  assert.ok(rec.includes("support-low-yield-neighborhoods")); // Hilltop 2.88
  assert.ok(rec.includes("replicate-top-yield-practices")); // Riverside 4.24
  const calm = mapear([{ ...base }, { ...base, id: "Y", neighborhood: "Hilltop" }]);
  assert.deepEqual(calm.summary.recommendations, ["keep-mapping"]);
});

test("validation rejects bad input with clear errors", () => {
  assert.throws(() => mapear([]), ErroHorta);
  assert.throws(() => mapear([{ ...base, areaM2: 0 }]), /areaM2/);
  assert.throws(() => mapear([{ ...base, productionKg: -1 }]), /productionKg/);
  assert.throws(() => mapear([{ ...base, families: 2.5 }]), /families/);
  assert.throws(() => mapear([{ ...base, greenCoverPct: 140 }]), /greenCoverPct/);
  assert.throws(() => mapear([{ ...base, x: 101 }]), /x must/);
  assert.throws(() => mapear([{ ...base, y: -1 }]), /y must/);
  assert.throws(() => mapear([{ ...base, neighborhood: " " }]), /neighborhood/);
  assert.throws(() => mapear([base, base]), /duplicate/);
  assert.throws(() => mapear([{ id: "Y" }]), ErroHorta);
  assert.throws(() => mapear("nope"), ErroHorta);
});

test("accepts {gardens:[...]} wrapper, defaults x/y, is deterministic", () => {
  const a = mapear({ gardens: HORTAS_DEMO });
  const b = mapear({ gardens: HORTAS_DEMO });
  assert.deepEqual(a, b);
  const noPos = mapear([{ ...base, x: undefined, y: undefined }]);
  assert.equal(noPos.gardens[0].x, 50);
  assert.equal(noPos.gardens[0].y, 50);
});

test("CLI report in en/pt/es", () => {
  assert.ok(relatorioDemo(executarDemo(), "en").includes("Urban Agriculture Atlas"));
  assert.ok(relatorioDemo(executarDemo(), "pt").includes("Atlas de Agricultura Urbana"));
  assert.ok(relatorioDemo(executarDemo(), "pt").includes("bairros"));
  assert.ok(relatorioDemo(executarDemo(), "es").includes("barrios"));
  for (const lang of ["en", "pt", "es"] as const) {
    assert.ok(relatorioDemo(executarDemo(), lang).includes("Riverside"));
  }
});

test("grafico is deterministic SVG with neighborhood names", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  for (const b of executarDemo().neighborhoods) assert.ok(svg.includes(b.neighborhood));
  assert.ok(svg.includes("#ffb340"));
});
