const analitica = require("./analitica.js");
const { generarVentas } = require("./generador.js");

const tamanos = [1000, 2000, 4000, 8000, 16000];
const resultados = [];

for (const n of tamanos) {
  const ventas = generarVentas(n);
  const etiqueta = `clientesRecurrentesOriginal n=${n}`;
  console.time(etiqueta);
  const inicio = process.hrtime.bigint();
  const recurrentes = analitica.clientesRecurrentesOriginal(ventas);
  const milisegundos = Number(process.hrtime.bigint() - inicio) / 1e6;
  console.timeEnd(etiqueta);
  resultados.push({ n, clientesRecurrentes: recurrentes.length, tiempoMs: Number(milisegundos.toFixed(3)) });
}

console.table(resultados);
