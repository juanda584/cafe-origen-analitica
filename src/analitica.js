function valorVenta(venta) {
  return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
  let total = 0;

  for (const venta of ventas) {
    total += valorVenta(venta);
  }

  return total;
}

function unidadesVendidas(ventas) {
  let unidades = 0;

  for (const venta of ventas) {
    unidades += venta.cantidad;
  }

  return unidades;
}

function ventaMayor(ventas) {
  let mayor = null;

  for (const venta of ventas) {
    if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
      mayor = venta;
    }
  }

  return mayor;
}

function ticketPromedio(ventas) {
  let total = 0;
  let ventasValidas = 0;

  for (const venta of ventas) {
    if (venta.cantidad > 0) {
      total += valorVenta(venta);
      ventasValidas += 1;
    }
  }

  if (ventasValidas === 0) {
    return 0;
  }

  return total / ventasValidas;
}

function ventasDelDia(ventas, fecha) {
  return ventas.filter((venta) => venta.fecha === fecha);
}

function clientesRecurrentesOriginal(ventas) {
  const recurrentes = [];

  for (let i = 0; i < ventas.length; i += 1) {
    for (let j = i + 1; j < ventas.length; j += 1) {
      if (
        ventas[i].cliente === ventas[j].cliente &&
        !recurrentes.includes(ventas[i].cliente)
      ) {
        recurrentes.push(ventas[i].cliente);
      }
    }
  }

  return recurrentes;
}

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentesSet = new Set();
  const recurrentes = [];

  for (const venta of ventas) {
    const cliente = venta.cliente;
    if (vistos.has(cliente)) {
      if (!recurrentesSet.has(cliente)) {
        recurrentesSet.add(cliente);
        recurrentes.push(cliente);
      }
    } else {
      vistos.add(cliente);
    }
  }

  return recurrentes;
}

function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    const cliente = venta.cliente;
    compras.set(cliente, (compras.get(cliente) || 0) + 1);
  }

  return compras;
}

function clientesRecurrentesMap(ventas) {
  const compras = comprasPorCliente(ventas);
  const recurrentes = [];

  for (const [cliente, cantidad] of compras) {
    if (cantidad > 1) recurrentes.push(cliente);
  }

  return recurrentes;
}

function clientesRecurrentes(ventas) {
  return clientesRecurrentesMap(ventas);
}

