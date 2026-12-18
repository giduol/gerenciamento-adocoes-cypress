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

Sem esse arquivo, os testes que precisam de login são ignorados. As credenciais precisam ser do ambiente testado: os usuários de produção e do banco local são independentes.

## Execução

| Comando | O que faz |
|---|---|
| `npm run cy:open` | Abre a interface do Cypress contra o front **local** (`http://localhost:4200`) |
| `npm run cy:open:prod` | Abre a interface do Cypress contra **produção** |
| `npm test` | Roda todos os testes no terminal, contra o front local |
| `npm run test:prod` | Roda todos os testes no terminal, contra produção |

Para rodar contra o front local, suba o front antes com `npm start` no projeto `gerenciamento-adocoes-app`.

Os ambientes ficam em `cypress.config.js` (constante `AMBIENTES`).

## Relatório

Toda execução no terminal (`npm test` ou `npm run test:prod`) gera `cypress/reports/index.html`, um arquivo único com o resultado de cada teste e os prints embutidos. O título do relatório mostra o ambiente.

- **Falhas**: o Cypress tira o print automaticamente e o anexa ao teste que falhou.
- **Evidências**: as telas importantes são registradas com `cy.screenshot()` no próprio teste.
- Os prints mostram a janela inteira do Cypress: a URL acessada, a página e os passos do teste (`capture: 'runner'` em `cypress/support/e2e.js`).

O relatório é refeito a cada execução e não vai para o Git. A senha não aparece nele: ela é digitada sem registro no log, e `cy.login()` trata a falha de login para o Cypress não mostrar a requisição. O nome de usuário e os dados das telas aparecem nos prints, então confira antes de compartilhar.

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
