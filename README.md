# Café Origen: motor de analítica v0.2

Proyecto de práctica para analizar ventas de Café Origen con ciclos y métodos
de arreglos. Incluye indicadores, agrupaciones, ranking y un informe de
consola para negocio.

## Requisitos

- Node.js (CommonJS; no requiere instalar dependencias).

## Ejecutar el proyecto

Desde la carpeta raíz del repositorio:

```bash
node src/explorar.js
node src/verificar.js
node src/reporte.js
node src/medir.js
node src/medir_recurrentes.js
node src/medir_rendimiento.js
node src/medir_clientes.js
node src/medir_ventana_punteros.js
```

`reporte.js` presenta el resumen general, ventas por ciudad, unidades por
producto, top 3 por valor y el resumen para un día con ventas y otro sin ventas.
Los valores monetarios se muestran en pesos colombianos usando la configuración
regional `es-CO`.

`medir.js` genera datos de 100, 1.000, 10.000 y 100.000 ventas y presenta con
`console.table` el conteo de operaciones de tres funciones instrumentadas y una
función de acceso constante. Los datos generados conservan la estructura de
`datos.js` y el script no modifica el historial original.

`medir_recurrentes.js` mide con `console.time` la búsqueda cuadrática de
clientes recurrentes original para cinco tamaños de entrada.

`clientesRecurrentes` usa la versión optimizada con Map. `clientesRecurrentesSet`,
`comprasPorCliente` y `clientesRecurrentesMap` permiten comparar las alternativas;
`clientesRecurrentesOriginal` se conserva como referencia. `medir_clientes.js`
compara las tres versiones con el mismo arreglo y ordena sus resultados antes
de verificar la equivalencia.

`medir_rendimiento.js` mide las funciones del motor con 10.000 ventas y muestra
la mediana de cinco ejecuciones (una para la versión original de clientes
recurrentes); las funciones de regalo se miden con el catálogo de ocho
productos. El informe `RENDIMIENTO.md` documenta complejidad, evidencia,
proyecciones y riesgos.

`medir_ventana_punteros.js` compara la suma semanal por fuerza bruta y por
ventana deslizante con los datos de septiembre y 100.000 días generados; también
muestra el par de precios más cercano sin superar un presupuesto.

## Preguntas que responde el análisis

- ¿Cuánto se vendió en total y cuántas unidades se movieron?
- ¿Cuál fue el ticket promedio de las ventas con unidades mayores que cero?
- ¿Cuánto dinero corresponde a cada ciudad, agrupando variantes de mayúsculas?
- ¿Qué productos vendieron más unidades y cuáles generaron más dinero?
- ¿Qué actividad hubo en una fecha específica, incluso si no hubo ventas?
- ¿Qué dos productos suman el valor de una tarjeta regalo?
- ¿Cuál es el producto más frecuente por ciudad y quién fue el primer cliente
  con una sola compra?
- ¿Cuál fue la mejor ventana de siete días y qué par de precios cabe en un
  presupuesto?

Las funciones principales están en `src/analitica.js`; los datos de ejemplo,
en `src/datos.js`; el catálogo de regalo, en `src/catalogo.js`; el generador,
en `src/generador.js`; los totales diarios de septiembre, en
`src/ventas_diarias.js`. La bitácora documenta decisiones, casos especiales,
trazas, predicciones y resultados de medición.
