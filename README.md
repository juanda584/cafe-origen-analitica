# Café Origen: motor de analítica v1.0

Motor de consola para analizar el historial de ventas de Café Origen. Resume
ventas, agrupa ciudades y productos, identifica clientes y productos relevantes,
y responde análisis de campaña, presupuesto y mejor semana. Las búsquedas sobre
ventas usan recorridos lineales o estructuras `Map`; los ordenamientos se hacen
solo sobre catálogos o grupos de productos.

## Requisitos

- Node.js 18 o posterior.
- No requiere paquetes externos.

## Ejecutar

Desde la raíz del repositorio:

```bash
node src/reporte.js          # historial real de 12 ventas (Día 1)
node src/reporte.js 100000   # informe con 100.000 ventas generadas
node src/verificar.js        # comprobaciones de equivalencia y casos borde
node src/medir_reportes.js   # comparación de tiempos v0.1 y v1.0
```

El reporte muestra resumen general, ventas por ciudad, unidades por producto,
top 3 por dinero, clientes recurrentes, producto estrella por ciudad, combo de
regalo de $87.000, primer cliente con una compra, mejor semana de septiembre y
actividad diaria de referencia. Los valores se presentan en pesos colombianos.
Si se indica un tamaño, el generador crea ventas con la estructura del historial.
Sin argumento se carga el conjunto real de `src/datos.js`.

## Preguntas que responde

- ¿Cuánto se vendió, cuántas unidades se movieron y cuál fue el ticket promedio?
- ¿Cuánto vendió cada ciudad y cuántas unidades generó cada producto?
- ¿Qué tres productos generaron más dinero?
- ¿Qué clientes compraron más de una vez y cuál producto aparece más por ciudad?
- ¿Qué dos productos suman $87.000 y quién fue el primer cliente de una compra?
- ¿Cuál fue la mejor ventana de siete días de los totales diarios de septiembre?

## Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| `src/datos.js` | Historial real de prueba del Día 1. |
| `src/analitica.js` | Indicadores, agrupaciones, búsquedas optimizadas y rankings. |
| `src/catalogo.js` | Productos y precios del catálogo de campaña. |
| `src/ventas_diarias.js` | Totales diarios de septiembre para el análisis semanal. |
| `src/generador.js` | Generación de historiales de tamaño configurable. |
| `src/reporte.js` | Reporte final de consola y carga por parámetro. |
| `src/verificar.js` | Verificaciones de resultados, casos borde y equivalencias. |
| `src/medir_reportes.js` | Medición comparativa de la línea base v0.1 y v1.0. |
| `RENDIMIENTO.md` | Complejidad temporal/espacial y evidencia de medición. |
| `bitacora.md` | Proceso, trazas, depuración, decisiones y cierre de los retos. |

Otros scripts `src/medir_*.js` reproducen mediciones específicas de los retos.
Consulta `bitacora.md` para el método de resolución y los casos borde, y
`RENDIMIENTO.md` para el análisis de complejidad y las limitaciones de las
mediciones, que varían según el equipo.
