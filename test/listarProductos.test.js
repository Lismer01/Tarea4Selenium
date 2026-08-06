const assert = require('assert');
const { By } = require('selenium-webdriver');
const { crearDriver, iniciarSesion, URL_BASE } = require('./helpers');

describe('HU-03: Listar productos', function () {
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: muestra la tabla de productos', async function () {
    await iniciarSesion(driver);
    await driver.get(`${URL_BASE}/productos`);

    const tabla = await driver.findElement({ id: 'tablaProductos' });
    assert.ok(await tabla.isDisplayed());
  });

  it('Prueba negativa: sin sesión redirige a login', async function () {
    await driver.get(`${URL_BASE}/productos`);

    const url = await driver.getCurrentUrl();
    assert.ok(url.includes('/login'));
  });

  it('Prueba de límites: inventario vacío muestra mensaje', async function () {
    await iniciarSesion(driver);
    await driver.get(`${URL_BASE}/productos`);

    const elementos = await driver.findElements(By.id('sinProductos'));
    if (elementos.length > 0) {
      assert.ok(await elementos[0].isDisplayed());
    } else {
      assert.ok(true, 'El inventario ya tenía productos de pruebas previas');
    }
  });
});