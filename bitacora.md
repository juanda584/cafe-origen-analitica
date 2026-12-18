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

## MiniReto: clientes recurrentes

### Traza con cinco ventas

Para la traza se usa el arreglo pequeño de clientes `C01, C02, C01, C03, C01`.
El ciclo interno compara cada venta con las siguientes, por eso visita cada
par una sola vez: `5 × 4 / 2 = 10` comparaciones de cliente.

| `i` | Comparaciones del ciclo interno | Coincidencias y `includes` | Recurrentes al terminar |
| ---: | --- | --- | --- |
| 0 | C01/C02, C01/C01, C01/C03, C01/C01 | Coincide con C01 en `j=2` y se agrega; en `j=4`, `includes` compara una vez y evita duplicarlo. | C01 |
| 1 | C02/C01, C02/C03, C02/C01 | Ninguna coincidencia. | C01 |
| 2 | C01/C03, C01/C01 | Coincide en `j=4`; `includes` compara una vez y evita duplicarlo. | C01 |
| 3 | C03/C01 | Ninguna coincidencia. | C01 |

Hay 10 comparaciones entre pares de clientes y 2 comparaciones internas en
`includes`: 12 comparaciones de cadenas en total para esta traza. El resultado
es `["C01"]`. En las 12 ventas del Día 1, la función devuelve
`["C01", "C02", "C03"]`.

### Medición de tiempo

Se generaron entradas nuevas con `generarVentas(n)` para cada tamaño. Los
tiempos varían por la selección aleatoria y el equipo donde se ejecuta Node.js.

| n | Clientes recurrentes hallados | Tiempo medido |
| ---: | ---: | ---: |
| 1.000 | 268 | 22,968 ms |
| 2.000 | 535 | 40,002 ms |
| 4.000 | 1.065 | 124,374 ms |
| 8.000 | 2.164 | 471,374 ms |
| 16.000 | 4.242 | 1.671,984 ms |
| 100.000 | 26.735 | 141.951,513 ms (2 min 21,952 s) |

Al duplicar el tamaño, en los tramos grandes el tiempo creció cerca de cuatro
veces: de 4.000 a 8.000 ventas pasó de unos 124 ms a 471 ms; de 8.000 a
16.000, de unos 471 ms a 1.672 ms. En esas entradas aleatorias el crecimiento
medido se acerca al cuadrático.
La prueba de 100.000 ventas se ejecutó porque la proyección inicial desde
16.000 era menor de dos minutos; el tiempo real fue mayor, así que esa
proyección quedó corta.

La función compara cada par de ventas con ciclos anidados, lo que por sí solo
requiere `n(n-1)/2` comparaciones. Además, `recurrentes.includes(...)` vuelve
a recorrer la lista de clientes hallados cada vez que encuentra una pareja
coincidente. En las muestras aleatorias esto agrega trabajo cercano a O(n²).
Una revisión posterior identificó que el peor caso formal puede ser O(n³):
puede haber O(n²) parejas coincidentes y una lista `recurrentes` de tamaño O(n)
que `includes` revisa para cada pareja. La medición generada no cubre ese caso
adverso, por lo que sus tiempos no deben presentarse como cota del peor caso.

### Estimación para un millón

Usando la medición real de 100.000 como base y suponiendo una distribución
aleatoria similar a la de las pruebas, al multiplicar `n` por 10 el tiempo se
estima en aproximadamente 100 veces más:

- **100.000 ventas:** medido, aproximadamente **2 min 22 s**.
- **1.000.000 de ventas:** estimado, aproximadamente **3 h 56 min** (`141,95 s × 100`).

No se ejecutó la entrada de un millón; la estimación se deriva de la medición
real bajo esa distribución. El peor caso formal O(n³) podría ser bastante más
lento. Esta duración muestra por qué el reporte anual se queda esperando.

### Conclusión para la gerente

El informe busca clientes repetidos comparando cada compra con muchas otras y
vuelve a revisar la lista de clientes encontrados. Al crecer el historial,
esas revisiones aumentan mucho más rápido que las ventas. En la prueba, 100.000
ventas tardaron más de dos minutos; con un millón, la estimación es de casi
cuatro horas. Por eso el reporte deja de ser práctico cuando el negocio crece.

## Revisión técnica por un compañero

