# Plan técnico — Corrección del promedio y ticket promedio real

Spec funcional: [spec.md](./spec.md).

## Enfoque

El dato ya existe. `summarizeMonth` tiene `salesTotal` y `salesCount`, y `buildMonthlyTotals` tiene `total` y `count` por mes. El ticket es una división sobre valores ya calculados, así que no hay consultas nuevas ni cambios en repositorios o servicios.

## Dominio (`src/domain`)

- `domain/shared/amount.ts`: `divideAmount(total, count)` con redondeo half-up a centavos, devuelve `"0.00"` si `count` es 0. `averageAmounts` la reutiliza.
- `domain/business/monthSummary.ts`: `averageTicket` = `divideAmount(salesTotal, salesCount)`.
- `domain/business/monthlyTrend.ts`:
  - `MonthlyTotal`: `averageDailyIncome` (antes `averageDaily`) y `averageTicket`.
  - `TREND_METRICS`: `["income", "expenses", "balance", "dailyAverage", "ticket"]`.

## Presentación (`src/presentation`)

- `texts/es.ts` y `texts/en.ts`: `summary.dailyAverageIncome` nuevo; `summary.averageTicket` ahora es el ticket real; métricas `dailyAverage` y `ticket` con sus títulos.
- `features/dashboard/components/MonthSegment.tsx`: dos cards en `grid grid-cols-2` (promedio diario y ticket).
- `features/dashboard/components/trendChartOptions.ts`: color para `dailyAverage`.

## Pruebas

- `features/dashboard/tests/SummaryView.test.tsx`: caso del ticket (4 ventas por 1000 → 250) con el nombre nuevo de la card.

## Validación

- `pnpm typecheck`, `pnpm lint` sin warnings, `pnpm test` (70 tests pasan).
- Búsqueda de `averageDaily` y de la métrica `ticket` vieja sin referencias restantes.

## Notas

- Las specs 012 y 016 describen el concepto anterior. Se dejan como historial.
