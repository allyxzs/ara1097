# ARA 1097 · Atlas de Agricultura Urbana

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1097 Atlas de Agricultura Urbana](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1097" width="96" align="left">

**Un atlas esquemático de las huertas de tu ciudad — rendimiento,
producción, familias y cobertura verde, agregados por barrio y
calculados localmente a partir de datos que tú proporcionas.**

ARA 1097 mapea huertas urbanas: dale huertas con barrio, área (m²),
producción (kg), familias atendidas, cobertura verde (%) y una
posición relativa x/y, y devuelve el rendimiento por huerta (kg/m²)
con niveles, agregados y rankings por barrio, y un resumen de la
ciudad con próximos pasos recomendados. Todo funciona en tu máquina:
sin cuenta, sin telemetría, sin red externa, cero dependencias (solo
la biblioteca estándar de Node 22+).

<br clear="left">

![Mapa esquemático de huertas junto al ranking de rendimiento por barrio](assets/print.png)

## Qué hace

- **Rendimiento por huerta (kg/m²)** — producción ÷ área, en niveles
  alto (≥ 4), medio (≥ 3) o bajo (< 3), más kg por familia y área
  por familia.
- **Agregados por barrio** — número de huertas, área, producción y
  familias totales, rendimiento, cobertura verde ponderada por área
  y la participación de cada barrio en la producción y el área de la
  ciudad.
- **Rankings** — barrios ordenados por rendimiento y por producción;
  destaque para mayor rendimiento, mayor producción y barrio más
  verde.
- **Resumen de la ciudad** — totales, rendimiento general, kg por
  familia, cobertura verde ponderada por área, conteo de niveles y
  códigos de recomendación (ampliar cobertura verde, apoyar barrios
  de bajo rendimiento, replicar prácticas del barrio líder…).
- **Página del atlas trilingüe** — interfaz completa en inglés (por
  defecto), portugués y español, con selector EN/PT/ES visible y
  preferencia guardada en `localStorage`. El héroe es un mapa
  esquemático de la ciudad: puntos de huertas dimensionados por área
  y coloreados por nivel de rendimiento, junto al ranking de
  barrios; también puedes mapear tu propia huerta en el formulario.

![Rendimiento por barrio, generado por el propio agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1097 demo --lang es
ARA 1097 Atlas de Agricultura Urbana — demo (huertas ficticias) (2026-12-17)
Huertas: 12 · 5 barrios · Área: 12900 m² · Producción: 47860 kg · 753 familias
Rendimiento general: 3.71 kg/m² · 63.56 kg/familia · Cobertura verde (ponderada por área): 58.02%
Niveles de rendimiento: alto 6 · medio 4 · bajo 2

Barrios por rendimiento (kg/m²):
  #1 Riverside           4.24 kg/m²   14850 kg (31.03% de la producción)  3500 m²  200 familias  cobertura verde 63.74%
  #2 Garden Suburb       3.91 kg/m²   13100 kg (27.37% de la producción)  3350 m²  208 familias  cobertura verde 72.25%
  #3 Station District    3.64 kg/m²   10550 kg (22.04% de la producción)  2900 m²  167 familias  cobertura verde 31.9%
  #4 Old Market          3.28 kg/m²    2460 kg (5.14% de la producción)  750 m²  63 familias  cobertura verde 40.8%
  #5 Hilltop             2.88 kg/m²    6900 kg (14.42% de la producción)  2400 m²  115 familias  cobertura verde 66.75%

Mayor rendimiento: Riverside · Mayor producción: Riverside · Más verde: Garden Suburb
Recomendaciones: expand-green-cover, support-low-yield-neighborhoods, replicate-top-yield-practices
```

Mapea tus propias huertas desde un JSON (ver `exemplo/hortas.json`):

```console
$ ./bin/ara1097 map exemplo/hortas.json --lang es
$ ./bin/ara1097 map exemplo/hortas.json --json
$ ./bin/ara1097 demo --lang pt        # informe en portugués (en|pt|es)
```

La entrada es un array de huertas o `{"gardens":[...]}`. Cada huerta
necesita `neighborhood`, `areaM2`, `productionKg`, `families` y
`greenCoverPct` (0–100); `id`, `name`, `x`/`y` (0–100, posición
relativa en el mapa, por defecto 50) y `mainCrop` son opcionales.

## Cómo ejecutar

Requiere Node.js 22.18+ (type stripping nativo de TypeScript). Sin
instalación, sin dependencias.

```console
./bin/ara1097 demo          # demo offline con huertas ficticias
./bin/ara1097 serve         # atlas en http://127.0.0.1:10970/
./bin/ara1097 grafico       # imprime el gráfico SVG determinístico
./bin/ara1097 --version
make test                   # node --test tests/*.test.ts
make check                  # pruebas + diff del gráfico + demo + ejemplo
```

## API local

El servidor escucha **solo** en `127.0.0.1:10970`.

| Ruta | Descripción |
|---|---|
| `GET /` | Página del atlas trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1097","porta":10970}` |
| `GET /api/demo` | Atlas completo de las 12 huertas ficticias de la demo |
| `POST /api/map` | Cuerpo: `{"gardens":[...]}` → huertas, barrios, resumen |

La entrada inválida devuelve HTTP 400 con un mensaje `error` claro.

## Pruebas

```console
make test
```

16 pruebas cubren el núcleo de rendimiento/agregación/ranking, las
reglas de recomendación, la validación de entrada, el determinismo
de la demo y del gráfico, el informe de la CLI en los 3 idiomas, el
contrato HTTP y la regla trilingüe (diccionarios EN/PT/ES con
conjuntos de claves idénticos, selector + preferencia guardada +
inglés por defecto en el HTML servido, y los tres READMEs
enlazándose entre sí).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin CDN, sin telemetría, sin cuenta y sin peticiones externas. Los
datos de tus huertas nunca salen de la máquina; la única preferencia
guardada es el idioma de la interfaz en el `localStorage` del
navegador.

## Límites honestos

Este es un **mapa esquemático local** sobre datos que tú
proporcionas: las posiciones son valores relativos x/y que escribes,
no coordenadas geográficas — sin geocodificación, sin satélite y sin
datos oficiales. **No** reemplaza un registro oficial ni los
registros de organismos municipales/agrícolas. Las huertas, los
barrios y los números de la demo son ficticios, con fecha de
referencia fija (2026-12-17).

## Licencia

MIT © 2026 allyxzs — ver [LICENSE](LICENSE).
