const analitica = require("./analitica.js");
const { generarVentas } = require("./generador.js");

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const contadorTotal = { operaciones: 0 };
  const contadorMayor = { operaciones: 0 };
  const contadorCiudad = { operaciones: 0 };
  const contadorConstante = { operaciones: 0 };

  analitica.totalVendidoInstrumentado(ventas, contadorTotal);
  analitica.ventaMayorInstrumentada(ventas, contadorMayor);
  analitica.totalPorCiudadInstrumentado(ventas, contadorCiudad);
  analitica.primeraVenta(ventas, contadorConstante);

  resultados.push({
    n,
    totalVendido: contadorTotal.operaciones,
    ventaMayor: contadorMayor.operaciones,
    totalPorCiudad: contadorCiudad.operaciones,
    primeraVenta: contadorConstante.operaciones
  });
}

console.table(resultados);
