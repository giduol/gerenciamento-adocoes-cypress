// Lê o usuário e a senha do cypress.env.json (ou das variáveis CYPRESS_usuario e CYPRESS_senha).
// Retorna { usuario, senha }, com valores undefined quando não configurados.
Cypress.Commands.add('credenciais', () => {
  return cy.env(['usuario', 'senha'], { log: false });
});

// Faz login pela API (mais rápido que pela tela) e guarda a sessão entre os testes.
// Segue o mesmo fluxo do front: pega o token CSRF e faz o login enviando o token no header.
Cypress.Commands.add('login', () => {
  cy.credenciais().then(({ usuario, senha }) => {
    if (!usuario || !senha) {
      throw new Error(
        'Credenciais não configuradas. Crie o arquivo cypress.env.json (veja cypress.env.example.json).',
      );
    }

    cy.session(
      [Cypress.expose('ambiente'), usuario],
      () => {
        cy.request('/api/auth/csrf').then(({ body: csrf }) => {
          cy.request({
            method: 'POST',
            url: '/api/auth/login',
            headers: { [csrf.headerName]: csrf.token },
            body: { username: usuario, password: senha },
            log: false,
            // Sem isto, o erro do Cypress mostra o corpo da requisição, com a senha,
            // no terminal, no print e no relatório.
            failOnStatusCode: false,
          }).then(({ status }) => {
            if (status !== 200) {
              throw new Error(
                `Login pela API recusado (HTTP ${status}). Confira as credenciais deste ambiente.`,
              );
            }
          });
        });
      },
      {
        validate() {
          cy.request('/api/auth/me').its('status').should('eq', 200);
        },
      },
    );
  });
});

// Preenche e envia o formulário da tela de login.
Cypress.Commands.add('preencherLogin', (usuario, senha) => {
  if (usuario) cy.get('#username').type(usuario);
  if (senha) cy.get('#password').type(senha, { log: false });
  cy.contains('button', 'Entrar').click();
});
