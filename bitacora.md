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

## MiniReto v0.2: crecimiento de operaciones

### Predicciones antes de medir

El contador suma una operación por cada visita de elemento y por cada
comparación explícita que realiza el algoritmo. En `ventaMayorInstrumentada`
se cuentan por separado la visita, la comprobación de inicialización y la
comparación de valores. `totalPorCiudadInstrumentado` usa una búsqueda lineal
entre los grupos existentes y también cuenta la comparación de cada ciudad.

| Función | Predicción si `n` se multiplica por 10 |
| --- | --- |
| `totalVendidoInstrumentado` | Cerca de 10 veces las operaciones: una visita por venta. |
| `ventaMayorInstrumentada` | Cerca de 10 veces: recorre las ventas y compara cada valor con el máximo. |
| `totalPorCiudadInstrumentado` | Con el catálogo fijo de cuatro ciudades, cerca de 10 veces. Si el número de ciudades distintas también crece con `n`, la búsqueda por grupos puede crecer cuadráticamente, cerca de 100 veces al multiplicar `n` por 10. |
| `primeraVenta` | La misma cantidad: un acceso al primer elemento. |

### Resultados de una ejecución

`src/generador.js` crea ventas con la misma estructura que el Día 1, usando
listas fijas de productos, precios y ciudades. El número de clientes posibles
es `Math.floor(n / 3)`, con mínimo de uno; las cantidades aleatorias van de 1
a 5. Como la selección es aleatoria, el conteo de `totalPorCiudadInstrumentado`
puede variar un poco entre ejecuciones.

| n | Total vendido | Venta mayor | Total por ciudad | Primera venta |
| ---: | ---: | ---: | ---: | ---: |
| 100 | 100 | 299 | 343 | 1 |
| 1.000 | 1.000 | 2.999 | 3.492 | 1 |
| 10.000 | 10.000 | 29.999 | 34.829 | 1 |
| 100.000 | 100.000 | 299.999 | 349.621 | 1 |

Las operaciones de `totalVendidoInstrumentado` y `ventaMayorInstrumentada`
crecieron exactamente 10 veces en cada salto de tamaño. `primeraVenta` se
mantiene en una operación. En la ejecución registrada, el total por ciudad
creció aproximadamente 10 veces, porque el generador limita las
ciudades a cuatro. La función instrumentada es O(n × c), donde `c` es la
cantidad de grupos: con este catálogo fijo es O(n), y en el peor caso general,
si `c` puede crecer hasta `n`, es O(n²). La agrupación de producción
`totalPorCiudad`, que usa un diccionario, evita esa búsqueda lineal por grupo.

### Clasificación Big O

| Función | Clasificación | Justificación |
| --- | --- | --- |
| `totalVendidoInstrumentado` | O(n) | Una visita por cada venta. |
| `ventaMayorInstrumentada` | O(n) | Una pasada; el número de comparaciones por venta es constante. |
| `totalPorCiudadInstrumentado` | O(n × c); peor caso O(n²) | Por venta busca linealmente entre `c` grupos; si los grupos crecen con `n`, hay dos recorridos anidados en el peor caso. |
| `primeraVenta` | O(1) | Accede únicamente al índice cero. |

La función constante se incluye como referencia. Con las listas fijas de este
generador no se observa crecimiento cuadrático en los datos medidos; el caso
cuadrático de `totalPorCiudadInstrumentado` corresponde a una entrada donde
crece también la cantidad de ciudades distintas.
