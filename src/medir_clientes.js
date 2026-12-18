const analitica = require("./analitica.js");
const { generarVentas } = require("./generador.js");

const tamanos = [1000, 10000, 100000];
const REPETICIONES = 3;
const resultados = [];

function ordenar(clientes) {
  return [...clientes].sort();
}

function mediana(numeros) {
  const ordenados = [...numeros].sort((a, b) => a - b);
  return ordenados[Math.floor(ordenados.length / 2)];
}

function medir(nombre, n, ventas, fn) {
  fn(ventas); // calentamiento fuera del tiempo registrado
  const tiempos = [];
  let clientes;
  const etiqueta = `${nombre} n=${n}, ${REPETICIONES} ejecuciones`;
  console.time(etiqueta);

  for (let i = 0; i < REPETICIONES; i += 1) {
    const inicio = process.hrtime.bigint();
    clientes = fn(ventas);
    tiempos.push(Number(process.hrtime.bigint() - inicio) / 1e6);
  }

  console.timeEnd(etiqueta);
  resultados.push({
    n,
    version: nombre,
    recurrentes: clientes.length,
    medianaMs: Number(mediana(tiempos).toFixed(3))
  });
  return clientes;
}

for (const n of tamanos) {
  const ventas = generarVentas(n);
  let resultadoOriginal;

  if (n <= 10000) {
    resultadoOriginal = medir("Original", n, ventas, analitica.clientesRecurrentesOriginal);
  }

  const resultadoSet = medir("Set", n, ventas, analitica.clientesRecurrentesSet);
  const resultadoMap = medir("Map", n, ventas, analitica.clientesRecurrentesMap);

  if (JSON.stringify(ordenar(resultadoSet)) !== JSON.stringify(ordenar(resultadoMap))) {
    throw new Error(`Las versiones Set y Map no coinciden para n=${n}`);
  }

  if (resultadoOriginal) {
    const esperado = ordenar(resultadoOriginal);
    if (JSON.stringify(esperado) !== JSON.stringify(ordenar(resultadoSet))) {
      throw new Error(`La versión Set no coincide para n=${n}`);
    }
    if (JSON.stringify(esperado) !== JSON.stringify(ordenar(resultadoMap))) {
      throw new Error(`La versión Map no coincide para n=${n}`);
    }
  }
}

console.log("Tiempos por ejecución (mediana); resultados ordenados antes de comparar.");
console.table(resultados);
