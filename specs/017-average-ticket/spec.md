# Corrección del promedio y ticket promedio real — SPEC

## Objetivo

En el Resumen hoy aparece «Ticket promedio», pero el valor es en realidad el promedio de ingresos por día con ventas. Se renombra ese concepto y se agrega el verdadero ticket promedio: el monto promedio de cada venta en el mes.

## Decisiones

- El promedio de ingresos por día deja de llamarse «Ticket promedio» y pasa a llamarse **«Promedio diario de ingresos»** (en: «Average daily income»).
- El **ticket promedio** es el total vendido del mes dividido por la cantidad de ventas del mes.
- El ticket se muestra en la vista Mes y también como métrica nueva en Evolución.
- Un mes sin ventas muestra **0** (no hay división posible), igual que los meses vacíos de Evolución.

## Requisitos funcionales

- **RF-1. Renombre:** en la vista Mes, la card que muestra el promedio de ingresos por día se titula «Promedio diario de ingresos». Su valor no cambia.
- **RF-2. Renombre en Evolución:** la métrica que hoy se llama «Ticket» (promedio de ingresos por día) pasa a llamarse «Promedio diario», con su título de gráfico «Promedio diario de ingresos por mes».
- **RF-3. Ticket promedio en Mes:** una card «Ticket promedio» muestra el total de ventas del mes dividido por la cantidad de ventas, redondeado a centavos.
- **RF-4. Ticket promedio en Evolución:** «Ticket promedio» es una métrica nueva que usa la misma serie de 3 / 6 / 12 meses, con meses sin ventas en 0.
- **RF-5. Mes sin ventas:** el ticket vale 0 (en la card y en la serie).
- **RF-6. Textos:** todos los textos nuevos y renombrados existen en `es.ts` y `en.ts`. Los montos usan el locale activo.

## Criterios de aceptación

- **CA-1:** con 4 ventas por un total de 1000, la card Ticket promedio muestra 250.
- **CA-2:** con 3 ventas por un total de 100, el ticket es 33,33 (redondeo a centavos).
- **CA-3:** en un mes sin ventas, el ticket muestra 0 y no hay error.
- **CA-4:** no queda ningún texto «Ticket promedio» usado para el promedio diario de ingresos.
- **CA-5:** cambiar la métrica de Evolución no vuelve a consultar datos.

## Fuera de alcance

Ticket por categoría, por medio de pago o por día; nuevos filtros; cambios en el cálculo de Gastos o Balance; modificar specs históricas (012, 016).
