const { Before, After, AfterStep } = require('@badeball/cypress-cucumber-preprocessor');

// Sanitiza nomes de arquivo (remove caracteres inválidos)
function sanitize(name) {
  return name.replace(/[^a-z0-9-_]+/gi, '_').slice(0, 120);
}

let stepIndex = 0;

Before(() => {
  stepIndex = 0;
});

// Captura uma evidência a cada step executado (sucesso ou falha)
AfterStep((step) => {
  stepIndex += 1;
  const scenarioName = sanitize(Cypress.currentTest?.title || 'scenario');
  const fileName = `${scenarioName}/${String(stepIndex).padStart(2, '0')}_${sanitize(step.pickleStep.text)}`;
  cy.screenshot(fileName, { capture: 'viewport', overwrite: true });
});

After(() => {
  // Espaço reservado para limpeza de estado (ex.: logout, limpar cookies/localStorage)
  cy.clearCookies();
  cy.clearLocalStorage();
});
