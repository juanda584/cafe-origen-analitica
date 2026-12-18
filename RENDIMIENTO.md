# Rendimiento del motor de analítica Café Origen

## Alcance y método

Este informe clasifica las funciones exportadas por `src/analitica.js` en tiempo
Big O y memoria adicional. La tabla de evidencia mide cada función con 10.000
ventas creadas por `generarVentas(10000)`. El entorno de esta ejecución fue
Node.js v26.13.0, Linux x64. Los tiempos están en milisegundos y son una
referencia del entorno, no una garantía para otros equipos.

Se ejecutó `node src/medir_rendimiento.js`. El script genera un arreglo de
10.000 ventas y presenta la mediana de cinco ejecuciones; para la versión
original cuadrática se toma una ejecución. Para `valorVenta`, se cronometra una
llamada por cada una de las 10.000 ventas.
También se ejecutó `node src/medir.js` en el MiniReto de operaciones. La memoria
espacial de las tablas incluye estructuras creadas por la función y su
resultado, pero no cuenta el arreglo `ventas` recibido.

## Complejidad y evidencia con 10.000 ventas

En las columnas espaciales, `k` es la cantidad de coincidencias, `c` las
ciudades distintas, `p` los productos distintos, `d` los clientes distintos y
`u` los clientes recurrentes distintos. `m` es el tamaño del catálogo y `g`
las combinaciones distintas de ciudad y producto. Para
`totalPorCiudadInstrumentado`, `c` es el número de grupos comparados.

