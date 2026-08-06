const fs = require('fs');
const path = require('path');

const RUTA_ARCHIVO = path.join(__dirname, '..', 'data', 'producto.txt');

// Asegura que la carpeta data/ exista
if (!fs.existsSync(path.join(__dirname, '..', 'data'))) {
  fs.mkdirSync(path.join(__dirname, '..', 'data'));
}

function obtenerTodos() {
  if (!fs.existsSync(RUTA_ARCHIVO)) return [];

  const lineas = fs.readFileSync(RUTA_ARCHIVO, 'utf-8')
    .split('\n')
    .filter(l => l.trim() !== '');

  return lineas.map(linea => {
    const [id, nombre, precio, stock] = linea.split(',');
    return {
      id: parseInt(id),
      nombre: nombre,
      precio: parseFloat(precio),
      stock: parseInt(stock)
    };
  });
}

function obtenerPorId(id) {
  return obtenerTodos().find(p => p.id === parseInt(id));
}

function crear(producto) {
  const lista = obtenerTodos();
  const nuevoId = lista.length === 0 ? 1 : Math.max(...lista.map(p => p.id)) + 1;

  producto.id = nuevoId;
  lista.push(producto);
  guardarTodos(lista);
  return producto;
}

function actualizar(id, datosNuevos) {
  const lista = obtenerTodos();
  const indice = lista.findIndex(p => p.id === parseInt(id));

  if (indice === -1) return false;

  lista[indice].nombre = datosNuevos.nombre;
  lista[indice].precio = datosNuevos.precio;
  lista[indice].stock = datosNuevos.stock;

  guardarTodos(lista);
  return true;
}

function eliminar(id) {
  const lista = obtenerTodos();
  const nuevaLista = lista.filter(p => p.id !== parseInt(id));

  if (nuevaLista.length === lista.length) return false; // no existía

  guardarTodos(nuevaLista);
  return true;
}

function guardarTodos(lista) {
  const lineas = lista.map(p => `${p.id},${p.nombre},${p.precio},${p.stock}`);
  fs.writeFileSync(RUTA_ARCHIVO, lineas.join('\n') + '\n');
}

module.exports = { obtenerTodos, obtenerPorId, crear, actualizar, eliminar };