- **Observación recibida:** aunque los ciclos anidados aportan O(n²),
  `recurrentes.includes()` puede revisar O(n) clientes para cada una de O(n²)
  parejas coincidentes. Por eso el peor caso formal de `clientesRecurrentes`
  puede ser O(n³), aunque las mediciones con el generador aleatorio se acercan
  a O(n²). Además, las cuatro etapas de `totalCiudadCadena` solo procesan n
  elementos cada una cuando todas las ventas coinciden; generalmente hay dos
  etapas de n y dos de k coincidencias.
- **Respuesta y cambio aplicado:** corregí `RENDIMIENTO.md` para distinguir el
  peor caso O(n³) del crecimiento observado en las muestras y aclaré que la
  proyección para un millón supone una distribución similar. También precisé
  el tamaño de las etapas de la cadena de métodos.

## MiniReto: complejidad espacial

### Comparación de `totalCiudad`

Se compararon las funciones con `generarVentas(10000)` y la ciudad `"bogotá"`.
Ambas devuelven el mismo total; `src/verificar.js` realiza esta comprobación.

| Versión | Recorridos de colecciones | Arreglos intermedios | Memoria adicional |
| --- | --- | --- | --- |
| `totalCiudadCadena` | Hasta cuatro etapas: `map` y `filter` recorren n elementos; el segundo `map` y `reduce` recorren las coincidencias. | Tres: el primer `map`, `filter` y segundo `map`. | O(n), porque en el peor caso cada arreglo puede guardar n elementos. |
| `totalCiudadUnaPasada` | Un ciclo sobre `ventas`, n visitas. | Ninguno. | O(1): solo variables para la ciudad y el acumulador. |

Las dos versiones son O(n) en tiempo. La cadena se puede expresar como
O(n + n + k + k), donde `k` es la cantidad de ventas de la ciudad; al quitar
constantes queda O(n). La versión de un ciclo hace O(n) trabajo. Las constantes
de la cadena no cambian la clase Big O, aunque sí implican más visitas y
arreglos temporales en la práctica.

**Decisión:** usar `totalCiudadUnaPasada` cuando el motor necesite consultar
una ciudad. Hace el mismo trabajo en una pasada y no crea arreglos temporales,
lo cual conviene para el servidor con memoria limitada. Se conserva
`totalCiudadCadena` como versión didáctica: expresa con claridad la secuencia
de transformar, filtrar, transformar y sumar.

### Complejidad espacial de las funciones del motor

La tabla incluye la memoria adicional usada durante la llamada y el resultado
que la función devuelve. `n` es la cantidad de ventas; `k`, las coincidencias;
`c`, la cantidad de ciudades distintas; `p`, la cantidad de productos
distintos; `u`, los clientes recurrentes distintos.

| Función | Complejidad espacial | Motivo |
| --- | --- | --- |
| `valorVenta` | O(1) | Solo calcula y devuelve un número. |
| `totalVendido` | O(1) | Acumulador escalar; recorre sin copiar ventas. |
| `unidadesVendidas` | O(1) | Acumulador escalar. |
| `ventaMayor` | O(1) | Conserva una referencia al registro máximo. |
| `ticketPromedio` | O(1) | Total y contador escalares. |
| `ventasDelDia` | O(k), peor O(n) | `filter` crea el arreglo de ventas del día. |
| `clientesRecurrentesOriginal` | O(u), peor O(n) | La versión original solo guarda el arreglo de salida. |
| `clientesRecurrentesSet` | O(d + u), peor O(n) | Guarda clientes vistos, clientes recurrentes y el resultado. |
| `comprasPorCliente` | O(d), peor O(n) | El `Map` contiene una entrada por cliente distinto. |
| `clientesRecurrentesMap` | O(d + u), peor O(n) | Mantiene el mapa de conteos y la lista de salida. |
| `clientesRecurrentes` | O(d + u), peor O(n) | Delega a la versión Map de producción. |
| `ventasPorCiudad` | O(1) | Acumulador, sin arreglo nuevo. |
| `totalVendidoM` | O(n) | `map` crea un arreglo con el valor de cada venta. |
| `unidadesVendidasM` | O(n) | `map` crea un arreglo de cantidades. |
| `ventasPorCiudadM` | O(k), peor O(n) | `filter` y `map` crean dos arreglos de coincidencias. |
| `totalCiudadCadena` | O(n) | Crea tres arreglos intermedios, cada uno de hasta n elementos. |
| `totalCiudadUnaPasada` | O(1) | No guarda colecciones adicionales. |
| `totalPorCiudad` | O(c), peor O(n) | Diccionario de grupos, lista de valores y objeto de salida. |
| `totalVendidoInstrumentado` | O(1) | Contador y acumulador escalares; el contador lo recibe el llamador. |
| `ventaMayorInstrumentada` | O(1) | Contador y referencia al máximo. |
| `totalPorCiudadInstrumentado` | O(c), peor O(n) | Guarda los grupos y construye el objeto de salida. |
| `primeraVenta` | O(1) | Devuelve una referencia al primer registro. |
| `unidadesPorProducto` | O(p), peor O(n) | Crea el diccionario de productos, entradas intermedias y el objeto final. |
| `topProductosPorValor` | O(p), peor O(n) | Guarda totales, entradas y objetos ordenables antes de devolver k resultados. |