| Función | Qué hace | Tiempo | Espacio | Justificación | Medición con 10.000 ventas |
| --- | --- | --- | --- | --- | ---: |
| `valorVenta` | Calcula cantidad por precio. | O(1) por llamada | O(1) | Dos campos y una multiplicación. | 0,3660 ms por 10.000 llamadas |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Una pasada y un acumulador. | 0,1710 ms |
| `unidadesVendidas` | Suma cantidades. | O(n) | O(1) | Una pasada y un acumulador. | 0,1653 ms |
| `ventaMayor` | Devuelve el registro de mayor valor. | O(n) | O(1) | Una pasada; conserva una referencia. | 0,2168 ms |
| `ticketPromedio` | Suma ventas válidas y divide por su cantidad. | O(n) | O(1) | Una pasada, un total y un contador. | 0,2174 ms |
| `ventasDelDia` | Filtra ventas por fecha. | O(n) | O(k), peor O(n) | Revisa todas las ventas y devuelve un arreglo de coincidencias. | 0,1611 ms |
| `clientesRecurrentesOriginal` | Busca pares y evita duplicados con `includes`. | O(n³) peor caso; cerca de O(n²) en muestras aleatorias | O(u), peor O(n) | Hasta O(n²) parejas y, para cada coincidencia, una búsqueda de hasta O(u). | 462,8677 ms (1 ejecución) |
| `clientesRecurrentesSet` | Detecta clientes vistos por segunda vez con dos `Set`. | O(n) esperado | O(d + u), peor O(n) | Un recorrido; consultas `has`/`add` promedio constantes; conserva vistos y recurrentes. | 0,9250 ms |
| `comprasPorCliente` | Cuenta compras de cada cliente en un `Map`. | O(n) esperado | O(d), peor O(n) | Un recorrido y una entrada por cliente distinto. | 0,7402 ms |
| `clientesRecurrentesMap` | Extrae del `Map` clientes con más de una compra. | O(n + d) esperado | O(d + u), peor O(n) | Cuenta en una pasada y recorre las d claves una vez. | 1,0431 ms |
| `clientesRecurrentes` (producción) | Usa la versión Map como implementación predeterminada. | O(n) esperado | O(d + u), peor O(n) | Delega a conteo por clave y evita comparar pares. | 0,6669 ms |
| `comboRegalo` | Busca dos productos distintos cuya suma sea el valor. | O(m²) | O(1) | Prueba todos los pares del catálogo. | 0,0017 ms (catálogo de 8) |
| `comboRegaloOptimizado` | Busca el complemento con un `Map` de precios vistos. | O(m) esperado | O(m) | Un recorrido y un Map de precios/productos previos. | 0,0024 ms (catálogo de 8) |
| `productoEstrellaPorCiudad` | Cuenta registros por ciudad-producto y escoge el máximo. | O(n + g) esperado | O(g + c), peor O(n) | Map anidado para frecuencias y un recorrido de los grupos para máximos. | 1,7788 ms |
| `primerClienteUnico` | Devuelve el primer cliente con una sola compra. | O(n + d) esperado | O(d), peor O(n) | Map de conteos en una pasada y búsqueda ordenada en la segunda. | 0,6466 ms |
| `mejorSemanaBruta` | Suma cada ventana de k días desde cero. | O(nk), O(n) si k es fijo | O(1) | Repite hasta k sumas por cada día de inicio. | 2,019 ms (100.000 días, k=7) |
| `mejorSemana` | Actualiza el total al entrar y salir un día de la ventana. | O(n) para k fijo | O(1) | Suma la ventana inicial y luego hace una resta y una suma por posición. | 0,763 ms (100.000 días, k=7) |
| `parMasCercano` | Ordena una copia de precios y busca el mejor par dentro del presupuesto. | O(m log m) | O(m) | La copia y ordenamiento cuestan O(m log m); dos punteros hacen después una pasada. | 0,082 ms (catálogo de 8) |
| `ventasPorCiudad` | Suma ventas de una ciudad normalizada. | O(n) | O(1) | Una pasada y un acumulador. | 0,4592 ms |
| `totalVendidoM` | Suma valores con `map` y `reduce`. | O(n) | O(n) | `map` crea un arreglo con un valor por venta. | 0,2141 ms |
| `unidadesVendidasM` | Suma cantidades con `map` y `reduce`. | O(n) | O(n) | `map` crea un arreglo de cantidades. | 0,2130 ms |
| `ventasPorCiudadM` | Filtra, transforma y suma las ventas de una ciudad. | O(n) | O(k), peor O(n) | `filter` y `map` crean arreglos de coincidencias. | 0,5151 ms |
| `totalPorCiudad` | Agrupa el total por ciudad normalizada. | O(n + c) promedio | O(c), peor O(n) | Recorre ventas y guarda un grupo por ciudad; después forma el objeto de salida. | 1,2961 ms |
| `totalCiudadCadena` | Encadena `map`, `filter`, `map` y `reduce`. | O(n) | O(n) | Hasta cuatro recorridos de colecciones y tres arreglos intermedios. | 0,6484 ms |
| `totalCiudadUnaPasada` | Suma en un ciclo las ventas de una ciudad. | O(n) | O(1) | Un recorrido; solo guarda ciudad y total. | 0,4181 ms |
| `totalVendidoInstrumentado` | Suma ventas y cuenta visitas. | O(n) | O(1) | Una pasada; el contador es un objeto recibido por referencia. | 0,1614 ms |
| `ventaMayorInstrumentada` | Busca el máximo y cuenta visitas/comparaciones. | O(n) | O(1) | Una pasada y variables escalares. | 0,2745 ms |
| `totalPorCiudadInstrumentado` | Agrupa con una lista y búsqueda lineal de grupos. | O(n × c), peor O(n²) | O(c), peor O(n) | Cada venta compara grupos existentes; con las cuatro ciudades fijas observadas el recorrido es lineal. | 1,9423 ms |
| `primeraVenta` | Devuelve la primera venta y cuenta el acceso. | O(1) | O(1) | Un acceso por índice, sin recorrer el arreglo. | 0,0004 ms |
| `unidadesPorProducto` | Suma unidades por producto. | O(n + p) | O(p), peor O(n) | Agrupa en un diccionario y crea entradas/arreglo para formar el resultado. | 0,4308 ms |
| `topProductosPorValor` | Ordena los productos por dinero generado y devuelve los primeros k. | O(n + p log p) | O(p), peor O(n) | Agrupa ventas y luego ordena los p productos; las entradas y objetos temporales ocupan espacio proporcional a p. | 0,3803 ms |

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
| `valorVenta` (1.000.000 llamadas) | 0,3660 ms / 10.000 llamadas | 36,60 ms |
| `totalVendido` | 0,1710 ms | 17,10 ms |
| `unidadesVendidas` | 0,1653 ms | 16,53 ms |
| `ventaMayor` | 0,2168 ms | 21,68 ms |
| `ticketPromedio` | 0,2174 ms | 21,74 ms |
| `ventasDelDia` | 0,1611 ms | 16,11 ms |
| `clientesRecurrentesOriginal` | 141,952 s / 100.000 ventas | 14.195 s, cerca de 3 h 56 min (escenario generado) |
| `clientesRecurrentesSet` | 0,9250 ms | 92,50 ms |
| `comprasPorCliente` | 0,7402 ms | 74,02 ms |
| `clientesRecurrentesMap` | 1,0431 ms | 104,31 ms |
| `clientesRecurrentes` (producción) | 0,6669 ms | 66,69 ms |
| `comboRegalo` | 0,0017 ms (8 productos) | No aplica a ventas; depende de m, catálogo actual 8 |
| `comboRegaloOptimizado` | 0,0024 ms (8 productos) | No aplica a ventas; O(m) esperado para el catálogo |
| `productoEstrellaPorCiudad` | 1,7788 ms | 177,88 ms |
| `primerClienteUnico` | 0,6466 ms | 64,66 ms |
| `mejorSemanaBruta` (k=7) | 2,019 ms / 100.000 días | 20,19 ms / 1.000.000 días |
| `mejorSemana` (k=7) | 0,763 ms / 100.000 días | 7,63 ms / 1.000.000 días |
| `parMasCercano` | 0,082 ms (8 precios) | No aplica a ventas; para m precios cuesta O(m log m) |
| `ventasPorCiudad` | 0,4592 ms | 45,92 ms |
| `totalVendidoM` | 0,2141 ms | 21,41 ms |
| `unidadesVendidasM` | 0,2130 ms | 21,30 ms |
| `ventasPorCiudadM` | 0,5151 ms | 51,51 ms |
| `totalPorCiudad` | 1,2961 ms | 129,61 ms |
| `totalCiudadCadena` | 0,6484 ms | 64,84 ms |
| `totalCiudadUnaPasada` | 0,4181 ms | 41,81 ms |
| `totalVendidoInstrumentado` | 0,1614 ms | 16,14 ms |
| `ventaMayorInstrumentada` | 0,2745 ms | 27,45 ms |
| `totalPorCiudadInstrumentado` | 1,9423 ms | 194,23 ms con cuatro ciudades |
| `primeraVenta` | 0,0004 ms | 0,0004 ms |
| `unidadesPorProducto` | 0,4308 ms | 43,08 ms |
| `topProductosPorValor` | 0,3803 ms | 38,03 ms con cinco productos |

