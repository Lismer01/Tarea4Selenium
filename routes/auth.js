const express = require('express');
const router = express.Router();

const USUARIO_VALIDO = 'admin';
const PASSWORD_VALIDO = '1234';

// Muestra el formulario de login
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Procesa el formulario de login
router.post('/login', (req, res) => {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.render('login', { error: 'Usuario y contraseña son obligatorios.' });
  }

  if (usuario === USUARIO_VALIDO && password === PASSWORD_VALIDO) {
    req.session.usuario = usuario;
    return res.redirect('/productos');
  }

  res.render('login', { error: 'Usuario o contraseña incorrectos.' });
});

// Cierra sesión
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;