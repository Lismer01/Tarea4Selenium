const assert = require('assert');
const { crearDriver, iniciarSesion, URL_BASE } = require('./helpers');

describe('HU-02: Crear producto', function () {
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await iniciarSesion(driver);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: datos válidos se agrega al listado', async function () {
    await driver.get(`${URL_BASE}/productos/crear`);
    await driver.findElement({ id: 'nombre' }).sendKeys('Shampoo Anticaspa');
    await driver.findElement({ id: 'precio' }).sendKeys('350');
    await driver.findElement({ id: 'stock' }).sendKeys('20');
    await driver.findElement({ id: 'btnGuardarProducto' }).click();

    const mensaje = await driver.findElement({ id: 'mensajeExito' }).getText();
    assert.ok(mensaje.includes('creado'));
  });

  it('Prueba negativa: nombre vacío muestra error', async function () {
    await driver.get(`${URL_BASE}/productos/crear`);
    await driver.findElement({ id: 'precio' }).sendKeys('100');
    await driver.findElement({ id: 'stock' }).sendKeys('5');
    await driver.findElement({ id: 'btnGuardarProducto' }).click();

    const error = await driver.findElement({ id: 'errorProducto' }).getText();
    assert.ok(error.toLowerCase().includes('nombre'));
  });

  it('Prueba de límites: precio mínimo permitido (0.01) se guarda', async function () {
    await driver.get(`${URL_BASE}/productos/crear`);
    await driver.findElement({ id: 'nombre' }).sendKeys('Muestra Perfume');
    await driver.findElement({ id: 'precio' }).sendKeys('0.01');
    await driver.findElement({ id: 'stock' }).sendKeys('0');
    await driver.findElement({ id: 'btnGuardarProducto' }).click();

    const mensaje = await driver.findElement({ id: 'mensajeExito' }).getText();
    assert.ok(mensaje.includes('creado'));
  });
});