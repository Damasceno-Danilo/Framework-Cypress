const BasePage = require('./BasePage');

/**
 * HomePage
 * Page Object da página inicial do site Advantage Online Shopping
 * (https://www.advantageonlineshopping.com/#/).
 *
 * Esse site é externo ao domínio configurado em `baseUrl` (cypress.config.js),
 * por isso `visitHomePage` chama `open()` com a URL completa: o Cypress
 * ignora a baseUrl sempre que recebe uma URL absoluta em cy.visit().
 */
class HomePage extends BasePage {
  constructor() {
    super();
    this.url = 'https://www.advantageonlineshopping.com/#/';
    this.selectors = {
      // Presente no HTML estático (fora do template Angular), por isso é
      // um seletor confiável mesmo antes da aplicação terminar de renderizar.
      logo: '.logo',
    };
  }

  visitHomePage() {
    this.open(this.url);
    return this;
  }

  /**
   * Valida que a página realmente abriu, combinando 3 evidências
   * independentes: URL correta, título do documento e elemento visível.
   */
  assertPageOpened() {
    this.actions.assertUrl('advantageonlineshopping.com');
    cy.title().should('contain', 'Advantage Shopping');
    this.actions.assertVisible(this.selectors.logo);
    return this;
  }
}

module.exports = new HomePage();