Las agrupaciones usan espacio proporcional a la cantidad de categorías, no
necesariamente al número total de ventas. En el peor caso cada venta puede
pertenecer a una categoría distinta y entonces `c`, `p` o `u` llegan a n.

## MiniReto: informe de rendimiento

Se ejecutó `node src/medir_rendimiento.js` con 10.000 ventas generadas. En esta
ejecución `totalCiudadCadena` tuvo una mediana de `0,8506 ms` y
`totalCiudadUnaPasada` de `0,5548 ms`; ambas versiones pasaron la comparación
de resultado. La versión original de `clientesRecurrentes` tardó `473,177 ms` en una ejecución de
10.000 ventas. El informe completo, las proyecciones y la clasificación de
riesgo están en `RENDIMIENTO.md`.

La revisión por un compañero detectó que `includes` puede añadir un recorrido
O(n) dentro de O(n²) parejas coincidentes. Se corrigió el peor caso formal de
`clientesRecurrentesOriginal` a O(n³), manteniendo separado el crecimiento
cercano a O(n²) observado con la distribución aleatoria del generador. La proyección
para un millón de ventas se presenta como estimación para una distribución
similar, no como garantía del peor caso.

## MiniReto: optimización de clientes recurrentes

### Método de resolución

1. **Entender.** La entrada es un arreglo de ventas con una propiedad `cliente`.
   La salida es una lista sin duplicados de los códigos de clientes que tienen
   más de una compra. No se modifican las ventas y el orden del resultado no es
   requisito; para comparar versiones se ordenan copias de sus resultados.
2. **Ejemplos y bordes.** En el Día 1 se espera `C01`, `C02` y `C03`. Un arreglo
   vacío devuelve `[]`; un solo registro o clientes todos distintos también
   producen `[]`. Un cliente con tres o más ventas aparece una sola vez.
3. **Fuerza bruta.** La versión `clientesRecurrentesOriginal` compara cada par
   con ciclos anidados. Solo los ciclos hacen n(n-1)/2 comparaciones; cada
   coincidencia también ejecuta `recurrentes.includes()`. El peor caso formal
   puede ser O(n³), aunque las muestras aleatorias del generador se acercaron
   a O(n²). Su memoria de salida es O(u).
4. **Idea de optimización.** `clientesRecurrentesSet` guarda clientes vistos y
   recurrentes para decidir con `has` si una compra es primera o repetida.
   `comprasPorCliente` usa `Map` para contar compras en una pasada;
   `clientesRecurrentesMap` devuelve las claves con conteo mayor que uno.
   Ambos métodos sustituyen búsquedas repetidas por consultas promedio O(1).
5. **Implementar y comprobar.** `clientesRecurrentes` queda conectado a la
   versión Map en producción. En el Día 1, las tres versiones devuelven
   `C01`, `C02` y `C03`. También se comparan ordenadas con 5.000 ventas
   generadas; para 1.000 y 10.000 se comparan las tres, y para 100.000 se
   comparan Set y Map porque la original tardó más de dos minutos con ese
   tamaño en una medición anterior.
6. **Medir y concluir.** `src/medir_clientes.js` mide las tres versiones con
   `console.time` y el mismo arreglo por tamaño. En la ejecución registrada,
   con 10.000 ventas, la original tardó `428,845 ms`, Set `0,736 ms` y Map
   `0,792 ms`. Con 100.000, Set tardó `11,464 ms` y Map `8,718 ms`; ambas
   quedaron debajo de un segundo. Los resultados aleatorios y los tiempos
   pueden variar entre ejecuciones.

