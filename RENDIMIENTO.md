# Rendimiento del motor de analítica Café Origen

## Alcance y método

Este informe clasifica las funciones exportadas por `src/analitica.js` en tiempo
Big O y memoria adicional. La tabla de evidencia mide cada función con 10.000
ventas creadas por `generarVentas(10000)`. El entorno de esta ejecución fue
Node.js v26.13.0, Linux x64. Los tiempos están en milisegundos y son una
referencia del entorno, no una garantía para otros equipos.

Se ejecutó `node src/medir_rendimiento.js`. El script genera un arreglo de
10.000 ventas, mide cinco ejecuciones por función y presenta la mediana; por el
costo de la función de clientes recurrentes se toma una ejecución. Para
`valorVenta`, se cronometra una llamada por cada una de las 10.000 ventas.
También se ejecutó `node src/medir.js` en el MiniReto de operaciones. La memoria
espacial de las tablas incluye estructuras creadas por la función y su
resultado, pero no cuenta el arreglo `ventas` recibido.

## Complejidad y evidencia con 10.000 ventas

En las columnas espaciales, `k` es la cantidad de coincidencias, `c` las
ciudades distintas, `p` los productos distintos y `u` los clientes recurrentes
distintos. Para `totalPorCiudadInstrumentado`, `c` es el número de grupos que
se comparan linealmente.

| Función | Qué hace | Tiempo | Espacio | Justificación | Medición con 10.000 ventas |
| --- | --- | --- | --- | --- | ---: |
| `valorVenta` | Calcula cantidad por precio. | O(1) por llamada | O(1) | Dos campos y una multiplicación. | 0,2897 ms por 10.000 llamadas |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Una pasada y un acumulador. | 0,2777 ms |
| `unidadesVendidas` | Suma cantidades. | O(n) | O(1) | Una pasada y un acumulador. | 0,3113 ms |
| `ventaMayor` | Devuelve el registro de mayor valor. | O(n) | O(1) | Una pasada; conserva una referencia. | 0,2703 ms |
| `ticketPromedio` | Suma ventas válidas y divide por su cantidad. | O(n) | O(1) | Una pasada, un total y un contador. | 0,2787 ms |
| `ventasDelDia` | Filtra ventas por fecha. | O(n) | O(k), peor O(n) | Revisa todas las ventas y devuelve un arreglo de coincidencias. | 0,3202 ms |
| `clientesRecurrentes` | Busca pares de ventas con el mismo cliente y evita duplicados. | O(n³) peor caso; cerca de O(n²) en las muestras del generador | O(u), peor O(n) | Hay hasta O(n²) pares; para cada coincidencia, `includes` puede recorrer hasta O(u) clientes. | 473,177 ms (1 ejecución) |
| `ventasPorCiudad` | Suma ventas de una ciudad normalizada. | O(n) | O(1) | Una pasada y un acumulador. | 0,4259 ms |
| `totalVendidoM` | Suma valores con `map` y `reduce`. | O(n) | O(n) | `map` crea un arreglo con un valor por venta. | 0,2608 ms |
| `unidadesVendidasM` | Suma cantidades con `map` y `reduce`. | O(n) | O(n) | `map` crea un arreglo de cantidades. | 0,2749 ms |
| `ventasPorCiudadM` | Filtra, transforma y suma las ventas de una ciudad. | O(n) | O(k), peor O(n) | `filter` y `map` crean arreglos de coincidencias. | 0,5538 ms |
| `totalPorCiudad` | Agrupa el total por ciudad normalizada. | O(n + c) promedio | O(c), peor O(n) | Recorre ventas y guarda un grupo por ciudad; después forma el objeto de salida. | 1,3937 ms |
| `totalCiudadCadena` | Encadena `map`, `filter`, `map` y `reduce`. | O(n) | O(n) | Hasta cuatro recorridos de colecciones y tres arreglos intermedios. | 0,8506 ms |
| `totalCiudadUnaPasada` | Suma en un ciclo las ventas de una ciudad. | O(n) | O(1) | Un recorrido; solo guarda ciudad y total. | 0,5548 ms |
| `totalVendidoInstrumentado` | Suma ventas y cuenta visitas. | O(n) | O(1) | Una pasada; el contador es un objeto recibido por referencia. | 0,2862 ms |
| `ventaMayorInstrumentada` | Busca el máximo y cuenta visitas/comparaciones. | O(n) | O(1) | Una pasada y variables escalares. | 0,3629 ms |
| `totalPorCiudadInstrumentado` | Agrupa con una lista y búsqueda lineal de grupos. | O(n × c), peor O(n²) | O(c), peor O(n) | Cada venta compara grupos existentes; con las cuatro ciudades fijas observadas el recorrido es lineal. | 2,2134 ms |
| `primeraVenta` | Devuelve la primera venta y cuenta el acceso. | O(1) | O(1) | Un acceso por índice, sin recorrer el arreglo. | 0,0004 ms |
| `unidadesPorProducto` | Suma unidades por producto. | O(n + p) | O(p), peor O(n) | Agrupa en un diccionario y crea entradas/arreglo para formar el resultado. | 0,4357 ms |
| `topProductosPorValor` | Ordena los productos por dinero generado y devuelve los primeros k. | O(n + p log p) | O(p), peor O(n) | Agrupa ventas y luego ordena los p productos; las entradas y objetos temporales ocupan espacio proporcional a p. | 0,4194 ms |

Los tiempos bajos pueden cambiar por carga del equipo, calentamiento de Node.js,
selección aleatoria de datos y precisión del reloj. El orden entre funciones
rápidas no debe interpretarse como una diferencia estable. Las clases Big O se
justifican por la estructura del código; las mediciones muestran una ejecución
concreta.

