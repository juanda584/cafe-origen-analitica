const ventas = require("./datos.js");
const analitica = require("./analitica.js");
const { generarVentas } = require("./generador.js");

function totalVendidoCiclo(ventas) {
  let total = 0;
  for (const venta of ventas) total += analitica.valorVenta(venta);
  return total;
}

function unidadesVendidasCiclo(ventas) {
  let unidades = 0;
  for (const venta of ventas) unidades += venta.cantidad;
  return unidades;
}

function ventasPorCiudadCiclo(ventas, ciudad) {
  let total = 0;
  const buscada = ciudad.trim().toLowerCase();
  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === buscada) {
      total += analitica.valorVenta(venta);
    }
  }
  return total;
}

function comparar(nombre, resultadoCiclo, resultadoMetodo) {
  const iguales = JSON.stringify(resultadoCiclo) === JSON.stringify(resultadoMetodo);
  console.log(`${nombre}: ${iguales ? "OK" : "DIFERENTE"}`);
  if (!iguales) {
    console.log("  ciclo:", resultadoCiclo);
    console.log("  método:", resultadoMetodo);
  }
}

const original = JSON.stringify(ventas);
comparar("totalVendido", totalVendidoCiclo(ventas), analitica.totalVendidoM(ventas));
comparar("unidadesVendidas", unidadesVendidasCiclo(ventas), analitica.unidadesVendidasM(ventas));
comparar(
  "ventasPorCiudad (Medellín)",
  ventasPorCiudadCiclo(ventas, "Medellín"),
  analitica.ventasPorCiudadM(ventas, "Medellín")
);
console.log(`orden original de ventas: ${JSON.stringify(ventas) === original ? "OK" : "DIFERENTE"}`);
console.log("totalPorCiudad:", analitica.totalPorCiudad(ventas));
console.log("unidadesPorProducto:", analitica.unidadesPorProducto(ventas));
console.log("top 3 productos por valor:", analitica.topProductosPorValor(ventas, 3));

const ventasGeneradas = generarVentas(10000);
const ciudadGenerada = "bogotá";
const totalCiudadCadena = analitica.totalCiudadCadena(ventasGeneradas, ciudadGenerada);
const totalCiudadUnaPasada = analitica.totalCiudadUnaPasada(ventasGeneradas, ciudadGenerada);
if (totalCiudadCadena !== totalCiudadUnaPasada) {
  throw new Error("Las dos versiones de totalCiudad dieron resultados distintos");
}
console.log("totalCiudad con 10.000 ventas: OK");