Se elige Map para producción porque entrega directamente el conteo por cliente
y usa un solo mapa de conteos más la salida. En la medición de 100.000 Map fue
unos 2,7 ms más rápido; Set mantiene dos conjuntos además de la lista. Ambas
soluciones usan O(n) memoria en el peor caso y O(n) tiempo esperado; la
original se conserva solo para comparación.

## MiniReto: análisis de campaña de fin de año

### Método de resolución

1. **Entender entradas, salidas y restricciones.** El catálogo es una lista de
   productos con nombre y precio. `comboRegalo` y `comboRegaloOptimizado`
   reciben un valor objetivo y devuelven dos productos distintos o `null`.
   `productoEstrellaPorCiudad` devuelve un objeto ciudad→nombre de producto.
   `primerClienteUnico` devuelve el primer código de cliente con exactamente
   una compra, respetando el orden original, o `null`.
2. **Ejemplos y bordes.** Para `$87.000`, el par es Huila 500 g (`$42.000`) y
   Sierra 500 g (`$45.000`). Para `$61.000`, es Nariño 250 g (`$26.000`) y la
   taza (`$35.000`). `$99.999` no tiene combinación; un catálogo vacío también
   devuelve `null`. Con ventas vacías, las estrellas son `{}` y el primer
   cliente único es `null`. En un empate de productos estrella gana el primero
   que apareció; una fila de venta cuenta como aparición aunque tenga cantidad
   cero, porque se cuentan registros del historial.
3. **Fuerza bruta.** `comboRegalo` revisa todos los pares distintos con `i < j`.
   Para m productos hace m(m−1)/2 comparaciones en el peor caso: con los ocho
   productos del catálogo son 28. Su tiempo es O(m²) y su espacio auxiliar O(1).
4. **Idea optimizada.** `comboRegaloOptimizado` guarda en un `Map` los precios
   ya visitados. Para cada producto calcula `valor - precio` y pregunta si ese
   complemento ya está en el mapa. Así hace un recorrido esperado O(m), usando
   O(m) espacio. Las otras funciones cuentan con Map: productos por ciudad y
   compras por cliente.
5. **Implementar y comprobar.** Se comparan las dos versiones de combo para
   `$87.000`, `$61.000` y `$99.999`; los resultados son iguales. En el Día 1,
   el producto estrella es Huila 500 g en Medellín, Nariño 250 g en Bogotá,
   Prensa francesa en Cali y Huila 500 g en Pereira. El primer cliente único
   es C04. Los empates conservan el primer producto visto; las ciudades se
   agrupan ignorando mayúsculas y espacios de los extremos.
6. **Medir y concluir.** `src/medir_rendimiento.js` registra los nuevos
   indicadores con 10.000 ventas y el combo con el catálogo de ocho productos.
   En el ensayo registrado, la búsqueda Map terminó el combo de `$87.000` en
   una sola pasada. El informe `RENDIMIENTO.md` registra también los tiempos
   observados; para un catálogo tan pequeño el tiempo de arranque de Map puede
   hacer que la fuerza bruta tarde menos, pero Map escala mejor si el catálogo
   crece.

### Traza de `comboRegaloOptimizado(catalogo, 87000)`

| Producto visitado | Precio | Complemento buscado | Contenido relevante del Map | Acción |
| --- | ---: | ---: | --- | --- |
| Origen Nariño 250 g | 26.000 | 61.000 | Vacío | No encuentra; guarda precio 26.000. |
| Origen Huila 500 g | 42.000 | 45.000 | 26.000 → Nariño | No encuentra; guarda precio 42.000. |
| Origen Sierra 500 g | 45.000 | 42.000 | 26.000 → Nariño; 42.000 → Huila | Encuentra Huila; devuelve Huila y Sierra por 87.000. |

La versión de fuerza bruta comprueba primero los siete pares que empiezan con
Nariño; el octavo par (Huila + Sierra) suma `$87.000`. Si no existe solución,
revisa los 28 pares del catálogo completo.

### Complejidad de las funciones de campaña

