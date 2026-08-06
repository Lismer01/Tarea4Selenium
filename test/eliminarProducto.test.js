const assert = require('assert');
const { By } = require('selenium-webdriver');
const { crearDriver, iniciarSesion, URL_BASE } = require('./helpers');

async function crearProductoDePrueba(driver, nombre) {
  await driver.get(`${URL_BASE}/productos/crear`);
  await driver.findElement({ id: 'nombre' }).sendKeys(nombre);
  await driver.findElement({ id: 'precio' }).sendKeys('200');
  await driver.findElement({ id: 'stock' }).sendKeys('5');
  await driver.findElement({ id: 'btnGuardarProducto' }).click();

  const filas = await driver.findElements(By.css('.producto-row'));
  const ultima = filas[filas.length - 1];
  return await ultima.getAttribute('data-id');
}

describe('HU-05: Eliminar producto', function () {
  let driver;

  beforeEach(async function () {
    driver = await crearDriver();
    await iniciarSesion(driver);
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Camino feliz: elimina y ya no aparece en el listado', async function () {
    const id = await crearProductoDePrueba(driver, 'Producto Eliminar Feliz');

    await driver.get(`${URL_BASE}/productos/eliminar/${id}`);
    await driver.findElement({ id: 'btnConfirmarEliminar' }).click();

    const filas = await driver.findElements(By.css(`.producto-row[data-id='${id}']`));
    assert.strictEqual(filas.length, 0);
  });

  it('Prueba negativa: id inexistente muestra 404', async function () {
    await driver.get(`${URL_BASE}/productos/eliminar/999999`);

    const fuente = (await driver.getPageSource()).toLowerCase();
    assert.ok(fuente.includes('404') || fuente.includes('no encontrado'));
  });

  it('Prueba de límites: cancelar eliminación mantiene el producto', async function () {
    const id = await crearProductoDePrueba(driver, 'Producto Cancelar Eliminacion');

    await driver.get(`${URL_BASE}/productos/eliminar/${id}`);
    await driver.findElement({ id: 'btnCancelarEliminar' }).click();

    const filas = await driver.findElements(By.css(`.producto-row[data-id='${id}']`));
    assert.strictEqual(filas.length, 1);
  });
});