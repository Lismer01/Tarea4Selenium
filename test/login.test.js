const assert = require('assert');
const { crearDriver, URL_BASE } = require('./helpers');

describe('HU-01: Inicio de sesión', function () {
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: credenciales válidas redirige a productos', async function () {
    await driver.get(`${URL_BASE}/login`);
    await driver.findElement({ id: 'usuario' }).sendKeys('admin');
    await driver.findElement({ id: 'password' }).sendKeys('1234');
    await driver.findElement({ id: 'btnLogin' }).click();

    await driver.sleep(500);
    const url = await driver.getCurrentUrl();
    assert.ok(url.includes('/productos'), 'Debería redirigir a /productos');
  });

  it('Prueba negativa: credenciales inválidas muestra error', async function () {
    await driver.get(`${URL_BASE}/login`);
    await driver.findElement({ id: 'usuario' }).sendKeys('usuarioIncorrecto');
    await driver.findElement({ id: 'password' }).sendKeys('claveIncorrecta');
    await driver.findElement({ id: 'btnLogin' }).click();

    const error = await driver.findElement({ id: 'loginError' }).getText();
    assert.ok(error.includes('incorrectos'), 'Debería mostrar mensaje de error');
  });

  it('Prueba de límites: usuario vacío no permite ingresar', async function () {
    await driver.get(`${URL_BASE}/login`);
    await driver.findElement({ id: 'password' }).sendKeys('1234');
    await driver.findElement({ id: 'btnLogin' }).click();

    const url = await driver.getCurrentUrl();
    assert.ok(url.includes('/login'), 'Debería permanecer en /login');
  });
});