| Función | Tiempo | Espacio adicional | Justificación |
| --- | --- | --- | --- |
| `comboRegalo` | O(m²) | O(1), sin contar el par devuelto | Dos ciclos visitan todos los pares posibles. |
| `comboRegaloOptimizado` | O(m) esperado | O(m) | Recorre el catálogo una vez y guarda precios en Map. |
| `productoEstrellaPorCiudad` | O(n + g) esperado | O(g + c), peor O(n) | Cuenta registros por combinación ciudad-producto y luego busca el máximo de cada grupo. |
| `primerClienteUnico` | O(n + d) esperado | O(d) | Cuenta clientes en la primera pasada y busca el primero con conteo uno en la segunda. |

Aquí `m` es el tamaño del catálogo, `n` el número de ventas, `g` las
combinaciones distintas ciudad-producto y `d` los clientes distintos. Los Map
dan búsqueda O(1) promedio. En el Día 1 las ciudades se normalizan, y si hay
empate el orden de inserción del Map conserva el primer producto registrado.

## MiniReto: mejor semana y presupuesto cercano

### Método y casos borde

- `mejorSemanaBruta(dias, k)` devuelve `{ diaInicio, total }` para el bloque
  consecutivo de k días con mayor suma. `diaInicio` usa numeración humana desde
  1. Si `k` no es entero positivo o supera el largo de `dias`, devuelve `null`.
- `mejorSemana(dias, k)` devuelve el mismo formato, pero mantiene una ventana
  deslizante: suma la ventana inicial y, al avanzar, añade el día entrante y
  resta el saliente. Si hay empate de totales, conserva la semana que empieza
  primero.
- `parMasCercano(precios, presupuesto)` devuelve dos precios cuya suma sea la
  mayor posible sin superar el presupuesto, o `null`. Ordena una copia para no
  cambiar el arreglo recibido. Si varios pares alcanzan el mismo total, conserva
  el primero que encuentra el recorrido de dos punteros.

La versión bruta revisa todas las ventanas desde cero: hace O((n−k+1)k), que
se expresa como O(nk), y O(n) cuando k es fijo (aquí k=7). La ventana suma los
k días iniciales una vez y luego hace una suma y una resta por posición: O(n)
para k fijo y O(1) de espacio adicional. `parMasCercano` cuesta O(m log m) por
la copia y el sort numérico; el recorrido con dos punteros es O(m), así que
domina el ordenamiento. Usa O(m) espacio por la copia.

### Traza de las tres primeras ventanas

Los totales diarios están expresados en miles de pesos. Para k=7:

| Inicio de ventana | Días sumados | Total de la ventana |
| ---: | --- | ---: |
| 1 | 320 + 410 + 280 + 390 + 510 + 620 + 700 | 3.230 |
| 2 | 410 + 280 + 390 + 510 + 620 + 700 + 300 | 3.210 |
| 3 | 280 + 390 + 510 + 620 + 700 + 300 + 290 | 3.090 |

Con los 30 días, ambas funciones encuentran el máximo en el día 24 con total
3.670 (es decir, $3.670.000). La condición de actualización usa `>` y por eso
un empate conserva el inicio más temprano.

### Traza de dos punteros para presupuesto $100.000

Los precios ordenados son `$18.000, $26.000, $35.000, $42.000, $45.000,
$79.000, $95.000, $120.000`. El puntero izquierdo empieza en `$18.000` y el
derecho en `$120.000`.

| Par actual | Suma | Movimiento / resultado |
| --- | ---: | --- |
| 18.000 + 120.000 | 138.000 | Supera presupuesto; mover derecho a 95.000. |
| 18.000 + 95.000 | 113.000 | Supera presupuesto; mover derecho a 79.000. |
| 18.000 + 79.000 | 97.000 | Cabe; guardar como mejor y mover izquierdo a 26.000. |
| 26.000 + 79.000 | 105.000 | Supera presupuesto; mover derecho a 45.000. |
| 26.000 + 45.000 | 71.000 | Cabe, no mejora; mover izquierdo a 35.000. |
| 35.000 + 45.000 | 80.000 | Cabe, no mejora; mover izquierdo a 42.000. |
| 42.000 + 45.000 | 87.000 | Cabe, no mejora; los punteros se encuentran. |

El resultado es `[18000, 79000]`, total `$97.000`. Para `$140.000` devuelve
`[45000, 95000]`; para `$40.000` devuelve `null`, pues ni los dos precios más
bajos llegan a caber. También se verifica que el arreglo de precios original
no cambia y que los arreglos vacío o de un precio devuelven `null`.

### Verificación y mediciones

