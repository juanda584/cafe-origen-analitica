const datosDia1 = require("./datos.js");
const analitica = require("./analitica.js");
const catalogo = require("./catalogo.js");
const ventasDiarias = require("./ventas_diarias.js");
const { generarVentas } = require("./generador.js");

const ANCHO = 44;
const SEPARADOR = "=".repeat(ANCHO + 20);
const fechaSinVentas = "2026-09-07";

function pesos(valor) {
  return `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 0 })}`;
}

function fila(etiqueta, valor) {
  console.log(`${etiqueta.padEnd(ANCHO)} ${valor}`);
}

function titulo(texto) {
  console.log(`\n${texto}`);
  console.log("-".repeat(ANCHO + 20));
}

function generarReporte(ventas) {
  const totalPorCiudad = analitica.totalPorCiudad(ventas);
  const unidadesPorProducto = analitica.unidadesPorProducto(ventas);
  const topProductos = analitica.topProductosPorValor(ventas, 3);
  const combo = analitica.comboRegaloOptimizado(catalogo, 87000);
  const ventaUnicaDia = analitica.ventasDelDia(ventas, fechaSinVentas);

  return {
    ventas: ventas.length,
    unidades: analitica.unidadesVendidas(ventas),
    total: analitica.totalVendido(ventas),
    ticket: analitica.ticketPromedio(ventas),
    mayor: analitica.ventaMayor(ventas),
    totalPorCiudad,
    unidadesPorProducto,
    topProductos,
    clientesRecurrentes: analitica.clientesRecurrentes(ventas),
    estrellas: analitica.productoEstrellaPorCiudad(ventas),
    combo,
    primerClienteUnico: analitica.primerClienteUnico(ventas),
    semana: analitica.mejorSemana(ventasDiarias, 7),
    diaConVentas: analitica.ventasDelDia(ventas, ventas.length ? ventas[0].fecha : "2026-09-01"),
    fechaConVentas: ventas.length ? ventas[0].fecha : "2026-09-01",
    diaSinVentas: ventaUnicaDia
  };
}

function imprimirReporte(reporte, cantidadGenerada) {
  console.log(SEPARADOR);
  console.log("CAFÉ ORIGEN | MOTOR DE ANALÍTICA v1.0");
  console.log(cantidadGenerada === null ? "Datos reales del Día 1" : `${cantidadGenerada.toLocaleString("es-CO")} ventas generadas`);
  console.log(SEPARADOR);

  titulo("1. Resumen general");
  fila("Registros de venta", reporte.ventas);
  fila("Unidades vendidas", reporte.unidades);
  fila("Total vendido", pesos(reporte.total));
  fila("Ticket promedio", pesos(reporte.ticket));
  fila("Venta de mayor valor", reporte.mayor ? `${reporte.mayor.producto} (${pesos(analitica.valorVenta(reporte.mayor))})` : "Sin ventas");

  titulo("2. Ventas por ciudad");
  for (const [ciudad, total] of Object.entries(reporte.totalPorCiudad)) fila(ciudad, pesos(total));

  titulo("3. Unidades por producto");
  for (const [producto, unidades] of Object.entries(reporte.unidadesPorProducto)) {
    fila(producto, `${unidades} ${unidades === 1 ? "unidad" : "unidades"}`);
  }

  titulo("4. Top 3 productos por valor generado");
  reporte.topProductos.forEach((producto, indice) => fila(`${indice + 1}. ${producto.producto}`, pesos(producto.total)));

  titulo("5. Clientes recurrentes");
  fila("Cantidad de clientes", reporte.clientesRecurrentes.length);
  fila("Muestra", reporte.clientesRecurrentes.length ? `${reporte.clientesRecurrentes.slice(0, 5).join(", ")}${reporte.clientesRecurrentes.length > 5 ? ", …" : ""}` : "Ninguno");

  titulo("6. Producto estrella por ciudad");
  for (const [ciudad, producto] of Object.entries(reporte.estrellas)) fila(ciudad, producto);

  titulo("7. Combo de regalo sugerido ($87.000)");
  fila("Productos", reporte.combo ? reporte.combo.map((producto) => producto.producto).join(" + ") : "Sin combinación");

  titulo("8. Cliente para cupón de regreso");
  fila("Primer cliente con una compra", reporte.primerClienteUnico || "No hay cliente único");

  titulo("9. Mejor semana (septiembre, 7 días consecutivos)");
  fila("Día de inicio", reporte.semana ? reporte.semana.diaInicio : "Sin datos suficientes");
  fila("Total de la semana", reporte.semana ? pesos(reporte.semana.total * 1000) : pesos(0));

  titulo("10. Actividad diaria de referencia");
  fila(reporte.fechaConVentas, `${reporte.diaConVentas.length} registros`);
  fila(fechaSinVentas, `${reporte.diaSinVentas.length} registros; total ${pesos(analitica.totalVendido(reporte.diaSinVentas))}`);
  console.log(`\n${SEPARADOR}`);
}

