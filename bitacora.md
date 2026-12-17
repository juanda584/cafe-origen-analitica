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
| `precio` | `number` | Precio por unidad de la venta. |

## Dos casos especiales identificados

1. **Ciudad con distinta capitalización.** En la venta con ID 5 aparece
   `medellín`; en las ventas con ID 1, 4 y 11 aparece `Medellín`.
   Para sumar la ciudad, quitaré los espacios de los extremos y compararé
   ambos nombres en minúsculas.
2. **Cantidad igual a cero.** La venta con ID 8 tiene `cantidad: 0`.
   `unidadesVendidas` suma cero por ese registro. `ticketPromedio` excluye
   registros con cantidad cero porque no son ventas válidas.

## Plan en pseudocódigo

| Función | Recorrido, condición y acumulador | Valor inicial y retorno |
| --- | --- | --- |
| `valorVenta(venta)` | No recorre. Multiplica cantidad por precio. | Devuelve `cantidad * precio`. |
| `totalVendido(ventas)` | Recorre cada venta y suma `valorVenta(venta)`. | `total = 0`; devuelve el total. |
| `unidadesVendidas(ventas)` | Recorre cada venta y suma su cantidad. | `unidades = 0`; devuelve las unidades. |
| `ventaMayor(ventas)` | Recorre cada venta; si todavía no hay máximo o su valor es mayor, guarda el registro completo. | `mayor = null`; devuelve el registro o `null` si no hay ventas. |
| `ticketPromedio(ventas)` | Recorre y, solo si `cantidad > 0`, suma el valor y aumenta el contador de ventas válidas. | Total y contador inician en `0`; devuelve `total / ventasValidas`, o `0` si el contador es cero. |
| `ventasPorCiudad(ventas, ciudad)` | Normaliza la ciudad buscada y cada ciudad con `trim().toLowerCase()`. Si coinciden, suma el valor de la venta. | `total = 0`; devuelve el total de la ciudad, o `0` si no hay coincidencias. |

## Tabla de traza manual: `totalVendido`

Se sigue el acumulador al procesar las primeras tres ventas del arreglo.

| Venta | Cálculo | Total acumulado |
| --- | --- | ---: |
| Inicio | — | 0 |
| ID 1 | `2 * 42000 = 84000` | 84000 |
| ID 2 | `1 * 26000 = 26000` | 110000 |
| ID 3 | `1 * 95000 = 95000` | 205000 |

En la siguiente traza de `ticketPromedio`, las tres cantidades son mayores
que cero, así que cada venta se cuenta como válida.

| Venta | Valor sumado | Total acumulado | Ventas válidas |
| --- | ---: | ---: | ---: |
| Inicio | — | 0 | 0 |
| ID 1 | 84000 | 84000 | 1 |
| ID 2 | 26000 | 110000 | 2 |
| ID 3 | 95000 | 205000 | 3 |

Al terminar, el promedio es `205000 / 3 = 68333.33333333333`.

## Resultados con los datos completos

- `totalVendido(ventas)`: `985000`.
- `unidadesVendidas(ventas)`: `21`.
- `ventaMayor(ventas)`: registro con ID `10` (valor `168000`).
- `ticketPromedio(ventas)`: `89545.45454545454` (985000 dividido entre 11 ventas válidas).
- `ventasPorCiudad(ventas, "Medellín")`: `356000`, incluyendo la fila escrita como `medellín`.

## Comportamiento con tres entradas

Se consideran arreglo completo, arreglo de un elemento y arreglo vacío.
Para `ventaMayor`, el arreglo vacío devuelve `null`; para las funciones que
suman, devuelve `0`. `valorVenta` recibe una venta, no un arreglo: con una
venta devuelve su cantidad por precio. Para probarla con arreglo vacío no
existe una venta que evaluar, por lo que ese caso se considera no aplicable.

| Función | Completo | Un elemento | Vacío |
| --- | --- | --- | --- |
| `valorVenta` | Se evalúa cada registro, por ejemplo ID 1: `84000`. | `{ cantidad: 2, precio: 10 }` devuelve `20`. | No aplicable: no existe argumento `venta`. |
| `totalVendido` | `985000` | `{ cantidad: 2, precio: 10 }` devuelve `20`. | `0` |
| `unidadesVendidas` | `21` | `{ cantidad: 2, precio: 10 }` devuelve `2`. | `0` |
| `ventaMayor` | Registro ID 10 | Devuelve ese único registro | `null` |
| `ticketPromedio` | `89545.45454545454` | Devuelve `20` | `0` |
| `ventasPorCiudad` | Medellín: `356000` | Venta de Medellín con valor `20`: `20`; otra ciudad: `0` | `0` |

## Métodos de arreglo, agrupaciones y ranking

### Comparación entre ciclos y métodos