## Proyección para 1.000.000 de ventas

Para funciones lineales se multiplica el tiempo medido con 10.000 ventas por
100. `clientesRecurrentes` usa la medición más grande disponible: 100.000
ventas generadas al azar tardaron 141,952 s; suponiendo una distribución
similar y el crecimiento cercano a cuadrático observado en esas muestras,
un millón se estima en 100 veces ese valor. Esta es una proyección del caso
generado, no del peor caso formal O(n³). Los demás resultados suponen los
catálogos fijos del generador, en particular cuatro ciudades y cinco productos.

| Función | Base medida | Proyección para 1.000.000 |
| --- | ---: | ---: |
| `valorVenta` (1.000.000 llamadas) | 0,2897 ms / 10.000 llamadas | 28,97 ms |
| `totalVendido` | 0,2777 ms | 27,77 ms |
| `unidadesVendidas` | 0,3113 ms | 31,13 ms |
| `ventaMayor` | 0,2703 ms | 27,03 ms |
| `ticketPromedio` | 0,2787 ms | 27,87 ms |
| `ventasDelDia` | 0,3202 ms | 32,02 ms |
| `clientesRecurrentes` | 141,952 s / 100.000 ventas | 14.195 s, cerca de 3 h 56 min |
| `ventasPorCiudad` | 0,4259 ms | 42,59 ms |
| `totalVendidoM` | 0,2608 ms | 26,08 ms |
| `unidadesVendidasM` | 0,2749 ms | 27,49 ms |
| `ventasPorCiudadM` | 0,5538 ms | 55,38 ms |
| `totalPorCiudad` | 1,3937 ms | 139,37 ms |
| `totalCiudadCadena` | 0,8506 ms | 85,06 ms |
| `totalCiudadUnaPasada` | 0,5548 ms | 55,48 ms |
| `totalVendidoInstrumentado` | 0,2862 ms | 28,62 ms |
| `ventaMayorInstrumentada` | 0,3629 ms | 36,29 ms |
| `totalPorCiudadInstrumentado` | 2,2134 ms | 221,34 ms con cuatro ciudades |
| `primeraVenta` | 0,0004 ms | 0,0004 ms |
| `unidadesPorProducto` | 0,4357 ms | 43,57 ms |
| `topProductosPorValor` | 0,4194 ms | 41,94 ms con cinco productos |

Las proyecciones lineales son extrapolaciones de una medición de 10.000 ventas,
no tiempos garantizados. `clientesRecurrentes` es el caso crítico: la medición
real de 100.000 ventas fue 2 min 21,952 s, y la proyección para un millón con
una distribución similar es de casi cuatro horas. Su peor caso formal puede
ser aún mayor. `totalPorCiudadInstrumentado` también puede ser cuadrático si
crece el número de ciudades distintas; su proyección supone que siguen siendo
cuatro.

## Riesgos al crecer el historial

El orden usa primero el crecimiento temporal, después la memoria temporal y,
por último, el catálogo actual que limita ciertos casos.

1. **Muy alto — `clientesRecurrentes`.** O(n³) en el peor caso: puede comparar
   O(n²) pares coincidentes y hacer una búsqueda O(n) con `includes` para cada
   uno. Las muestras aleatorias crecieron aproximadamente como O(n²), pero ya
   tardó más de dos minutos con 100.000 ventas.
2. **Alto en el peor caso — `totalPorCiudadInstrumentado`.** O(n × c); se
   vuelve O(n²) si las ciudades distintas crecen con las ventas. Con las
   cuatro ciudades del generador escala como O(n), pero la búsqueda por lista
   no es apropiada para una categoría sin límite.
3. **Medio — `topProductosPorValor`.** El ordenamiento cuesta O(p log p) y
   conserva arreglos de tamaño p. Hoy p está limitado a cinco productos; si el
   catálogo crece, también crecen el tiempo y la memoria.
4. **Medio — `totalCiudadCadena`, `totalVendidoM`, `unidadesVendidasM` y
   `ventasPorCiudadM`.** El tiempo es lineal, pero cada llamada crea uno o más
   arreglos proporcionales a las ventas o coincidencias. Eso presiona memoria
   cuando varias consultas corren a la vez.
5. **Bajo — agrupaciones por diccionario (`totalPorCiudad`,
   `unidadesPorProducto`).** Tiempo lineal promedio y memoria según categorías
   distintas. Se debe vigilar el tamaño de los catálogos.
6. **Bajo — funciones de una pasada (`totalVendido`, `unidadesVendidas`,
   `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`,
   `totalCiudadUnaPasada` y versiones instrumentadas lineales).** O(n) en
   tiempo y O(1) auxiliar; el trabajo crece de forma proporcional.
7. **Mínimo — `valorVenta` y `primeraVenta`.** O(1); no recorren el historial.

## Plan de optimización prioritario

Optimizar primero `clientesRecurrentes`. Hoy el algoritmo vuelve a comparar
ventas que ya examinó y luego pregunta con `includes` si el cliente ya está en
el resultado. Se puede recorrer el historial una sola vez y guardar en un
`Map` cuántas compras lleva cada cliente; al pasar de una compra a dos, se
agrega una sola vez a la lista de recurrentes. Así se evita repetir las
comparaciones y buscar desde el inicio en el arreglo de resultados. La idea
reduce el tiempo esperado a O(n) y requiere O(u) memoria para el mapa y la
salida. No se implementa en esta versión; primero se documenta el costo actual
con mediciones.
