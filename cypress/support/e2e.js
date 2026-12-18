import 'cypress-mochawesome-reporter/register';
import './commands';

// Prints da janela inteira do Cypress, com a barra de URL da página testada.
Cypress.Screenshot.defaults({ capture: 'runner' });
