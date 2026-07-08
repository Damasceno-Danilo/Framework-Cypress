const { Given, Then } = require('@badeball/cypress-cucumber-preprocessor');
const homePage = require('../../support/pages/HomePage');

Given('que acesso a página inicial do Advantage Online Shopping', () => {
  homePage.visitHomePage();
});

Then('a página inicial deve ser exibida corretamente', () => {
  homePage.assertPageOpened();
});
