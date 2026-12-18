describe('Login', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('exibe a tela de login', () => {
    cy.contains('h1', 'Entrar').should('be.visible');
    cy.get('#username').should('be.visible');
    cy.get('#password').should('be.visible');
    cy.contains('button', 'Entrar').should('be.enabled');
    cy.screenshot();
  });

  it('exige usuário e senha', () => {
    cy.contains('button', 'Entrar').click();

    cy.contains('Informe seu usuário.').should('be.visible');
    cy.contains('Informe sua senha.').should('be.visible');
  });

  it('mostra erro com usuário ou senha inválidos', () => {
    cy.preencherLogin('usuario-inexistente-cypress', 'senha-errada');

    cy.get('[role="alert"]').should('have.text', 'Usuário ou senha inválidos.');
    cy.location('pathname').should('eq', '/login');
  });

  it('entra no sistema com credenciais válidas', function () {
    cy.credenciais().then(({ usuario, senha }) => {
      if (!usuario || !senha) {
        cy.log('Sem credenciais em cypress.env.json: teste ignorado');
        this.skip();
      }

      cy.preencherLogin(usuario, senha);
      cy.location('pathname').should('eq', '/');
      cy.screenshot();
    });
  });
});

describe('Rotas protegidas', () => {
  it('redireciona para o login quando não há sessão', () => {
    cy.visit('/relatorio-adocoes');

    cy.location('pathname').should('eq', '/login');
    cy.location('search').should('contain', 'returnUrl=%2Frelatorio-adocoes');
  });

  it('acessa a página depois do login', function () {
    cy.credenciais().then(({ usuario, senha }) => {
      if (!usuario || !senha) {
        cy.log('Sem credenciais em cypress.env.json: teste ignorado');
        this.skip();
      }

      cy.login();
      cy.visit('/relatorio-adocoes');
      cy.location('pathname').should('eq', '/relatorio-adocoes');
      cy.screenshot();
    });
  });
});
