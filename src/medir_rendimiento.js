const analitica = require("./analitica.js");
const catalogo = require("./catalogo.js");
const { generarVentas } = require("./generador.js");

const N = 10000;
const ventas = generarVentas(N);
const ciudad = ventas[0].ciudad;
const resultados = [];

function mediana(numeros) {
  const ordenados = [...numeros].sort((a, b) => a - b);
  return ordenados[Math.floor(ordenados.length / 2)];
}

function medir(nombre, ejecutar, repeticiones = 5, tamano = N) {
  const tiempos = [];
  let salida;

  for (let i = 0; i < repeticiones; i += 1) {
    const inicio = process.hrtime.bigint();
    salida = ejecutar();
    tiempos.push(Number(process.hrtime.bigint() - inicio) / 1e6);
  }

  resultados.push({
    funcion: nombre,
    n: tamano,
    medianaMs: Number(mediana(tiempos).toFixed(4)),
    repeticiones
  });
  return salida;
}

medir("valorVenta (10.000 llamadas)", () => {
  let total = 0;
  for (const venta of ventas) total += analitica.valorVenta(venta);
  return total;
});
medir("totalVendido", () => analitica.totalVendido(ventas));
medir("unidadesVendidas", () => analitica.unidadesVendidas(ventas));
medir("ventaMayor", () => analitica.ventaMayor(ventas));
medir("ticketPromedio", () => analitica.ticketPromedio(ventas));
medir("ventasDelDia", () => analitica.ventasDelDia(ventas, ventas[0].fecha));
medir("clientesRecurrentesOriginal", () => analitica.clientesRecurrentesOriginal(ventas), 1);
medir("clientesRecurrentesSet", () => analitica.clientesRecurrentesSet(ventas));
medir("comprasPorCliente", () => analitica.comprasPorCliente(ventas));
medir("clientesRecurrentesMap", () => analitica.clientesRecurrentesMap(ventas));
medir("clientesRecurrentes (producción)", () => analitica.clientesRecurrentes(ventas));
medir("ventasPorCiudad", () => analitica.ventasPorCiudad(ventas, ciudad));
medir("totalVendidoM", () => analitica.totalVendidoM(ventas));
medir("unidadesVendidasM", () => analitica.unidadesVendidasM(ventas));
medir("ventasPorCiudadM", () => analitica.ventasPorCiudadM(ventas, ciudad));
medir("totalPorCiudad", () => analitica.totalPorCiudad(ventas));
medir("totalCiudadCadena", () => analitica.totalCiudadCadena(ventas, ciudad));
medir("totalCiudadUnaPasada", () => analitica.totalCiudadUnaPasada(ventas, ciudad));
medir("totalVendidoInstrumentado", () => analitica.totalVendidoInstrumentado(ventas, { operaciones: 0 }));
medir("ventaMayorInstrumentada", () => analitica.ventaMayorInstrumentada(ventas, { operaciones: 0 }));
medir("totalPorCiudadInstrumentado", () => analitica.totalPorCiudadInstrumentado(ventas, { operaciones: 0 }));
medir("primeraVenta", () => analitica.primeraVenta(ventas, { operaciones: 0 }));
medir("unidadesPorProducto", () => analitica.unidadesPorProducto(ventas));
medir("topProductosPorValor", () => analitica.topProductosPorValor(ventas, 3));
medir("comboRegalo", () => analitica.comboRegalo(catalogo, 87000), 5, catalogo.length);
medir("comboRegaloOptimizado", () => analitica.comboRegaloOptimizado(catalogo, 87000), 5, catalogo.length);
medir("productoEstrellaPorCiudad", () => analitica.productoEstrellaPorCiudad(ventas));
medir("primerClienteUnico", () => analitica.primerClienteUnico(ventas));

console.log(`Mediciones con ${N.toLocaleString("es-CO")} ventas (combos con catálogo de ${catalogo.length}); tiempos en ms (mediana).`);
console.table(resultados);
