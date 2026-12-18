const ventas = require("./datos.js");
const catalogo = require("./catalogo.js");
const ventasDiarias = require("./ventas_diarias.js");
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

function ordenarClientes(clientes) {
  return [...clientes].sort();
}

function verificarVersionesClientes(ventas, etiqueta) {
  const original = ordenarClientes(analitica.clientesRecurrentesOriginal(ventas));
  const conSet = ordenarClientes(analitica.clientesRecurrentesSet(ventas));
  const conMap = ordenarClientes(analitica.clientesRecurrentesMap(ventas));
  const produccion = ordenarClientes(analitica.clientesRecurrentes(ventas));

  if (
    JSON.stringify(original) !== JSON.stringify(conSet) ||
    JSON.stringify(original) !== JSON.stringify(conMap) ||
    JSON.stringify(original) !== JSON.stringify(produccion)
  ) {
    throw new Error(`Las versiones de clientes recurrentes no coinciden: ${etiqueta}`);
  }
  const conteos = analitica.comprasPorCliente(ventas);
  const totalContado = [...conteos.values()].reduce((total, cantidad) => total + cantidad, 0);
  if (totalContado !== ventas.length) {
    throw new Error(`El Map no contó todas las compras: ${etiqueta}`);
  }
  console.log(`clientes recurrentes (${etiqueta}): OK`);
  return original;
}

const clientesDia1 = verificarVersionesClientes(ventas, "Día 1");
if (JSON.stringify(clientesDia1) !== JSON.stringify(["C01", "C02", "C03"])) {
  throw new Error("El resultado esperado del Día 1 debe ser C01, C02 y C03");
}
verificarVersionesClientes(generarVentas(5000), "5.000 ventas generadas");

function nombresCombo(combo) {
  return combo ? combo.map((producto) => producto.producto) : null;
}

for (const valor of [87000, 61000, 99999]) {
  const fuerzaBruta = nombresCombo(analitica.comboRegalo(catalogo, valor));
  const optimizado = nombresCombo(analitica.comboRegaloOptimizado(catalogo, valor));
  if (JSON.stringify(fuerzaBruta) !== JSON.stringify(optimizado)) {
    throw new Error(`Las búsquedas de combo difieren para ${valor}`);
  }
}
if (JSON.stringify(nombresCombo(analitica.comboRegaloOptimizado(catalogo, 87000))) !==
    JSON.stringify(["Origen Huila 500 g", "Origen Sierra 500 g"])) {
  throw new Error("El combo de 87.000 debe ser Huila 500 g y Sierra 500 g");
}
if (JSON.stringify(nombresCombo(analitica.comboRegaloOptimizado(catalogo, 61000))) !==
    JSON.stringify(["Origen Nariño 250 g", "Taza de cerámica"])) {
  throw new Error("El combo de 61.000 debe ser Nariño 250 g y Taza de cerámica");
}
if (analitica.comboRegalo([], 0) !== null || analitica.comboRegaloOptimizado(catalogo, 99999) !== null) {
  throw new Error("Un catálogo vacío o sin combinación debe devolver null");
}
console.log("combos de regalo: OK");

const estrellasDia1 = analitica.productoEstrellaPorCiudad(ventas);
const estrellasEsperadas = {
  Medellín: "Origen Huila 500 g",
  Bogotá: "Origen Nariño 250 g",
  Cali: "Prensa francesa",
  Pereira: "Origen Huila 500 g"
};
if (JSON.stringify(estrellasDia1) !== JSON.stringify(estrellasEsperadas)) {
  throw new Error("Los productos estrella del Día 1 no coinciden");
}
if (analitica.productoEstrellaPorCiudad([]) &&
    Object.keys(analitica.productoEstrellaPorCiudad([])).length !== 0) {
  throw new Error("Sin ventas, las estrellas por ciudad deben ser un objeto vacío");
}
const empate = analitica.productoEstrellaPorCiudad([
  { ciudad: " Cali ", producto: "Producto A" },
  { ciudad: "Cali", producto: "Producto B" }
]);
if (empate.Cali !== "Producto A") throw new Error("El empate debe conservar el primer producto visto");
console.log("producto estrella por ciudad: OK");

if (analitica.primerClienteUnico(ventas) !== "C04") {
  throw new Error("El primer cliente único del Día 1 debe ser C04");
}
if (analitica.primerClienteUnico([]) !== null || analitica.primerClienteUnico([
  { cliente: "C01" }, { cliente: "C01" }
]) !== null) {
  throw new Error("Sin cliente único, se debe devolver null");
}
console.log("primer cliente único: OK");

const semanaBruta = analitica.mejorSemanaBruta(ventasDiarias, 7);
const semanaVentana = analitica.mejorSemana(ventasDiarias, 7);
if (JSON.stringify(semanaBruta) !== JSON.stringify(semanaVentana) ||
    JSON.stringify(semanaVentana) !== JSON.stringify({ diaInicio: 24, total: 3670 })) {
  throw new Error("La mejor semana de septiembre debe iniciar el día 24 y sumar 3670");
}
for (let inicio = 0; inicio < 3; inicio += 1) {
  const total = ventasDiarias.slice(inicio, inicio + 7).reduce((suma, dia) => suma + dia, 0);
  console.log(`ventana día ${inicio + 1}: ${total}`);
}
if (analitica.mejorSemana([], 1) !== null || analitica.mejorSemana(ventasDiarias, 31) !== null) {
  throw new Error("La ventana inválida debe devolver null");
}
const diasGenerados = Array.from({ length: 100000 }, () => Math.floor(Math.random() * 1000));
if (JSON.stringify(analitica.mejorSemanaBruta(diasGenerados, 7)) !==
    JSON.stringify(analitica.mejorSemana(diasGenerados, 7))) {
  throw new Error("La ventana bruta y la deslizante difieren con 100.000 días");
}
console.log("mejor semana (30 días y 100.000 generados): OK");

const preciosCatalogo = catalogo.map((producto) => producto.precio);
const copiaPrecios = [...preciosCatalogo];
const par100 = analitica.parMasCercano(preciosCatalogo, 100000);
const par140 = analitica.parMasCercano(preciosCatalogo, 140000);
if (JSON.stringify(par100) !== JSON.stringify([18000, 79000]) ||
    JSON.stringify(par140) !== JSON.stringify([45000, 95000]) ||
    analitica.parMasCercano(preciosCatalogo, 40000) !== null) {
  throw new Error("Los pares por presupuesto no coinciden con los resultados esperados");
}
if (JSON.stringify(preciosCatalogo) !== JSON.stringify(copiaPrecios)) {
  throw new Error("parMasCercano no debe ordenar el arreglo original");
}
if (analitica.parMasCercano([], 100000) !== null ||
    analitica.parMasCercano([10000], 100000) !== null) {
  throw new Error("Sin dos precios, parMasCercano debe devolver null");
}
console.log("par más cercano por presupuesto: OK");