function datosReporteV01(ventas) {
  // Línea base: indicadores y secciones del primer reporte entregado.
  const ciudades = analitica.totalPorCiudad(ventas);
  const productos = analitica.unidadesPorProducto(ventas);
  const top = analitica.topProductosPorValor(ventas, 3);
  const dia = analitica.ventasDelDia(ventas, "2026-09-01");
  const vacio = analitica.ventasDelDia(ventas, fechaSinVentas);
  return [
    analitica.unidadesVendidas(ventas), analitica.totalVendido(ventas),
    analitica.ticketPromedio(ventas), analitica.ventaMayor(ventas), ciudades,
    productos, top, analitica.unidadesVendidas(dia), analitica.totalVendido(dia),
    analitica.ticketPromedio(dia), analitica.unidadesVendidas(vacio),
    analitica.totalVendido(vacio), analitica.ticketPromedio(vacio)
  ];
}

function imprimirReporteV01(ventas) {
  const datos = datosReporteV01(ventas);
  const ciudades = datos[4];
  const productos = datos[5];
  const top = datos[6];
  console.log(SEPARADOR);
  console.log("CAFÉ ORIGEN | REPORTE DE VENTAS v0.1");
  console.log(SEPARADOR);
  titulo("1. Resumen general");
  fila("Registros de venta", ventas.length);
  fila("Unidades vendidas", datos[0]);
  fila("Total vendido", pesos(datos[1]));
  fila("Ticket promedio", pesos(datos[2]));
  fila("Venta de mayor valor", datos[3] ? `${datos[3].producto} (${pesos(analitica.valorVenta(datos[3]))})` : "Sin ventas");
  titulo("2. Ventas por ciudad");
  for (const [ciudad, total] of Object.entries(ciudades)) fila(ciudad, pesos(total));
  titulo("3. Unidades por producto");
  for (const [producto, unidades] of Object.entries(productos)) fila(producto, `${unidades} unidades`);
  titulo("4. Top 3 productos por valor generado");
  top.forEach((producto, indice) => fila(`${indice + 1}. ${producto.producto}`, pesos(producto.total)));
  titulo("5. Resumen diario");
  fila("2026-09-01", `${datos[7]} registros; ${pesos(datos[8])}; ticket ${pesos(datos[9])}`);
  fila(fechaSinVentas, `${ventas.length ? "fecha de referencia" : "sin ventas"}; ${datos[10]} registros; ${pesos(datos[11])}; ticket ${pesos(datos[12])}`);
  console.log(`\n${SEPARADOR}`);
}

function leerCantidad(argumento) {
  if (argumento === undefined) return null;
  if (!/^\d+$/.test(argumento) || Number(argumento) < 1) {
    throw new Error("Indica una cantidad entera positiva de ventas, por ejemplo: node src/reporte.js 100000");
  }
  return Number(argumento);
}

if (require.main === module) {
  try {
    const cantidad = leerCantidad(process.argv[2]);
    const ventas = cantidad === null ? datosDia1 : generarVentas(cantidad);
    if (process.env.CAFE_REPORTE_VERSION === "0.1") {
      imprimirReporteV01(ventas);
    } else {
      imprimirReporte(generarReporte(ventas), cantidad);
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { generarReporte, imprimirReporte, datosReporteV01, imprimirReporteV01, leerCantidad };
