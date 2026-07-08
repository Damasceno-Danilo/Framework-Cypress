// Os hooks do Cucumber (Before/After/AfterStep) NÃO podem ser definidos
// aqui: o @badeball/cypress-cucumber-preprocessor só inicializa o registry
// de hooks dentro dos arquivos carregados como step definitions. Por isso
// eles ficam em cypress/e2e/step_definitions/common/hooks.js.
// Este arquivo mantém apenas listeners globais do próprio Cypress.

function sanitize(name) {
  return name.replace(/[^a-z0-9-_]+/gi, '_').slice(0, 120);
}

// Em caso de falha, garante uma evidência final destacada
Cypress.on('fail', (error, runnable) => {
  const scenarioName = sanitize(runnable?.title || 'failure');
  cy.screenshot(`${scenarioName}/FALHA_${Date.now()}`, { capture: 'viewport' });
  throw error;
});
