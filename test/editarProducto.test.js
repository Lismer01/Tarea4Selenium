const assert = require('assert');
const { By } = require('selenium-webdriver');
const { crearDriver, iniciarSesion, URL_BASE } = require('./helpers');

async function crearProductoDePrueba(driver, nombre) {
  await driver.get(`${URL_BASE}/productos/crear`);
  await driver.findElement({ id: 'nombre' }).sendKeys(nombre);
  await driver.findElement({ id: 'precio' }).sendKeys('500');
  await driver.findElement({ id: 'stock' }).sendKeys('10');
  await driver.findElement({ id: 'btnGuardarProducto' }).click();

  const filas = await driver.findElements(By.css('.producto-row'));
  const ultima = filas[filas.length - 1];
  return await ultima.getAttribute('data-id');
}

describe('HU-04: Editar producto', function () {
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await iniciarSesion(driver);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: actualiza el precio correctamente', async function () {
    const id = await crearProductoDePrueba(driver, 'Crema Facial');

    await driver.get(`${URL_BASE}/productos/editar/${id}`);
    const campoPrecio = await driver.findElement({ id: 'precio' });
    await campoPrecio.clear();
    await campoPrecio.sendKeys('650');
    await driver.findElement({ id: 'btnActualizarProducto' }).click();

    const mensaje = await driver.findElement({ id: 'mensajeExito' }).getText();
    assert.ok(mensaje.includes('actualizado'));
  });

  it('Prueba negativa: precio negativo muestra error', async function () {
    const id = await crearProductoDePrueba(driver, 'Crema Corporal');

    await driver.get(`${URL_BASE}/productos/editar/${id}`);
    const campoPrecio = await driver.findElement({ id: 'precio' });
    await campoPrecio.clear();
    await campoPrecio.sendKeys('-50');
    await driver.findElement({ id: 'btnActualizarProducto' }).click();

    const error = await driver.findElement({ id: 'errorProducto' }).getText();
    assert.ok(error.toLowerCase().includes('precio'));
  });

  it('Prueba de límites: stock máximo permitido (10000) se guarda', async function () {
    const id = await crearProductoDePrueba(driver, 'Locion Corporal');

    await driver.get(`${URL_BASE}/productos/editar/${id}`);
    const campoStock = await driver.findElement({ id: 'stock' });
    await campoStock.clear();
    await campoStock.sendKeys('10000');
    await driver.findElement({ id: 'btnActualizarProducto' }).click();

    const mensaje = await driver.findElement({ id: 'mensajeExito' }).getText();
    assert.ok(mensaje.includes('actualizado'));
  });
});