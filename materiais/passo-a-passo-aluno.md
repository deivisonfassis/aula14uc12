# Passo a Passo do Aluno — Aula 12 (10/12/2026)

> **Tema:** CI/CD, Deploy Seguro e AppSec (OWASP 2025 & Gestão de Secrets)
> **Material de apoio:** Consulte [`guia-consulta-rapida.md`](./guia-consulta-rapida.md) sempre que tiver dúvida sobre conceitos, comandos ou exemplos de código!

---

## Parte 1 — Pesquisa Guiada (Responda no Google Forms 1)

Consulte o `guia-consulta-rapida.md` e responda às perguntas abaixo para consolidar o que você está aprendendo:

1. **CI/CD & Lockfile:** Por que um workflow de CI no GitHub Actions deve rodar `npm ci` em vez de `npm install`? *(Você aprende a garantir builds reproduzíveis antes do merge.)*
2. **Rollback Seguro:** Qual a diferença entre `git revert` e `git reset --hard` quando um commit bugado já foi enviado para a branch `main`? *(Você aprende a desfazer erros sem destruir o histórico compartilhado.)*
3. **Estratégias de Deploy:** Como **Feature Flags**, **Blue-Green** e **Canary** reduzem o raio de impacto (blast radius) de uma nova versão? *(Você aprende a liberar código sem parar o sistema.)*
4. **OWASP Top 10:2025:** O que caracteriza **A01 (Broken Access Control / IDOR)**, **A05 (Injection)** e **A10 (Mishandling of Exceptional Conditions)**? *(Você aprende a reconhecer e blindar falhas reais em APIs.)*
5. **Secrets & Supply Chain:** Por que apagar uma chave vazada do código com um novo commit **não resolve** o problema, e qual é o papel da **rotação de chaves** e do **Dependabot**? *(Você aprende higiene de credenciais e proteção de dependências.)*

---

## Parte 2 — Mão na Massa no VS Code

### Etapa A — Pipeline CI/CD & Deploy Seguro
1. Abra `materiais/ci-template.yml` e complete os passos para:
   - Fazer checkout (`actions/checkout@v4`)
   - Configurar Node.js 22 (`actions/setup-node@v4`)
   - Instalar dependências com `npm ci`
   - Rodar testes com `npm test`
2. Execute no terminal do VS Code:
   ```bash
   node materiais/app-feature-flags.js
   ```
3. Abra `materiais/flags.json`, mude a flag problemática para `false` e rode novamente `node materiais/app-feature-flags.js` para comprovar que o comportamento muda **sem alterar uma linha de código JS**.
4. Preencha `materiais/RUNBOOK_ROLLBACK-template.md` definindo o passo a passo de rollback com Feature Flag e `git revert`.

### Etapa B — Caça às Falhas OWASP 2025 (`api-vulneravel.js`)
1. Suba a API no **Terminal 1** do VS Code:
   ```bash
   node materiais/api-vulneravel.js
   ```
2. Em um **Terminal 2** do VS Code, reproduza as 3 falhas com `curl`:
   - **A01 (IDOR):** `curl -H "x-user-id: 10" http://localhost:3002/pedidos/2`
   - **A10 (Stack Trace vazado):** `curl http://localhost:3002/pedidos/999`
   - **A05 (Injection):** `curl "http://localhost:3002/busca?q=' OR '1'='1"`
3. Corrija as 3 vulnerabilidades diretamente em `materiais/api-vulneravel.js`:
   - **A01:** Retornar `403 Forbidden` se `pedido.donoId !== usuarioLogadoId`.
   - **A10:** Logar `err.stack` internamente e retornar apenas `{ error: "Erro interno", correlation_id }` ao cliente.
   - **A05:** Usar query parametrizada (`SELECT * FROM produtos WHERE nome = ?`, `[q]`).

### Etapa C — Gestão de Secrets & Dependabot
1. Abra `materiais/app-secrets-hardcoded.js` e identifique todas as credenciais expostas no código.
2. Refatore o arquivo para usar `process.env.DB_PASSWORD`, `process.env.JWT_SECRET` e `process.env.STRIPE_KEY` (com validação de inicialização caso alguma variável falte).
3. Crie um `.env.example` baseado em `materiais/.env.example-template` (apenas nomes das variáveis, **nunca** valores reais) e confira se `.env` está no `.gitignore`.
4. Revise `materiais/dependabot-template.yml` verificando o intervalo de atualização semanal (`weekly`) para `npm` e `github-actions`.
5. **Finalize o Google Forms 1** preenchendo a **pergunta 6** com o resumo das correções feitas!

---

## Parte 3 — Estudo de Caso + Forms 2 + Kahoot

1. Leia [`situacao-problema.md`](./situacao-problema.md) e resolva em squad, registrando a solução no **Google Forms 2**.
2. Se terminar antes do tempo, complete a **Atividade Extra** no final da situação-problema.
3. Participe do **Kahoot** final (10s por pergunta)!

---

## Checklist de Conclusão do Aluno

- [ ] Respondi às 5 perguntas de pesquisa no **Google Forms 1**
- [ ] Completei `ci-template.yml` com `npm ci` e `npm test`
- [ ] Testei desligar a Feature Flag em `flags.json` sem mexer no JS
- [ ] Preenchi o `RUNBOOK_ROLLBACK-template.md` com `git revert`
- [ ] Reproduzi e corrigi A01 (IDOR), A05 (Injection) e A10 (Stack Trace) em `api-vulneravel.js`
- [ ] Removi os secrets hardcoded de `app-secrets-hardcoded.js` usando `process.env` e `.env.example`
- [ ] Enviei a solução do Estudo de Caso no **Google Forms 2**
