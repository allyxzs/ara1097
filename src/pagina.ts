// pagina.ts — trilingual atlas page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero: a schematic city map — garden dots sized by area, colored by
// yield band, placed by their relative x/y — beside the neighborhood
// yield ranking. It is a schematic, not a geographic map.

export const DICIONARIOS = {
  en: {
    title: "Urban Agriculture Atlas",
    subtitle: "A schematic atlas of city gardens: area, production, families and green cover, aggregated by neighborhood.",
    pill: "Schematic map · local only",
    mapTitle: "Garden map by neighborhood",
    mapHint: "Dot size = garden area · color = yield band · position is relative (x/y you provide), not geographic.",
    ranking: "Neighborhood ranking by yield",
    neighborhoods: "Neighborhoods",
    gardens: "Gardens",
    summary: "City summary",
    totalArea: "Total garden area",
    totalProduction: "Total production",
    totalFamilies: "Families served",
    overallYield: "Overall yield",
    gardenCount: "Gardens mapped",
    yieldLabel: "Yield",
    production: "Production",
    area: "Area",
    families: "Families",
    greenCover: "Green cover",
    share: "of production",
    kgPerFamily: "kg per family",
    topYield: "Top yield",
    topProduction: "Top production",
    greenest: "Greenest neighborhood",
    recommendations: "Recommended next steps",
    loadDemo: "Reload demo gardens",
    addTitle: "Map your own garden",
    addHint: "Type a garden you know; nothing leaves this machine.",
    fName: "Name", fNeighborhood: "Neighborhood", fArea: "Area (m²)",
    fProduction: "Production (kg)", fFamilies: "Families",
    fGreen: "Green cover (%)", fX: "Map x (0–100)", fY: "Map y (0–100)",
    addBtn: "Map garden",
    result: "Result",
    error: "Could not map. Check the values and try again.",
    loading: "Loading demo gardens…",
    band_high: "High yield", band_medium: "Medium yield", band_low: "Low yield",
    rec_expand: "Expand green cover in neighborhoods below 35%.",
    rec_support: "Support neighborhoods yielding well below the city average.",
    rec_replicate: "Replicate the practices of the top-yield neighborhood.",
    rec_space: "Look for more growing space per family.",
    rec_routine: "Keep mapping new gardens as they appear.",
    limits: "Honest limits: this is a schematic local map over data you provide. It does not replace an official registry or municipal/agricultural agency records, and the demo gardens are fictional.",
    footer: "ARA 1097 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Atlas de Agricultura Urbana",
    subtitle: "Um atlas esquemático das hortas da cidade: área, produção, famílias e cobertura verde, agregados por bairro.",
    pill: "Mapa esquemático · só local",
    mapTitle: "Mapa de hortas por bairro",
    mapHint: "Tamanho do ponto = área da horta · cor = faixa de rendimento · posição relativa (x/y que você fornece), não geográfica.",
    ranking: "Ranking de bairros por rendimento",
    neighborhoods: "Bairros",
    gardens: "Hortas",
    summary: "Resumo da cidade",
    totalArea: "Área total de hortas",
    totalProduction: "Produção total",
    totalFamilies: "Famílias atendidas",
    overallYield: "Rendimento geral",
    gardenCount: "Hortas mapeadas",
    yieldLabel: "Rendimento",
    production: "Produção",
    area: "Área",
    families: "Famílias",
    greenCover: "Cobertura verde",
    share: "da produção",
    kgPerFamily: "kg por família",
    topYield: "Maior rendimento",
    topProduction: "Maior produção",
    greenest: "Bairro mais verde",
    recommendations: "Próximos passos recomendados",
    loadDemo: "Recarregar hortas da demo",
    addTitle: "Mapeie sua própria horta",
    addHint: "Digite uma horta que você conhece; nada sai desta máquina.",
    fName: "Nome", fNeighborhood: "Bairro", fArea: "Área (m²)",
    fProduction: "Produção (kg)", fFamilies: "Famílias",
    fGreen: "Cobertura verde (%)", fX: "x no mapa (0–100)", fY: "y no mapa (0–100)",
    addBtn: "Mapear horta",
    result: "Resultado",
    error: "Não foi possível mapear. Confira os valores e tente de novo.",
    loading: "Carregando hortas da demo…",
    band_high: "Rendimento alto", band_medium: "Rendimento médio", band_low: "Rendimento baixo",
    rec_expand: "Amplie a cobertura verde nos bairros abaixo de 35%.",
    rec_support: "Apoie os bairros com rendimento bem abaixo da média da cidade.",
    rec_replicate: "Replique as práticas do bairro de maior rendimento.",
    rec_space: "Busque mais espaço de cultivo por família.",
    rec_routine: "Continue mapeando novas hortas conforme surgirem.",
    limits: "Limites honestos: este é um mapa esquemático local sobre dados que você fornece. Não substitui cadastro oficial nem registros de órgãos municipais/agrícolas, e as hortas da demo são fictícias.",
    footer: "ARA 1097 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Atlas de Agricultura Urbana",
    subtitle: "Un atlas esquemático de las huertas de la ciudad: área, producción, familias y cobertura verde, agregados por barrio.",
    pill: "Mapa esquemático · solo local",
    mapTitle: "Mapa de huertas por barrio",
    mapHint: "Tamaño del punto = área de la huerta · color = nivel de rendimiento · posición relativa (x/y que tú proporcionas), no geográfica.",
    ranking: "Ranking de barrios por rendimiento",
    neighborhoods: "Barrios",
    gardens: "Huertas",
    summary: "Resumen de la ciudad",
    totalArea: "Área total de huertas",
    totalProduction: "Producción total",
    totalFamilies: "Familias atendidas",
    overallYield: "Rendimiento general",
    gardenCount: "Huertas mapeadas",
    yieldLabel: "Rendimiento",
    production: "Producción",
    area: "Área",
    families: "Familias",
    greenCover: "Cobertura verde",
    share: "de la producción",
    kgPerFamily: "kg por familia",
    topYield: "Mayor rendimiento",
    topProduction: "Mayor producción",
    greenest: "Barrio más verde",
    recommendations: "Próximos pasos recomendados",
    loadDemo: "Recargar huertas de la demo",
    addTitle: "Mapea tu propia huerta",
    addHint: "Escribe una huerta que conoces; nada sale de esta máquina.",
    fName: "Nombre", fNeighborhood: "Barrio", fArea: "Área (m²)",
    fProduction: "Producción (kg)", fFamilies: "Familias",
    fGreen: "Cobertura verde (%)", fX: "x en el mapa (0–100)", fY: "y en el mapa (0–100)",
    addBtn: "Mapear huerta",
    result: "Resultado",
    error: "No se pudo mapear. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando huertas de la demo…",
    band_high: "Rendimiento alto", band_medium: "Rendimiento medio", band_low: "Rendimiento bajo",
    rec_expand: "Amplía la cobertura verde en los barrios por debajo del 35%.",
    rec_support: "Apoya a los barrios con rendimiento muy por debajo del promedio de la ciudad.",
    rec_replicate: "Replica las prácticas del barrio de mayor rendimiento.",
    rec_space: "Busca más espacio de cultivo por familia.",
    rec_routine: "Sigue mapeando nuevas huertas a medida que aparezcan.",
    limits: "Límites honestos: este es un mapa esquemático local sobre datos que tú proporcionas. No reemplaza un registro oficial ni los registros de organismos municipales/agrícolas, y las huertas de la demo son ficticias.",
    footer: "ARA 1097 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type IdiomaPagina = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1097 · Urban Agriculture Atlas</title>
<style>
:root{--bg:#140d04;--panel:rgba(43,30,12,.72);--panel2:rgba(58,40,16,.6);--line:#5a431c;--amber:#ffb340;--amber2:#d97706;--text:#fff3d6;--muted:#c9a86a;--green:#4ade80;--red:#f87171}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,#4a3208 0,transparent 60%),radial-gradient(700px 420px at -10% 30%,#2e1f06 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.mark{flex:0 0 66px;height:66px;border:2px solid var(--amber);border-radius:18px;position:relative;background:linear-gradient(160deg,rgba(255,179,64,.28),rgba(255,179,64,.04));box-shadow:0 0 26px rgba(255,179,64,.35)}
.mark:before{content:"";position:absolute;inset:10px;background:linear-gradient(var(--line) 2px,transparent 2px),linear-gradient(90deg,var(--line) 2px,transparent 2px);background-size:15px 15px;border-radius:8px;opacity:.8}
.mark:after{content:"";position:absolute;left:38px;top:14px;width:13px;height:13px;border-radius:50%;background:var(--green);box-shadow:-20px 16px 0 -2px var(--amber),-8px 32px 0 -3px var(--amber),14px 28px 0 -4px var(--red)}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--amber)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--amber);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--amber);color:#2a1a02}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:34px;font-weight:800;color:var(--amber);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.hero{display:grid;grid-template-columns:minmax(min(100%,420px),1.6fr) minmax(min(100%,280px),1fr);gap:16px;align-items:stretch}
.map{position:relative;min-height:430px;border:1px solid var(--line);border-radius:24px;overflow:hidden;background:linear-gradient(rgba(90,67,28,.35) 1px,transparent 1px),linear-gradient(90deg,rgba(90,67,28,.35) 1px,transparent 1px),radial-gradient(600px 340px at 20% 85%,rgba(74,222,128,.14),transparent 60%),linear-gradient(160deg,#241806,#171006);background-size:44px 44px,44px 44px,auto,auto}
.map .river{position:absolute;left:-10%;bottom:8%;width:70%;height:52px;border-radius:999px;background:linear-gradient(90deg,rgba(56,189,248,.0),rgba(56,189,248,.28),rgba(56,189,248,.05));transform:rotate(-9deg)}
.dot{position:absolute;transform:translate(-50%,50%);border-radius:50%;border:2px solid #171006;display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:800;color:#241806;box-shadow:0 0 16px rgba(255,179,64,.45);cursor:default}
.dot.high{background:var(--green)}.dot.medium{background:var(--amber)}.dot.low{background:var(--red);color:#2a0505}
.legend{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:10px;color:var(--muted);font-size:13px}
.legend i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px}
.rank{background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:18px;backdrop-filter:blur(8px)}
.rank h2{margin-top:0}
.rrow{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;padding:11px 0;border-bottom:1px solid rgba(90,67,28,.55)}
.rrow:last-child{border-bottom:0}
.rrow .pos{color:var(--amber);font-weight:850;font-size:20px;min-width:34px}
.rrow .nm{font-weight:750;flex:1;min-width:110px;overflow-wrap:anywhere}
.rrow .yv{font-size:22px;font-weight:850;color:var(--amber)}
.rrow .meta{width:100%;color:var(--muted);font-size:12.5px;padding-left:46px}
.meter{height:8px;border-radius:99px;background:#2a1d07;margin:6px 0 2px 46px;overflow:hidden}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--amber2),var(--amber))}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,248px),1fr));gap:14px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:20px;padding:16px;position:relative;overflow:hidden}
.card:before{content:"";position:absolute;inset:auto -30px -46px auto;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(255,179,64,.3),transparent 70%)}
.card .name{font-size:18px;font-weight:750;margin:0 0 8px;overflow-wrap:anywhere}
.big{font-size:40px;font-weight:850;line-height:1;color:var(--amber)}.big small{font-size:13px;color:var(--muted)}
.rows{color:var(--muted);font-size:13.5px;line-height:1.65;margin-top:10px}
.rows b{color:var(--text);float:right}
.glist{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:10px}
.grow{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:12px 15px;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline}
.grow .id{color:var(--amber);font-weight:800;font-size:12px;letter-spacing:.1em}
.grow .nm{font-weight:700;overflow-wrap:anywhere}
.grow .meta{width:100%;color:var(--muted);font-size:12.5px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#1d1305;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--amber);color:#2a1a02;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--amber);border:1px solid var(--amber2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="mark" aria-hidden="true"></div>
    <div><h1><span class="n">ARA 1097</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="pill"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="mapTitle"></h2>
<div class="hero">
  <div>
    <div class="map" id="map"><div class="river"></div><p class="muted" style="padding:18px" data-i18n="loading"></p></div>
    <div class="legend" id="legend"></div>
    <p class="muted" data-i18n="mapHint"></p>
    <p><button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button></p>
  </div>
  <aside class="rank"><h2 data-i18n="ranking"></h2><div id="ranking"></div></aside>
</div>

<h2 data-i18n="neighborhoods"></h2>
<div class="grid" id="hoods"></div>

<h2 data-i18n="gardens"></h2>
<div class="glist" id="gardens"></div>

<h2 data-i18n="summary"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="addTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="addHint"></p>
  <form id="form">
    <label><span data-i18n="fName"></span><input id="f-name" value="My garden"></label>
    <label><span data-i18n="fNeighborhood"></span><input id="f-hood" value="Riverside"></label>
    <label><span data-i18n="fArea"></span><input id="f-area" type="number" step="any" value="800"></label>
    <label><span data-i18n="fProduction"></span><input id="f-prod" type="number" step="any" value="3200"></label>
    <label><span data-i18n="fFamilies"></span><input id="f-fam" type="number" step="1" value="40"></label>
    <label><span data-i18n="fGreen"></span><input id="f-green" type="number" step="any" value="55"></label>
    <label><span data-i18n="fX"></span><input id="f-x" type="number" step="any" value="40"></label>
    <label><span data-i18n="fY"></span><input id="f-y" type="number" step="any" value="55"></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="addBtn"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1097-lang") || "en";
if (!I18N[lang]) lang = "en";
var demo = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"expand-green-cover":"rec_expand","support-low-yield-neighborhoods":"rec_support","replicate-top-yield-practices":"rec_replicate","more-space-per-family":"rec_space","keep-mapping":"rec_routine"};
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1097 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  document.getElementById("legend").innerHTML =
    '<span><i style="background:#4ade80"></i>' + t("band_high") + ' (≥4 kg/m²)</span>' +
    '<span><i style="background:#ffb340"></i>' + t("band_medium") + ' (≥3 kg/m²)</span>' +
    '<span><i style="background:#f87171"></i>' + t("band_low") + ' (&lt;3 kg/m²)</span>';
  if (!demo) return;
  var s = demo.summary;
  document.getElementById("stats").innerHTML =
    stat(s.overallYieldKgPerM2 + " kg/m²", t("overallYield")) +
    stat(s.totalProductionKg + " kg", t("totalProduction")) +
    stat(s.totalAreaM2 + " m²", t("totalArea")) +
    stat(s.totalFamilies, t("totalFamilies")) +
    stat(s.gardenCount, t("gardenCount"));
  document.getElementById("map").innerHTML = '<div class="river"></div>' + demo.gardens.map(function(g){
    var d = Math.max(30, Math.min(64, Math.sqrt(g.areaM2) * 1.35));
    return '<div class="dot ' + g.band + '" style="left:' + g.x + '%;bottom:' + g.y + '%;width:' + d + 'px;height:' + d + 'px" title="' +
      esc(g.name) + ' · ' + esc(g.neighborhood) + ' · ' + g.areaM2 + ' m² · ' + g.productionKg + ' kg · ' + g.yieldKgPerM2 + ' kg/m²">' + esc(g.id) + '</div>';
  }).join("");
  var maxY = Math.max.apply(null, demo.neighborhoods.map(function(b){ return b.yieldKgPerM2; }));
  document.getElementById("ranking").innerHTML = demo.neighborhoods.map(function(b){
    return '<div class="rrow"><span class="pos">#' + b.rankByYield + '</span><span class="nm">' + esc(b.neighborhood) + '</span>' +
      '<span class="yv">' + b.yieldKgPerM2 + '</span><span class="muted">kg/m²</span>' +
      '<span class="meta">' + b.totalProductionKg + ' kg (' + b.productionSharePct + '% ' + t("share") + ') · ' + b.gardenCount + ' ' + t("gardens").toLowerCase() + '</span>' +
      '<div class="meter" style="width:calc(100% - 46px)"><i style="width:' + (b.yieldKgPerM2 / maxY * 100) + '%"></i></div></div>';
  }).join("");
  document.getElementById("hoods").innerHTML = demo.neighborhoods.map(function(b){
    return '<article class="card"><div class="name">' + esc(b.neighborhood) + '</div>' +
      '<div class="big">' + b.yieldKgPerM2 + '<small> kg/m² · ' + t("yieldLabel") + '</small></div>' +
      '<div class="rows">' + t("production") + ' <b>' + b.totalProductionKg + ' kg</b><br>' +
      t("area") + ' <b>' + b.totalAreaM2 + ' m²</b><br>' +
      t("families") + ' <b>' + b.totalFamilies + '</b><br>' +
      t("greenCover") + ' <b>' + b.greenCoverPct + '%</b><br>' +
      t("kgPerFamily") + ' <b>' + b.kgPerFamily + '</b></div></article>';
  }).join("");
  document.getElementById("gardens").innerHTML = demo.gardens.map(function(g){
    return '<div class="grow"><span class="id">' + esc(g.id) + '</span><span class="nm">' + esc(g.name) + '</span>' +
      '<span class="meta">' + esc(g.neighborhood) + ' · ' + g.areaM2 + ' m² · ' + g.productionKg + ' kg · ' +
      g.yieldKgPerM2 + ' kg/m² (' + t("band_" + g.band) + ') · ' + g.families + ' ' + t("families").toLowerCase() +
      ' · ' + t("greenCover").toLowerCase() + ' ' + g.greenCoverPct + '%</span></div>';
  }).join("");
  document.getElementById("summary").innerHTML =
    '<div class="rows" style="font-size:15px">' + t("topYield") + ' <b>' + esc(s.topYieldNeighborhood) + '</b><br>' +
    t("topProduction") + ' <b>' + esc(s.topProductionNeighborhood) + '</b><br>' +
    t("greenest") + ' <b>' + esc(s.greenestNeighborhood) + '</b><br>' +
    t("greenCover") + ' <b>' + s.greenCoverPct + '%</b></div>' +
    '<h3>' + t("recommendations") + '</h3><ul class="rec">' +
    s.recommendations.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ demo = d; render(); })
    .catch(function(){ document.getElementById("map").innerHTML = '<p class="muted" style="padding:18px">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1097-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var garden = { id: "X1", name: document.getElementById("f-name").value,
    neighborhood: document.getElementById("f-hood").value, areaM2: num("f-area"),
    productionKg: num("f-prod"), families: Math.round(num("f-fam")),
    greenCoverPct: num("f-green"), x: num("f-x"), y: num("f-y") };
  fetch("/api/map", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ gardens: [garden] }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){
      var g = d.gardens[0]; var b = d.neighborhoods[0];
      document.getElementById("result").textContent =
        t("result") + ": " + g.name + " (" + g.neighborhood + ")\\n" +
        t("yieldLabel") + ": " + g.yieldKgPerM2 + " kg/m² (" + t("band_" + g.band) + ")\\n" +
        t("kgPerFamily") + ": " + g.kgPerFamily + " · " + t("greenCover") + ": " + b.greenCoverPct + "%";
    })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
