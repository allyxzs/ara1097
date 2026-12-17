# ARA 1097 · Atlas de Agricultura Urbana

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1097 Atlas de Agricultura Urbana](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1097" width="96" align="left">

**Um atlas esquemático das hortas da sua cidade — rendimento,
produção, famílias e cobertura verde, agregados por bairro e
calculados localmente a partir de dados que você fornece.**

O ARA 1097 mapeia hortas urbanas: informe hortas com bairro, área
(m²), produção (kg), famílias atendidas, cobertura verde (%) e uma
posição relativa x/y, e ele devolve o rendimento por horta (kg/m²)
com faixas, agregados e rankings por bairro, e um resumo da cidade
com próximos passos recomendados. Tudo roda na sua máquina: sem
conta, sem telemetria, sem rede externa, zero dependências (só a
biblioteca padrão do Node 22+).

<br clear="left">

![Mapa esquemático de hortas ao lado do ranking de rendimento por bairro](assets/print.png)

## O que ele faz

- **Rendimento por horta (kg/m²)** — produção ÷ área, em faixas alto
  (≥ 4), médio (≥ 3) ou baixo (< 3), mais kg por família e área por
  família.
- **Agregados por bairro** — número de hortas, área, produção e
  famílias totais, rendimento, cobertura verde ponderada pela área e
  a participação de cada bairro na produção e na área da cidade.
- **Rankings** — bairros ordenados por rendimento e por produção;
  destaque para maior rendimento, maior produção e bairro mais verde.
- **Resumo da cidade** — totais, rendimento geral, kg por família,
  cobertura verde ponderada pela área, contagem de faixas e códigos
  de recomendação (ampliar cobertura verde, apoiar bairros de baixo
  rendimento, replicar práticas do bairro líder…).
- **Página do atlas trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é um mapa esquemático
  da cidade: pontos de hortas dimensionados pela área e coloridos
  pela faixa de rendimento, ao lado do ranking de bairros; você
  também pode mapear sua própria horta no formulário.

![Rendimento por bairro, gerado pelo próprio agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1097 demo --lang pt
ARA 1097 Atlas de Agricultura Urbana — demo (hortas fictícias) (2026-12-17)
Hortas: 12 · 5 bairros · Área: 12900 m² · Produção: 47860 kg · 753 famílias
Rendimento geral: 3.71 kg/m² · 63.56 kg/família · Cobertura verde (ponderada pela área): 58.02%
Faixas de rendimento: alto 6 · médio 4 · baixo 2

Bairros por rendimento (kg/m²):
  #1 Riverside           4.24 kg/m²   14850 kg (31.03% da produção)  3500 m²  200 famílias  cobertura verde 63.74%
  #2 Garden Suburb       3.91 kg/m²   13100 kg (27.37% da produção)  3350 m²  208 famílias  cobertura verde 72.25%
  #3 Station District    3.64 kg/m²   10550 kg (22.04% da produção)  2900 m²  167 famílias  cobertura verde 31.9%
  #4 Old Market          3.28 kg/m²    2460 kg (5.14% da produção)  750 m²  63 famílias  cobertura verde 40.8%
  #5 Hilltop             2.88 kg/m²    6900 kg (14.42% da produção)  2400 m²  115 famílias  cobertura verde 66.75%

Maior rendimento: Riverside · Maior produção: Riverside · Mais verde: Garden Suburb
Recomendações: expand-green-cover, support-low-yield-neighborhoods, replicate-top-yield-practices
```

Mapeie suas próprias hortas a partir de um JSON (veja
`exemplo/hortas.json`):

```console
$ ./bin/ara1097 map exemplo/hortas.json --lang pt
$ ./bin/ara1097 map exemplo/hortas.json --json
$ ./bin/ara1097 demo --lang es        # relatório em espanhol (en|pt|es)
```

A entrada é um array de hortas ou `{"gardens":[...]}`. Cada horta
precisa de `neighborhood`, `areaM2`, `productionKg`, `families` e
`greenCoverPct` (0–100); `id`, `name`, `x`/`y` (0–100, posição
relativa no mapa, padrão 50) e `mainCrop` são opcionais.

## Como rodar

Requer Node.js 22.18+ (type stripping nativo de TypeScript). Sem
instalação, sem dependências.

```console
./bin/ara1097 demo          # demo offline com hortas fictícias
./bin/ara1097 serve         # atlas em http://127.0.0.1:10970/
./bin/ara1097 grafico       # imprime o gráfico SVG determinístico
./bin/ara1097 --version
make test                   # node --test tests/*.test.ts
make check                  # testes + diff do gráfico + demo + exemplo
```

## API local

O servidor escuta **só** em `127.0.0.1:10970`.

| Rota | Descrição |
|---|---|
| `GET /` | Página do atlas trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1097","porta":10970}` |
| `GET /api/demo` | Atlas completo das 12 hortas fictícias da demo |
| `POST /api/map` | Corpo: `{"gardens":[...]}` → hortas, bairros, resumo |

Entrada inválida retorna HTTP 400 com uma mensagem `error` clara.

## Testes

```console
make test
```

16 testes cobrem o núcleo de rendimento/agregação/ranking, as regras
de recomendação, a validação de entrada, o determinismo da demo e do
gráfico, o relatório da CLI nos 3 idiomas, o contrato HTTP e a regra
trilíngue (dicionários EN/PT/ES com conjuntos de chaves idênticos,
seletor + preferência salva + inglês padrão no HTML servido, e os
três READMEs linkando entre si).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
CDN, sem telemetria, sem conta e sem requisição externa. Os dados
das suas hortas nunca saem da máquina; a única preferência guardada é
o idioma da interface no `localStorage` do navegador.

## Limites honestos

Este é um **mapa esquemático local** sobre dados que você fornece: as
posições são valores relativos x/y que você digita, não coordenadas
geográficas — sem geocodificação, sem satélite e sem dados oficiais.
Ele **não** substitui cadastro oficial nem registros de órgãos
municipais/agrícolas. As hortas, os bairros e os números da demo são
fictícios, com data de referência fixa (2026-12-17).

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
