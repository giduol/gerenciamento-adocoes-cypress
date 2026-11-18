# gerenciamento-adocoes-cypress

Testes end-to-end do [Gerenciamento de Adoções](https://github.com/giduol/gerenciamento-adocoes-app) com Cypress.

## Instalação

```bash
npm install
```

## Credenciais

Os testes que precisam de login leem o usuário e a senha de `cypress.env.json`, que não vai para o Git:

```bash
cp cypress.env.example.json cypress.env.json
```

Sem esse arquivo, os testes que precisam de login são ignorados.

## Execução

| Comando | O que faz |
|---|---|
| `npm run cy:open` | Abre a interface do Cypress contra o front **local** (`http://localhost:4200`) |
| `npm run cy:open:prod` | Abre a interface do Cypress contra **produção** |
| `npm test` | Roda todos os testes no terminal, contra o front local |
| `npm run test:prod` | Roda todos os testes no terminal, contra produção |

Para rodar contra o front local, suba o front antes com `npm start` no projeto `gerenciamento-adocoes-app`.

Os ambientes ficam em `cypress.config.js` (constante `AMBIENTES`).

## Estrutura

```
cypress/
  e2e/          testes (*.cy.js)
  fixtures/     dados de apoio para os testes
  support/
    commands.js comandos customizados: cy.login() e cy.preencherLogin()
    e2e.js      carregado antes de cada arquivo de teste
```

`cy.login()` faz o login pela API (CSRF e depois login) e reaproveita a sessão entre os testes com `cy.session`. Use-o em testes que não são da tela de login, para não repetir o formulário em todos.

## Problemas comuns

**`Cypress.exe: bad option: --smoke-test`**: a variável de ambiente `ELECTRON_RUN_AS_NODE` está definida no terminal. Remova antes de rodar:

```powershell
Remove-Item Env:ELECTRON_RUN_AS_NODE
```
