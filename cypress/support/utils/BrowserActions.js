/**
 * BrowserActions
 * -----------------------------------------------------------------------
 * Classe utilitária central com todas as interações reutilizáveis do
 * navegador (clicar, digitar, selecionar, navegar, validar, etc.).
 *
 * Boas práticas aplicadas:
 * - Single Responsibility: cada método faz uma única ação de interação.
 * - Nunca usa cy.wait(tempo fixo); usa timeouts e retries do Cypress.
 * - Nunca loga/expõe segredos (senhas, tokens) no console ou em logs.
 * - Todos os seletores chegam via parâmetro (não hardcoded aqui),
 *   permitindo reuso por qualquer Page Object.
 * -----------------------------------------------------------------------
 */
class BrowserActions {
  /** Acessa uma URL. Usa baseUrl do cypress.config.js quando path é relativo. */
  visit(path = '/', options = {}) {
    cy.visit(path, { failOnStatusCode: true, ...options });
    return this;
  }

  /** Clica em um elemento, garantindo visibilidade e habilitado antes de agir. */
  click(selector, options = {}) {
    this.getElement(selector, options).should('be.visible').and('not.be.disabled').click(options);
    return this;
  }

  /** Duplo clique. */
  doubleClick(selector, options = {}) {
    this.getElement(selector, options).dblclick(options);
    return this;
  }

  /** Clique forçado (usar com moderação, apenas quando justificado). */
  forceClick(selector, options = {}) {
    this.getElement(selector, options).click({ force: true, ...options });
    return this;
  }

  /**
   * Digita em um campo. Sempre limpa o campo antes (evita concatenação
   * indevida de valores em re-execuções).
   * @param {boolean} isSensitive - se true, evita logar o valor no comando do Cypress.
   */
  type(selector, text, { isSensitive = false, ...options } = {}) {
    const field = this.getElement(selector, options).should('be.visible').clear(options);
    if (isSensitive) {
      field.type(text, { log: false, ...options });
    } else {
      field.type(text, options);
    }
    return this;
  }

  /** Seleciona uma opção em um <select> por valor visível ou value. */
  select(selector, valueOrText, options = {}) {
    this.getElement(selector, options).should('be.visible').select(valueOrText, options);
    return this;
  }

  /** Marca ou desmarca um checkbox/radio de forma idempotente. */
  setCheckbox(selector, shouldBeChecked = true, options = {}) {
    this.getElement(selector, options).then(($el) => {
      const isChecked = $el.is(':checked');
      if (isChecked !== shouldBeChecked) {
        cy.wrap($el).click(options);
      }
    });
    return this;
  }

  /** Faz upload de arquivo. */
  uploadFile(selector, filePath, options = {}) {
    this.getElement(selector, options).selectFile(filePath, options);
    return this;
  }

  /** Passa o mouse sobre um elemento (hover). */
  hover(selector, options = {}) {
    this.getElement(selector, options).trigger('mouseover', options);
    return this;
  }

  /** Rola até o elemento. */
  scrollTo(selector, options = {}) {
    this.getElement(selector, options).scrollIntoView(options);
    return this;
  }

  /** Aguarda elemento existir e ficar visível (espera explícita baseada em condição, não em tempo). */
  waitForVisible(selector, options = {}) {
    return this.getElement(selector, options).should('be.visible');
  }

  /** Aguarda elemento desaparecer (ex.: loaders/spinners). */
  waitForNotExist(selector, options = {}) {
    return cy.get(selector, { ...options }).should('not.exist');
  }

  /** Valida texto exato ou parcial de um elemento. */
  assertText(selector, expectedText, { partial = false, ...options } = {}) {
    if (partial) {
      this.getElement(selector, options).should('contain.text', expectedText);
    } else {
      this.getElement(selector, options).should('have.text', expectedText);
    }
    return this;
  }

  /** Valida se elemento está visível. */
  assertVisible(selector, options = {}) {
    this.getElement(selector, options).should('be.visible');
    return this;
  }

  /** Valida a URL atual (contém ou igual). */
  assertUrl(expected, { partial = true } = {}) {
    if (partial) {
      cy.url().should('include', expected);
    } else {
      cy.url().should('eq', expected);
    }
    return this;
  }

  /** Alterna para um iframe pelo seletor e retorna o corpo dele. */
  withinIframe(iframeSelector) {
    return cy
      .get(iframeSelector)
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .then(cy.wrap);
  }

  /** Captura evidência (screenshot) nomeada, usada pelo EvidenceCollector. */
  captureEvidence(name, options = {}) {
    cy.screenshot(name, { capture: 'viewport', overwrite: true, ...options });
    return this;
  }

  /** Wrapper central de obtenção de elemento (permite futura customização/log central). */
  getElement(selector, options = {}) {
    return cy.get(selector, { timeout: 10000, ...options });
  }
}

module.exports = new BrowserActions();