`src/verificar.js` compara ambas semanas para los datos de septiembre y para
100.000 días aleatorios con k=7. Ambas entregan la misma semana/total; prueba
también k mayor al largo, día vacío y todos los presupuestos requeridos.

En la ejecución registrada, con 100.000 días generados la versión bruta tardó
`2,019 ms` y la ventana deslizante `0,763 ms`; ambas encontraron el inicio
18.371 y el total 6.321. Los valores aleatorios cambian entre ejecuciones. La medición
ilustra que la ventana evita recalcular k elementos por cada posición, aunque
con k fijo ambas clases son lineales. `src/medir_ventana_punteros.js` reproduce
la comparación y registra también el par de $100.000.

## Cierre de la semana: resumen de los 12 MiniRetos

| MiniReto | Aporte al motor | Estrategia aplicada |
| --- | --- | --- |
| 1. Primer tueste: repositorio y datos | Modelo del historial y sus casos borde. | Inspeccionar estructura, propiedades y muestras antes de programar; conservar el arreglo como base común. |
| 2. Los números del día | Indicadores básicos. | Recorridos simples, acumuladores con cero y control del divisor vacío en el promedio. |
| 3. Del ciclo al método | Comparación de ciclos con `map`, `filter` y `reduce`. | Mantener versiones equivalentes y verificarlas con los mismos datos. |
| 4. Analítica v0.1 | Primer reporte de consola y depuración. | Componer indicadores existentes y reproducir errores con entradas pequeñas. |
| 5. ¿Cuánto cuesta cada reporte? | Generador y contador de operaciones. | Instrumentar visitas/comparaciones, variar n y contrastar crecimiento observado con Big O. |
| 6. El reporte que se volvió lento | Diagnóstico de clientes recurrentes. | Medir tamaños crecientes, reconocer ciclos anidados y formular la hipótesis cuadrática. |
| 7. Tiempo, memoria y cadenas | Comparación de recorridos y arreglos intermedios. | Contar recorridos y estructuras temporales; elegir entre legibilidad y memoria con evidencia. |
| 8. Analítica v0.2 | Informe de complejidad temporal y espacial. | Justificar cada clase por el código, medir, proyectar con cautela y ordenar los riesgos. |
| 9. Clientes recurrentes en tiempo lineal | Sustitución del algoritmo cuadrático. | Contar compras con `Map` en una pasada y extraer recurrentes; comparar contra fuerza bruta y Set. |
| 10. Combos de regalo y frecuencias | Complementos, productos estrella y cliente único. | Guardar precios vistos con `Map`; contar frecuencias y resolver bordes/empates explícitamente. |
| 11. La mejor racha y el presupuesto | Ventana de siete días y par bajo presupuesto. | Reutilizar suma con ventana deslizante; ordenar una copia y recorrer extremos con dos punteros. |
| 12. Entrega v1.0 | Reporte integrado, documentación y comparación final. | Reutilizar implementaciones optimizadas, medir reportes completos, revisar salida de 100.000 ventas y documentar complejidad y producto. |

### Cierre del producto v1.0

`src/reporte.js` integra resumen, ciudades, productos, clientes recurrentes,
producto estrella, combo de regalo, cliente para cupón, mejor semana y actividad
diaria. Sin argumento usa las 12 ventas reales de `src/datos.js`; con un entero
positivo genera ese número de ventas. El resumen de actividad toma la fecha del
primer registro generado y conserva el día sin ventas de referencia para
mostrar el comportamiento del caso vacío.

La medición `node src/medir_reportes.js` registró medianas de 6,74 ms (v0.1) y
10,82 ms (v1.0) con 10.000 ventas; con 100.000 registró 61,93 ms y 101,29 ms,
respectivamente. Incluye la generación aleatoria, los cálculos del reporte y
la construcción del texto con la salida silenciada. El comando de entrega
`node src/reporte.js 100000` también se ejecutó completo; tardó alrededor de
0,1 s en esta máquina y presentó todas las secciones. `node src/verificar.js`
terminó con todos los indicadores marcados `OK`.

La comparación muestra el costo agregado de las nuevas secciones; no representa
una degradación inesperada de un solo algoritmo. El reporte final evita las
implementaciones cuadráticas originales y las mediciones deben repetirse en el
equipo de despliegue. El README explica comandos, preguntas y estructura. No se
creó commit ni se hizo push; queda pendiente que la persona responsable registre
el lanzamiento manualmente.
