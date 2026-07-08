# Framework Cypress + Cucumber (BDD) com Evidências em PDF

Framework de automação de testes E2E usando **Cypress**, **Cucumber (BDD/Gherkin)**,
**Page Objects** e geração automática de **evidências em PDF** ao final da execução.

## Stack
- Cypress
- @badeball/cypress-cucumber-preprocessor (Gherkin em português)
- pdfkit (geração de PDF)
- GitHub Actions (CI)

## Estrutura
```
cypress/
  e2e/
    features/              -> arquivos .feature (Gherkin)
    step_definitions/       -> steps que ligam Gherkin ao código
  support/
    pages/
      BasePage.js            -> classe base de toda Page Object
      LoginPage.js            -> exemplo de Page Object
    utils/
      BrowserActions.js       -> classe única com TODAS as interações
                                  reutilizáveis (click, type, select, visit,
                                  hover, upload, asserts, etc.)
    e2e.js                    -> hooks globais (captura de evidência por step)
scripts/
  generatePdfReport.js         -> compila screenshots + resultado em PDF
.github/workflows/cypress.yml  -> pipeline de CI
evidences/                     -> screenshots, vídeos e PDFs gerados (git-ignored)
```

## Como usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.example .env
# edite o .env com URL e credenciais de teste (NUNCA commitar este arquivo)
```

### 3. Rodar em modo interativo
```bash
npm run cy:open
```

### 4. Rodar via terminal (headless) + gerar PDF de evidências
```bash
npm run test:evidence
```
O PDF final fica em `evidences/pdf/evidencias_<timestamp>.pdf`.

## Criando uma nova Page Object
Toda página deve estender `BasePage`, que já injeta a classe `BrowserActions`
com todos os métodos reutilizáveis (`click`, `type`, `select`, `visit`, `hover`,
`uploadFile`, `assertText`, `assertVisible`, `assertUrl`, etc.). Os seletores
ficam centralizados dentro da própria Page Object — nunca dentro dos steps.

```js
const BasePage = require('./BasePage');

class MinhaPage extends BasePage {
  constructor() {
    super();
    this.selectors = { botao: '[data-cy="meu-botao"]' };
  }
  clicarBotao() {
    this.actions.click(this.selectors.botao);
    return this;
  }
}

module.exports = new MinhaPage();
```

## Boas práticas de segurança adotadas
- Nenhuma credencial é hardcoded: tudo vem de `.env` (local) ou **GitHub Secrets** (CI).
- `.env`, `cypress.env.json` e pastas de evidência estão no `.gitignore`.
- Campos sensíveis (`fillPassword`) usam `{ log: false }` para não vazar valores no
  log de comandos do Cypress.
- Pipeline de CI roda com `permissions: contents: read` (princípio do menor privilégio).
- Dependências fixadas por faixa semver controlada no `package.json`.

## CI/CD (GitHub Actions)
O workflow `.github/workflows/cypress.yml` executa a cada push/PR na branch `main`:
1. Instala dependências
2. Executa os testes Cypress + Cucumber
3. Gera o PDF de evidências
4. Publica screenshots, vídeos e PDF como *artifact* do workflow

Configure os secrets do repositório em **Settings > Secrets and variables > Actions**:
`CYPRESS_BASE_URL`, `CYPRESS_USER_LOGIN`, `CYPRESS_USER_PASSWORD`.
