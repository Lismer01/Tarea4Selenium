const { Builder } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

const URL_BASE = 'http://localhost:3000';

async function crearDriver() {
  const opciones = new chrome.Options();
  opciones.addArguments('--start-maximized');
  return await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(opciones)
    .build();
}

async function iniciarSesion(driver) {
  await driver.get(`${URL_BASE}/login`);
  await driver.findElement({ id: 'usuario' }).sendKeys('admin');
  await driver.findElement({ id: 'password' }).sendKeys('1234');
  await driver.findElement({ id: 'btnLogin' }).click();
}

module.exports = { crearDriver, iniciarSesion, URL_BASE };