Las proyecciones lineales son extrapolaciones de una medición de 10.000 ventas,
no tiempos garantizados. `clientesRecurrentesOriginal` es el caso crítico: la
medición real de 100.000 ventas fue 2 min 21,952 s, y la proyección para un
millón con una distribución similar es de casi cuatro horas. Su peor caso
formal puede ser aún mayor. Las versiones optimizadas de producción proyectan
menos de 0,13 s con un millón en este entorno. `totalPorCiudadInstrumentado`
también puede ser cuadrático si crece el número de ciudades distintas; su
proyección supone que siguen siendo cuatro.

## Comparación de clientes recurrentes antes y después

`src/medir_clientes.js` genera un solo arreglo por tamaño y compara los
resultados ordenados, porque Set y Map pueden descubrir clientes en distinto
orden. La versión original solo se ejecuta hasta 10.000 ventas: ya se había
medido en 2 min 21,952 s con 100.000. Set y Map se miden en los tres tamaños.

| n | Original | Set | Map | Clientes repetidos |
| ---: | ---: | ---: | ---: | ---: |
| 1.000 | 5,595 ms | 0,164 ms | 0,263 ms | 266 |
| 10.000 | 428,845 ms | 0,736 ms | 0,792 ms | 2.686 |
| 100.000 | No ejecutada | 11,464 ms | 8,718 ms | 26.784 |

En 10.000 ventas, Set fue cerca de 583 veces más rápido que la original y Map
cerca de 542 veces más rápido en esta ejecución. A 100.000 ventas ambas nuevas
versiones terminaron en menos de un segundo. Los tiempos varían entre
ejecuciones aleatorias; la conclusión principal se sostiene también por el
código: ambas reemplazan pares repetidos por búsquedas promedio constantes.

**Elección para producción: Map.** En la medición de 100.000 Map fue unos
2,7 ms más rápido, y conserva un solo mapa de conteos y el arreglo de
salida; Set conserva dos conjuntos además del resultado. Ambos usan O(n) memoria
en el peor caso, pero Map evita una estructura de búsqueda adicional y produce
el conteo por cliente que el equipo también puede reutilizar. `clientesRecurrentes`
delega desde ahora a `clientesRecurrentesMap`; la original queda disponible
como `clientesRecurrentesOriginal` para comparar y reproducir el riesgo.

## Riesgos al crecer el historial

El orden usa primero el crecimiento temporal, después la memoria temporal y,
por último, el catálogo actual que limita ciertos casos.

1. **Muy alto, legado — `clientesRecurrentesOriginal`.** O(n³) en el peor
   caso; la medición aleatoria tardó más de dos minutos con 100.000 ventas. El
   motor ya no usa esta implementación por defecto.
2. **Alto en el peor caso — `totalPorCiudadInstrumentado`.** O(n × c); se
   vuelve O(n²) si las ciudades distintas crecen con las ventas. Con las
   cuatro ciudades del generador escala como O(n), pero la búsqueda por lista
   no es apropiada para una categoría sin límite.
3. **Bajo hoy, alto si crece el catálogo — `comboRegalo`.** Hace O(m²)
   comparaciones, pero el catálogo actual solo tiene ocho productos (28 pares
   como máximo); `comboRegaloOptimizado` usa Map y O(m) esperado.
4. **Bajo a medio — `mejorSemanaBruta`.** Cuesta O(nk); con la semana fija de
   siete días es lineal, pero una ventana de tamaño variable repite más sumas.
   `mejorSemana` mantiene O(n) para k fijo sin recalcular la suma completa.
