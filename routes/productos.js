const express = require('express');
const router = express.Router();
const Producto = require('../models/producto');
const requiereSesion = require('./middlewareAuth');

// Protege TODAS las rutas de este archivo: sin sesión, no se puede entrar
router.use(requiereSesion);

// READ - Listar productos
router.get('/', (req, res) => {
  const productos = Producto.obtenerTodos();
  res.render('productos/index', { productos, mensaje: null });
});

// CREATE - Mostrar formulario
router.get('/crear', (req, res) => {
  res.render('productos/crear', { error: null });
});

// CREATE - Guardar
router.post('/crear', (req, res) => {
  const { nombre, precio, stock } = req.body;
  const precioNum = parseFloat(precio);
  const stockNum = parseInt(stock);

  if (!nombre || nombre.trim() === '') {
    return res.render('productos/crear', { error: 'El nombre es obligatorio.' });
  }
  if (isNaN(precioNum) || precioNum <= 0 || precioNum > 100000) {
    return res.render('productos/crear', { error: 'El precio debe estar entre 0.01 y 100,000.' });
  }
  if (isNaN(stockNum) || stockNum < 0 || stockNum > 10000) {
    return res.render('productos/crear', { error: 'El stock debe estar entre 0 y 10,000.' });
  }

  Producto.crear({ nombre, precio: precioNum, stock: stockNum });

  const productos = Producto.obtenerTodos();
  res.render('productos/index', { productos, mensaje: 'Producto creado correctamente.' });
});

// UPDATE - Mostrar formulario
router.get('/editar/:id', (req, res) => {
  const producto = Producto.obtenerPorId(req.params.id);
  if (!producto) return res.status(404).send('Producto no encontrado (404)');
  res.render('productos/editar', { producto, error: null });
});

// UPDATE - Guardar
router.post('/editar/:id', (req, res) => {
  const { nombre, precio, stock } = req.body;
  const precioNum = parseFloat(precio);
  const stockNum = parseInt(stock);
  const producto = Producto.obtenerPorId(req.params.id);

  if (isNaN(precioNum) || precioNum <= 0 || precioNum > 100000) {
    return res.render('productos/editar', { producto, error: 'El precio debe ser mayor a 0.' });
  }
  if (isNaN(stockNum) || stockNum < 0 || stockNum > 10000) {
    return res.render('productos/editar', { producto, error: 'El stock debe estar entre 0 y 10,000.' });
  }

  Producto.actualizar(req.params.id, { nombre, precio: precioNum, stock: stockNum });

  const productos = Producto.obtenerTodos();
  res.render('productos/index', { productos, mensaje: 'Producto actualizado correctamente.' });
});

// DELETE - Mostrar confirmación
router.get('/eliminar/:id', (req, res) => {
  const producto = Producto.obtenerPorId(req.params.id);
  if (!producto) return res.status(404).send('Producto no encontrado (404)');
  res.render('productos/eliminar', { producto });
});

// DELETE - Confirmar
router.post('/eliminar/:id', (req, res) => {
  Producto.eliminar(req.params.id);
  const productos = Producto.obtenerTodos();
  res.render('productos/index', { productos, mensaje: 'Producto eliminado correctamente.' });
});

module.exports = router;