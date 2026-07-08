const actions = require('../utils/BrowserActions');

/**
 * BasePage
 * -----------------------------------------------------------------------
 * Toda Page Object do projeto deve estender esta classe.
 * Ela expõe os métodos de BrowserActions já prontos para uso,
 * evitando que cada Page reimplemente lógica de interação.
 * -----------------------------------------------------------------------
 */
class BasePage {
  constructor() {
    this.actions = actions;
  }

  open(path = '/') {
    this.actions.visit(path);
    return this;
  }
}

module.exports = BasePage;
