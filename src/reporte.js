const ventas = require("./datos.js");
const analitica = require("./analitica.js");

const SEPARADOR = "=".repeat(72);
const ANCHO_ETIQUETA = 38;

function pesos(valor) {
  return `$${valor.toLocaleString("es-CO", { maximumFractionDigits: 0 })}`;
}

function fila(etiqueta, valor) {
  console.log(`${etiqueta.padEnd(ANCHO_ETIQUETA)} ${valor}`);
}

function titulo(texto) {
  console.log(`\n${texto}`);
  console.log("-".repeat(ANCHO_ETIQUETA + 20));
}

function resumenDia(fecha) {
  const delDia = analitica.ventasDelDia(ventas, fecha);
  const total = analitica.totalVendido(delDia);
  const unidades = analitica.unidadesVendidas(delDia);
  const ticket = analitica.ticketPromedio(delDia);

  fila(`${fecha} — registros`, delDia.length);
  fila("Unidades vendidas", unidades);
  fila("Total vendido", pesos(total));
  fila("Ticket promedio", pesos(ticket));
}

console.log(SEPARADOR);
console.log("CAFÉ ORIGEN | REPORTE DE VENTAS".padStart(52));
console.log(SEPARADOR);

titulo("1. Resumen general");
fila("Registros de venta", ventas.length);
fila("Unidades vendidas", analitica.unidadesVendidas(ventas));
fila("Total vendido", pesos(analitica.totalVendido(ventas)));
fila("Ticket promedio (ventas válidas)", pesos(analitica.ticketPromedio(ventas)));
const mayor = analitica.ventaMayor(ventas);
fila("Venta de mayor valor", mayor ? `${mayor.producto} (${pesos(analitica.valorVenta(mayor))})` : "Sin ventas");

titulo("2. Ventas por ciudad");
const ciudades = analitica.totalPorCiudad(ventas);
for (const [ciudad, total] of Object.entries(ciudades)) fila(ciudad, pesos(total));

titulo("3. Unidades por producto");
const productos = analitica.unidadesPorProducto(ventas);
for (const [producto, unidades] of Object.entries(productos)) {
  fila(producto, `${unidades} ${unidades === 1 ? "unidad" : "unidades"}`);
}

titulo("4. Top 3 productos por valor generado");
analitica.topProductosPorValor(ventas, 3).forEach((producto, indice) => {
  fila(`${indice + 1}. ${producto.producto}`, pesos(producto.total));
});

titulo("5. Resumen diario");
resumenDia("2026-09-01");
resumenDia("2026-09-07");
console.log(`\n${SEPARADOR}`);
