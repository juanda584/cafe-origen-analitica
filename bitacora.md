# Bitácora de Café Origen

## Diccionario de datos

| Propiedad | Tipo en JavaScript | Significado |
| --- | --- | --- |
| `id` | `number` | Número que identifica cada venta. |
| `fecha` | `string` | Fecha de la venta en formato `AAAA-MM-DD`. |
| `cliente` | `string` | Código del cliente que hizo la compra. |
| `producto` | `string` | Nombre del producto de la venta. |
| `ciudad` | `string` | Ciudad registrada en la venta. |
| `cantidad` | `number` | Número de unidades registradas en la venta. |
| `precio` | `number` | Valor de la columna `precio` de la tabla original. |

## Casos borde detectados

1. **Ciudad con distinta capitalización.** En la venta con ID 5 aparece
   `medellín`. En las ventas con ID 1, 4 y 11 aparece `Medellín`.
   Al agrupar por ciudad, usaré `Medellín` para ambas formas, así las
   ventas de la misma ciudad quedarán en el mismo grupo.

2. **Cantidad igual a cero.** La venta con ID 8 tiene `cantidad: 0`.
   La contaré como registro del historial. Si el indicador mide cuántas
   ventas tuvieron unidades vendidas, excluiré esa fila del conteo.

3. **Clientes con varias compras.** El cliente `C01` aparece en las
   ventas con ID 1, 4 y 11. Son tres ventas del mismo cliente.
   Al contar clientes únicos, contaré cada código una sola vez.
   En esta tabla hay 12 registros y 8 clientes únicos.