5. **Medio — `parMasCercano`.** `sort` cuesta O(m log m) y crea una copia O(m);
   el recorrido posterior con dos punteros es lineal.
6. **Medio — `topProductosPorValor`.** El ordenamiento cuesta O(p log p) y
   conserva arreglos de tamaño p. Hoy p está limitado a cinco productos; si el
   catálogo crece, también crecen el tiempo y la memoria.
7. **Medio — `totalCiudadCadena`, `totalVendidoM`, `unidadesVendidasM` y
   `ventasPorCiudadM`.** El tiempo es lineal, pero cada llamada crea uno o más
   arreglos proporcionales a las ventas o coincidencias. Eso presiona memoria
   cuando varias consultas corren a la vez.
8. **Bajo — agrupaciones por diccionario (`totalPorCiudad`,
   `unidadesPorProducto`).** Tiempo lineal promedio y memoria según categorías
   distintas. Se debe vigilar el tamaño de los catálogos.
9. **Bajo — funciones de una pasada (`totalVendido`, `unidadesVendidas`,
   `ventaMayor`, `ticketPromedio`, `ventasPorCiudad`,
   `totalCiudadUnaPasada`, `clientesRecurrentes` y sus versiones Set/Map).**
   O(n) esperado; la función de clientes recurrentes usa memoria O(d) para
   eliminar las comparaciones repetidas.
10. **Mínimo — `valorVenta` y `primeraVenta`.** O(1); no recorren el historial.

## Plan de optimización prioritario

La optimización prioritaria ya está implementada: `comprasPorCliente` recorre
una vez y cuenta con Map; `clientesRecurrentesMap` selecciona los conteos
mayores que uno. Esto cambia el trabajo esperado de la búsqueda de pares y
`includes` a dos recorridos lineales. El costo es memoria adicional O(d) para
guardar el conteo de cada cliente distinto y O(u) para la lista devuelta.

## Comparación del reporte v0.1 y v1.0

`node src/medir_reportes.js` toma la mediana de cinco ejecuciones por tamaño.
Cada repetición genera el historial aleatorio y calcula las secciones de cada
versión; para v1.0 también construye el informe con la salida de consola
silenciada durante la medición. v0.1 representa las secciones iniciales
(resumen, ciudades, productos, top y resumen diario); v1.0 añade los análisis
de clientes, campaña y semana. Esta comparación mide preparación y análisis,
no solo una función aislada. Entorno: Node.js v26.13.0, Linux x64.

| Ventas | Reporte v0.1 (ms) | Reporte v1.0 (ms) |
| ---: | ---: | ---: |
| 10.000 | 6,74 | 10,82 |
| 100.000 | 61,93 | 101,29 |

La versión final tarda más porque calcula más indicadores; aun así, el informe
de 100.000 ventas tomó 101,29 ms en la mediana registrada, muy por debajo de
cinco segundos. El crecimiento observado entre 10.000 y 100.000 fue cercano a
10 veces para ambas versiones, compatible con los recorridos lineales de sus
funciones de ventas. Los datos son aleatorios y los tiempos dependen del equipo;
se reproducen con `node src/medir_reportes.js`.

## Complejidad espacial de las funciones de producción

| Función | Tiempo | Espacio adicional | Motivo |
| --- | --- | --- | --- |
| `totalPorCiudad` | O(n + c) esperado | O(c) | Diccionario de totales por ciudad normalizada. |
| `unidadesPorProducto` | O(n + p) | O(p) | Diccionario con unidades por producto. |
| `topProductosPorValor` | O(n + p log p) | O(p) | Agrupa y ordena los p productos, no las n ventas. |
| `clientesRecurrentes` | O(n + d) esperado | O(d + u) | Map de compras y lista de clientes recurrentes. |
| `productoEstrellaPorCiudad` | O(n + g) esperado | O(g + c) | Frecuencias Map por ciudad y producto. |
| `comboRegaloOptimizado` | O(m) esperado | O(m) | Guarda precios visitados para buscar complementos. |
| `primerClienteUnico` | O(n + d) esperado | O(d) | Map de frecuencias y segundo recorrido en orden. |
| `mejorSemana` | O(n) | O(1) | Ventana deslizante, sin arreglos intermedios. |
| `ventasDelDia` | O(n) | O(k), peor O(n) | Filtra una fecha y devuelve solo coincidencias. |

El reporte final no ejecuta las implementaciones cuadráticas de referencia
(`clientesRecurrentesOriginal`, `comboRegalo` ni `mejorSemanaBruta`).
`parMasCercano` tampoco se usa en las secciones finales del informe; si se
invoca por separado, ordenar una copia cuesta O(m log m) tiempo y O(m) espacio.
