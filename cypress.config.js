const { defineConfig } = require('cypress');

// Endereço do front em cada ambiente.
// Escolha com --expose ambiente=<nome> (o padrão é "local").
const AMBIENTES = {
  local: 'http://localhost:4200',
  prod: 'https://site--gerencimanto-adocoes-app--cj6ybc4ywxr4.code.run',
};

module.exports = defineConfig({
  e2e: {
    viewportWidth: 1366,
    viewportHeight: 768,
    defaultCommandTimeout: 10000,
    video: false,
    // Relatório HTML em cypress/reports/index.html, com os prints embutidos.
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'cypress/reports',
      charts: true,
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false,
    },
    setupNodeEvents(on, config) {
      const ambiente = config.expose?.ambiente || 'local';
      const baseUrl = AMBIENTES[ambiente];

      if (!baseUrl) {
        throw new Error(
          `Ambiente "${ambiente}" desconhecido. Use um destes: ${Object.keys(AMBIENTES).join(', ')}`,
        );
      }

      require('cypress-mochawesome-reporter/plugin')(on);

      config.baseUrl = baseUrl;
      config.reporterOptions = {
        ...config.reporterOptions,
        reportPageTitle: `Gerenciamento de Adoções - E2E (${ambiente})`,
      };
      config.expose = { ...config.expose, ambiente };
      return config;
    },
  },
});
