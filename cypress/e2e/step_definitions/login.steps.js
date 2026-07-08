const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const loginPage = require('../../support/pages/LoginPage');

Given('que estou na página de login', () => {
  loginPage.visitLoginPage();
});

When('preencho o email {string}', (email) => {
  loginPage.fillEmail(email);
});

When('preencho a senha {string}', (password) => {
  loginPage.fillPassword(password);
});

When('clico em entrar', () => {
  loginPage.submit();
});

Then('devo visualizar a tela inicial logada', () => {
  loginPage.assertLoggedIn();
});

Then('devo visualizar a mensagem de erro {string}', (message) => {
  loginPage.assertLoginError(message);
});
