const express = require('express');
const session = require('express-session');
const path = require('path');

const productosRoutes = require('./routes/productos');
const authRoutes = require('./routes/auth');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Permite leer los datos que vienen de los formularios HTML (name="Nombre", etc.)
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de sesión (para el login)
app.use(session({
  secret: 'belheza-billing-secreto',
  resave: false,
  saveUninitialized: false
}));

// Rutas
app.use('/', authRoutes);
app.use('/productos', productosRoutes);

const PUERTO = 3000;
app.listen(PUERTO, () => {
  console.log(`Servidor corriendo en http://localhost:${PUERTO}`);
});