function ventasPorCiudad(ventas, ciudad) {
  let total = 0;
  const ciudadBuscada = ciudad.trim().toLowerCase();

  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

// Versiones con métodos de arreglo: cada una reemplaza el ciclo equivalente.
function totalVendidoM(ventas) {
  return ventas.map(valorVenta).reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
  return ventas.map((venta) => venta.cantidad).reduce((total, unidades) => total + unidades, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .filter((venta) => venta.ciudad.trim().toLowerCase() === ciudadBuscada)
    .map(valorVenta)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadCadena(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();

  return ventas
    .map((venta) => ({
      ciudad: venta.ciudad.trim().toLowerCase(),
      valor: valorVenta(venta)
    }))
    .filter((venta) => venta.ciudad === ciudadBuscada)
    .map((venta) => venta.valor)
    .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
  const ciudadBuscada = ciudad.trim().toLowerCase();
  let total = 0;

  for (const venta of ventas) {
    if (venta.ciudad.trim().toLowerCase() === ciudadBuscada) {
      total += valorVenta(venta);
    }
  }

  return total;
}

function totalPorCiudad(ventas) {
  const grupos = ventas.reduce((totales, venta) => {
    const ciudadNormalizada = venta.ciudad.trim().toLowerCase();
    const ciudadVisible = venta.ciudad.trim();

    if (!Object.hasOwn(totales, ciudadNormalizada)) {
      totales[ciudadNormalizada] = { ciudad: ciudadVisible, total: 0 };
    }
    totales[ciudadNormalizada].total += valorVenta(venta);
    return totales;
  }, {});

  return Object.values(grupos).reduce((totales, grupo) => {
    totales[grupo.ciudad] = grupo.total;
    return totales;
  }, {});
}

function totalVendidoInstrumentado(ventas, contador) {
  let total = 0;
  for (const venta of ventas) {
    contador.operaciones += 1; // visita del elemento
    total += valorVenta(venta);
  }
  return total;
}

function ventaMayorInstrumentada(ventas, contador) {
  let mayor = null;
  for (const venta of ventas) {
    contador.operaciones += 1; // visita del elemento
    contador.operaciones += 1; // comparación mayor === null
    if (mayor === null) {
      mayor = venta;
    } else {
      contador.operaciones += 1; // comparación entre valores de venta
      if (valorVenta(venta) > valorVenta(mayor)) mayor = venta;
    }
  }
  return mayor;
}

function totalPorCiudadInstrumentado(ventas, contador) {
  const grupos = [];
  for (const venta of ventas) {
    contador.operaciones += 1; // visita del elemento
    const clave = venta.ciudad.trim().toLowerCase();
    let grupoEncontrado = null;

    // Búsqueda lineal en los grupos existentes: en el peor caso puede
    // comparar cada venta con todos los grupos ya creados.
    for (const grupo of grupos) {
      contador.operaciones += 1; // comparación de ciudades
      if (grupo.clave === clave) {
        grupoEncontrado = grupo;
        break;
      }
    }

    if (grupoEncontrado === null) {
      grupoEncontrado = { clave, ciudad: venta.ciudad.trim(), total: 0 };
      grupos.push(grupoEncontrado);
    }
    grupoEncontrado.total += valorVenta(venta);
  }

  return grupos.reduce((resultado, grupo) => {
    contador.operaciones += 1; // visita del grupo al formar el resultado
    resultado[grupo.ciudad] = grupo.total;
    return resultado;
  }, {});
}

function primeraVenta(ventas, contador) {
  contador.operaciones += 1; // acceso al primer elemento
  return ventas[0] || null;
}

function unidadesPorProducto(ventas) {
  const grupos = ventas.reduce((totales, venta) => {
    totales[venta.producto] = (totales[venta.producto] || 0) + venta.cantidad;
    return totales;
  }, {});

  return Object.fromEntries(
    Object.entries(grupos).map(([producto, unidades]) => [producto, unidades])
  );
}

function topProductosPorValor(ventas, k) {
  const totales = ventas.reduce((grupos, venta) => {
    grupos[venta.producto] = (grupos[venta.producto] || 0) + valorVenta(venta);
    return grupos;
  }, {});

  return Object.entries(totales)
    .map(([producto, total]) => ({ producto, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, k);
}

function comboRegalo(catalogo, valor) {
  for (let i = 0; i < catalogo.length; i += 1) {
    for (let j = i + 1; j < catalogo.length; j += 1) {
      if (
        catalogo[i].producto !== catalogo[j].producto &&
        catalogo[i].precio + catalogo[j].precio === valor
      ) {
        return [catalogo[i], catalogo[j]];
      }
    }
  }

  return null;
}

function comboRegaloOptimizado(catalogo, valor) {
  const productosPorPrecio = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;
    if (productosPorPrecio.has(complemento)) {
      const productoAnterior = productosPorPrecio.get(complemento);
      if (productoAnterior.producto !== producto.producto) {
        return [productoAnterior, producto];
      }
    }
    productosPorPrecio.set(producto.precio, producto);
  }

  return null;
}

function productoEstrellaPorCiudad(ventas) {
  const grupos = new Map();

  for (const venta of ventas) {
    const ciudadVisible = venta.ciudad.trim();
    const claveCiudad = ciudadVisible.toLowerCase();
    let grupo = grupos.get(claveCiudad);

    if (!grupo) {
      grupo = { ciudad: ciudadVisible, productos: new Map() };
      grupos.set(claveCiudad, grupo);
    }

    const apariciones = grupo.productos.get(venta.producto) || 0;
    grupo.productos.set(venta.producto, apariciones + 1);
  }

  const estrellas = {};
  for (const grupo of grupos.values()) {
    let productoEstrella = null;
    let maxApariciones = 0;

    for (const [producto, apariciones] of grupo.productos) {
      if (apariciones > maxApariciones) {
        productoEstrella = producto;
        maxApariciones = apariciones;
      }
    }

    estrellas[grupo.ciudad] = productoEstrella;
  }

  return estrellas;
}

function primerClienteUnico(ventas) {
  const compras = new Map();

  for (const venta of ventas) {
    const cantidad = compras.get(venta.cliente) || 0;
    compras.set(venta.cliente, cantidad + 1);
  }

  for (const venta of ventas) {
    if (compras.get(venta.cliente) === 1) return venta.cliente;
  }

  return null;
}

function mejorSemanaBruta(dias, k) {
  if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;

  let mejorTotal = -Infinity;
  let mejorInicio = 0;

  for (let inicio = 0; inicio <= dias.length - k; inicio += 1) {
    let total = 0;
    for (let desplazamiento = 0; desplazamiento < k; desplazamiento += 1) {
      total += dias[inicio + desplazamiento];
    }
    if (total > mejorTotal) {
      mejorTotal = total;
      mejorInicio = inicio;
    }
  }

  return { diaInicio: mejorInicio + 1, total: mejorTotal };
}

function mejorSemana(dias, k) {
  if (!Number.isInteger(k) || k < 1 || k > dias.length) return null;

  let total = 0;
  for (let i = 0; i < k; i += 1) total += dias[i];

  let mejorTotal = total;
  let mejorInicio = 0;

  for (let fin = k; fin < dias.length; fin += 1) {
    total += dias[fin] - dias[fin - k];
    if (total > mejorTotal) {
      mejorTotal = total;
      mejorInicio = fin - k + 1;
    }
  }

  return { diaInicio: mejorInicio + 1, total: mejorTotal };
}

function parMasCercano(precios, presupuesto) {
  if (!Array.isArray(precios) || precios.length < 2 || !Number.isFinite(presupuesto)) {
    return null;
  }

  const ordenados = [...precios].sort((a, b) => a - b);
  let izquierda = 0;
  let derecha = ordenados.length - 1;
  let mejorSuma = -Infinity;
  let mejorPar = null;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda] + ordenados[derecha];

    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = [ordenados[izquierda], ordenados[derecha]];
      }
      izquierda += 1;
    } else {
      derecha -= 1;
    }
  }

  return mejorPar;
}

module.exports = {
  valorVenta,
  totalVendido,
  unidadesVendidas,
  ventaMayor,
  ticketPromedio,
  ventasDelDia,
  clientesRecurrentes,
  clientesRecurrentesOriginal,
  clientesRecurrentesSet,
  comprasPorCliente,
  clientesRecurrentesMap,
  ventasPorCiudad,
  totalVendidoM,
  unidadesVendidasM,
  ventasPorCiudadM,
  totalCiudadCadena,
  totalCiudadUnaPasada,
  totalPorCiudad,
  totalVendidoInstrumentado,
  ventaMayorInstrumentada,
  totalPorCiudadInstrumentado,
  primeraVenta,
  unidadesPorProducto,
  topProductosPorValor,
  comboRegalo,
  comboRegaloOptimizado,
  productoEstrellaPorCiudad,
  primerClienteUnico,
  mejorSemanaBruta,
  mejorSemana,
  parMasCercano
};
