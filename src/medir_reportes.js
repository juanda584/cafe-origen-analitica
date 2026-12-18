const { performance } = require("node:perf_hooks");
const { generarVentas } = require("./generador.js");
const { generarReporte, imprimirReporte, imprimirReporteV01 } = require("./reporte.js");

const tamanos = [10000, 100000];
const repeticiones = 5;

function mediana(valores) {
  const ordenados = [...valores].sort((a, b) => a - b);
  return ordenados[Math.floor(ordenados.length / 2)];
}

function medir(version, cantidad) {
  const tiempos = [];
  const registrar = console.log;
  console.log = () => {};
  try {
    for (let i = 0; i < repeticiones; i += 1) {
      const inicio = performance.now();
      const ventas = generarVentas(cantidad);
      if (version === "0.1") {
        imprimirReporteV01(ventas);
      } else {
        imprimirReporte(generarReporte(ventas), cantidad);
      }
      tiempos.push(performance.now() - inicio);
    }
  } finally {
    console.log = registrar;
  }
  return mediana(tiempos);
}

console.log(`Mediana de ${repeticiones} ejecuciones; incluye generación aleatoria, cálculos del informe y formato de salida (impresión silenciada).`);
console.table(tamanos.map((cantidad) => ({
  ventas: cantidad,
  "reporte v0.1 (ms)": Number(medir("0.1", cantidad).toFixed(2)),
  "reporte v1.0 (ms)": Number(medir("1.0", cantidad).toFixed(2))
})));
