// main.ts — CLI of ARA 1097 Urban Agriculture Atlas
// (Atlas de Agricultura Urbana).
//
//   bin/ara1097 demo [--json] [--lang en|pt|es]
//   bin/ara1097 map exemplo/hortas.json [--json] [--lang en|pt|es]
//   bin/ara1097 grafico [file.svg]
//   bin/ara1097 serve [--porta 10970]
//   bin/ara1097 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { mapear, ErroHorta } from "./hortas.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import type { Idioma } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1097 · Urban Agriculture Atlas ${VERSAO}
A schematic atlas of city gardens — local and private.

Maps urban gardens you describe (neighborhood, area m², production kg,
families served, green cover %, relative x/y position) into per-garden
yield (kg/m²), neighborhood aggregates with rankings, and a city
summary. It is a schematic local map only: no geocoding, no official
registry, no municipal data — it reasons over the numbers you give it.

Usage:
  ./bin/ara1097 demo                          offline demo (fictional gardens)
  ./bin/ara1097 demo --json                   the same demo as JSON
  ./bin/ara1097 demo --lang pt                report in Portuguese (en|pt|es)
  ./bin/ara1097 map exemplo/hortas.json       map gardens from a JSON file
  ./bin/ara1097 map file.json --json          full atlas as JSON
  ./bin/ara1097 grafico                       print assets/grafico.svg
  ./bin/ara1097 grafico out.svg               write the chart to out.svg
  ./bin/ara1097 serve                         atlas at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1097 --version                     version
  ./bin/ara1097 help                          this help

Input JSON: an array of gardens, or {"gardens":[...]}. Each garden:
  id, name, neighborhood, areaM2, productionKg, families,
  greenCoverPct (0–100), x and y (0–100, relative map position),
  and optionally mainCrop.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): Idioma {
  const raw = opcao(args, "--lang") ?? "en";
  if (raw !== "en" && raw !== "pt" && raw !== "es")
    throw new ErroHorta("--lang must be en, pt or es");
  return raw;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1097 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(demo, idioma(rest)).trimEnd());
    } else if (cmd === "map" || cmd === "mapear" || cmd === "atlas") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroHorta("usage: ara1097 map <gardens.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroHorta(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const atlas = mapear(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(atlas, null, 2)
        : relatorioDemo(atlas, idioma(rest), file).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroHorta("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
