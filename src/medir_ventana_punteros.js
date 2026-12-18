const analitica = require("./analitica.js");
const catalogo = require("./catalogo.js");
const ventasDiarias = require("./ventas_diarias.js");

function medir(nombre, datos, k) {
  const etiqueta = `${nombre} n=${datos.length}`;
  console.time(etiqueta);
  const inicio = process.hrtime.bigint();
  const resultado = nombre === "mejorSemanaBruta"
    ? analitica.mejorSemanaBruta(datos, k)
    : analitica.mejorSemana(datos, k);
  const tiempoMs = Number(process.hrtime.bigint() - inicio) / 1e6;
  console.timeEnd(etiqueta);
  return { n: datos.length, funcion: nombre, diaInicio: resultado?.diaInicio, total: resultado?.total, tiempoMs: Number(tiempoMs.toFixed(3)) };
}

const resultados = [];
resultados.push(medir("mejorSemanaBruta", ventasDiarias, 7));
resultados.push(medir("mejorSemana", ventasDiarias, 7));

const diasGenerados = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
const bruto = medir("mejorSemanaBruta", diasGenerados, 7);
const ventana = medir("mejorSemana", diasGenerados, 7);
if (bruto.diaInicio !== ventana.diaInicio || bruto.total !== ventana.total) {
  throw new Error("Los algoritmos de semana no devuelven el mismo resultado");
}
resultados.push(bruto, ventana);

console.log("Mejor semana con k=7; totales de ejemplo en miles de pesos.");
console.table(resultados);

const precios = catalogo.map((producto) => producto.precio);
console.time("parMasCercano catálogo de 8 precios");
const inicioPar = process.hrtime.bigint();
const par = analitica.parMasCercano(precios, 100000);
const tiempoPar = Number(process.hrtime.bigint() - inicioPar) / 1e6;
console.timeEnd("parMasCercano catálogo de 8 precios");
console.log("Par máximo sin superar $100.000:", par, "suma:", par?.[0] + par?.[1], "tiempo ms:", Number(tiempoPar.toFixed(3)));
