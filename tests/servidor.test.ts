import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1097", porta: 10970 });
});

test("GET /api/demo returns the fictional atlas", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.summary.gardenCount, 12);
  assert.equal(d.summary.neighborhoodCount, 5);
  assert.equal(d.neighborhoods[0].neighborhood, "Riverside");
});

test("POST /api/map maps user gardens and aggregates by neighborhood", async () => {
  const r = await fetch(`${baseUrl}/api/map`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ gardens: [
      { id: "Z1", name: "Alley Beds", neighborhood: "Old Market", areaM2: 200, productionKg: 900, families: 12, greenCoverPct: 40, x: 50, y: 42 },
      { id: "Z2", name: "Roof Rows", neighborhood: "Old Market", areaM2: 100, productionKg: 300, families: 8, greenCoverPct: 30, x: 52, y: 44 },
    ] }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.gardens[0].yieldKgPerM2, 4.5);
  assert.equal(d.neighborhoods.length, 1);
  assert.equal(d.neighborhoods[0].totalProductionKg, 1200);
  assert.equal(d.neighborhoods[0].yieldKgPerM2, 4);
});

test("POST /api/map rejects invalid JSON and invalid gardens", async () => {
  const bad = await fetch(`${baseUrl}/api/map`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/map`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ gardens: [{ id: "Z", areaM2: -1 }] }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1097"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
