const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const {
  addCucumberPreprocessorPlugin,
} = require('@badeball/cypress-cucumber-preprocessor');
const {
  createEsbuildPlugin,
} = require('@badeball/cypress-cucumber-preprocessor/esbuild');
require('dotenv').config();

async function setupNodeEvents(on, config) {
  // Injeta variáveis de ambiente sensíveis via .env / CI Secrets
  // NUNCA versionar credenciais reais em cypress.env.json
  config.env = {
    ...config.env,
    BASE_URL: process.env.CYPRESS_BASE_URL || config.env.BASE_URL,
    USER_LOGIN: process.env.CYPRESS_USER_LOGIN,
    USER_PASSWORD: process.env.CYPRESS_USER_PASSWORD,
  };

  await addCucumberPreprocessorPlugin(on, config);

  on(
    'file:preprocessor',
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    })
  );

  // Hook para organizar evidências (screenshots) por cenário
  on('after:screenshot', (details) => {
    return details;
  });

  return config;
}

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || 'https://example.cypress.io',
    specPattern: 'cypress/e2e/features/**/*.feature',
    supportFile: 'cypress/support/e2e.js',
    screenshotsFolder: 'evidences/screenshots',
    videosFolder: 'evidences/videos',
    video: true,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    viewportWidth: 1366,
    viewportHeight: 768,
    retries: {
      runMode: 1,
      openMode: 0,
    },
    setupNodeEvents,
  },
});