| Par comparado | Qué hace la versión con métodos | Resultado de la verificación |
| --- | --- | --- |
| `totalVendido` / `totalVendidoM` | `map` transforma cada venta en su valor; `reduce` suma desde cero. | `OK` con el arreglo completo. |
| `unidadesVendidas` / `unidadesVendidasM` | `map` extrae las cantidades; `reduce` las suma desde cero. | `OK` con el arreglo completo. |
| `ventasPorCiudad` / `ventasPorCiudadM` | `filter` selecciona la ciudad normalizada; `map` calcula valores; `reduce` los suma desde cero. | `OK` para Medellín, incluyendo `medellín`. |

### Las cinco preguntas sobre colecciones

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
| --- | --- | --- | --- | --- | --- |
| `totalVendidoM` | Todas las ventas con `map`. | Nada. | Cada venta se convierte en cantidad por precio. | `reduce` suma los valores, iniciando en cero. | No agrupa; produce un total. |
| `unidadesVendidasM` | Todas las ventas con `map`. | Nada. | Cada venta se convierte en su cantidad. | `reduce` suma unidades desde cero. | No agrupa; produce un total. |
| `ventasPorCiudadM` | Las ventas con `filter`, luego las seleccionadas con `map`. | Ciudad igual tras `trim()` y `toLowerCase()`. | Cada venta coincidente se convierte en su valor. | `reduce` suma desde cero. | No agrupa; calcula una ciudad solicitada. |
| `totalPorCiudad` | Todas las ventas con `reduce`. | No descarta ventas. | Normaliza la ciudad para usarla como clave. | Suma el valor de cada venta. | Diccionario por ciudad normalizada; devuelve el nombre visible y total, sin duplicar Medellín por capitalización. |
| `unidadesPorProducto` | Todas las ventas con `reduce`. | No descarta ventas. | Usa el nombre del producto como clave. | Suma las cantidades por clave. | Diccionario cuyas claves son productos y cuyos valores son unidades. |
| `topProductosPorValor` | Todas las ventas con `reduce`; luego recorre las entradas del diccionario. | `slice(0, k)` conserva solo los primeros `k` tras ordenar. | Suma dinero por producto y convierte las entradas en objetos. | Acumula el valor total generado por producto. | Agrupa por producto; ordena de mayor a menor y devuelve una copia limitada con `slice`, sin alterar `ventas`. |

### Resultados de agrupación y ranking

- `totalPorCiudad(ventas)`: Medellín `356000`, Bogotá `276000`, Cali `185000` y Pereira `168000`.
- `unidadesPorProducto(ventas)`: Huila `7`, Nariño `6`, Prensa francesa `2`, Sierra `5` y Molino manual `1` unidades.
- `topProductosPorValor(ventas, 3)`: Huila `294000`, Sierra `225000` y Prensa francesa `190000`, en ese orden.
- `verificar.js` muestra `OK` para los tres pares ciclo/método y confirma que el arreglo de ventas conserva su orden.

## Depuración para la versión v0.1

### Caso 1: ciudad duplicada por capitalización

- **Síntoma:** Bogotá aparece en dos grupos aunque ambas filas representan la misma ciudad.
- **Entrada que lo produce:** ventas de prueba con `ciudad: "Bogotá"` y `ciudad: "BOGOTÁ"`.
- **Hipótesis:** el agrupamiento usa el texto original como clave, por lo que las diferencias entre mayúsculas y minúsculas generan claves distintas.
- **Prueba realizada:** se llamó `totalPorCiudad` con ambas filas y se comprobó que devuelve una sola propiedad de ciudad con el total combinado.
- **Causa:** agrupar por la etiqueta visible sin normalizar primero la clave.
- **Corrección:** `totalPorCiudad` agrupa usando `trim().toLowerCase()` como clave interna y presenta un solo nombre visible. Con los datos actuales devuelve cuatro ciudades.

### Caso 2: ticket promedio `NaN` en una fecha sin ventas

- **Síntoma:** el ticket promedio aparece como `NaN` cuando se filtran las ventas de un día vacío.
- **Entrada que lo produce:** `ventasDelDia(ventas, "2026-09-07")`, que devuelve `[]`.
- **Hipótesis:** se divide el total entre la cantidad de ventas sin comprobar que el divisor sea mayor que cero.
- **Prueba realizada:** se pasó el arreglo vacío a `ticketPromedio` y se verificó que devuelve `0`; el reporte muestra cero registros, cero unidades, `$0` de venta y `$0` de ticket.
- **Causa:** dividir `0 / 0` produce `NaN` en JavaScript.
- **Corrección:** `ticketPromedio` devuelve `0` si no hay ventas válidas. `ventasDelDia` devuelve un arreglo vacío válido y el reporte muestra ese caso sin error.

Se ejecutó `node src/reporte.js` y se revisó que las cuatro secciones del informe
muestren valores definidos, sin `NaN` ni `undefined`, y que el resumen diario
incluya una fecha con ventas y otra sin ventas.
