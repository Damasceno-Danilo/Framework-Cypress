const BasePage = require('./BasePage');

/**
 * LoginPage
 * Exemplo de Page Object concreto. Os seletores ficam centralizados
 * aqui (nunca espalhados nos steps), facilitando manutenção.
 */
class LoginPage extends BasePage {
  constructor() {
    super();
    this.selectors = {
      inputEmail: '[data-cy="login-email"]',
      inputPassword: '[data-cy="login-password"]',
      btnSubmit: '[data-cy="login-submit"]',
      msgError: '[data-cy="login-error"]',
      welcomeTitle: '[data-cy="welcome-title"]',
    };
  }

  visitLoginPage() {
    this.open('/login');
    return this;
  }

  fillEmail(email) {
    this.actions.type(this.selectors.inputEmail, email);
    return this;
  }

  fillPassword(password) {
    // isSensitive evita que a senha apareça no log de comandos do Cypress
    this.actions.type(this.selectors.inputPassword, password, { isSensitive: true });
    return this;
  }

  submit() {
    this.actions.click(this.selectors.btnSubmit);
    return this;
  }

  login(email, password) {
    this.fillEmail(email).fillPassword(password).submit();
    return this;
  }

  assertLoginError(message) {
    this.actions.assertText(this.selectors.msgError, message, { partial: true });
    return this;
  }

  assertLoggedIn() {
    this.actions.assertVisible(this.selectors.welcomeTitle);
    return this;
  }
}

module.exports = new LoginPage();
