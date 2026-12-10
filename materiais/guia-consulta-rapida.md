# Guia de Consulta Rápida do Aluno — Aula 12 (10/12/2026)
> **Use este material durante a Pesquisa e o Mão na Massa para consultar conceitos, sintaxes e correções prontas!**

---

## 1. CI/CD com GitHub Actions & Quality Gates

- **CI (Integração Contínua):** roda lint, testes e build automaticamente a cada push/PR em máquina limpa (`ubuntu-latest`).
- **Continuous Delivery vs. Deployment:** Delivery gera entrega pronta (aprovação manual); Deployment publica direto em produção.
- **Quality Gate:** verificação automática que **barra o merge** se um teste ou lint falhar (via *Branch Protection Rules*).
- **Estrutura mínima (`.github/workflows/ci.yml`):**
  ```yaml
  name: CI Quality Gate
  on: [push, pull_request]
  permissions:
    contents: read   # Princípio do menor privilégio!
  jobs:
    testes:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - run: npm ci && node --test
  ```

---

## 2. Rollback Seguro, Feature Flags, Blue-Green & Canary

- **`git revert <hash>` vs. `git reset`:**
  - Na `main` (compartilhada), **NUNCA** use `git reset --hard` + `push --force`.
  - Use **`git revert <hash>`**: cria um novo commit desfazendo o erro com histórico auditável!
- **Banco de Dados:** nunca dê `DROP COLUMN` no mesmo deploy que remove o uso no código (quebra rollback). Use *Expand-and-Contract*.
- **Blue-Green Deploy:** dois ambientes idênticos (`Blue` atual, `Green` nova versão). Vira a chave; se falhar, volta para `Blue` em 1s.
- **Canary Release:** libera a nova versão para `5%` dos usuários, monitora erros/latência e só depois expande para `100%`.
- **Feature Flags:** separam **Deploy** (subir código) de **Release** (ativar para o usuário). Se der erro, desliga a flag (`false`) sem novo deploy!

---

## 3. Segurança AppSec — OWASP Top 10:2025

| Categoria | O que é | Como corrigir no código |
| :--- | :--- | :--- |
| **A01 Broken Access Control (IDOR)** | Usuário `10` acessa `/pedidos/2` que pertence ao usuário `20`. | Checar no Back-End: `if (pedido.donoId !== usuarioLogadoId) return 403;` (*Fail-Closed*) |
| **A02 Security Misconfiguration** | `Access-Control-Allow-Origin: *` ou falta de headers de proteção. | Restringir CORS à origem oficial e usar headers de segurança (`Helmet`). |
| **A03 Software Supply Chain** | Pacotes vulneráveis (CVEs) ou ataques na esteira de build. | Rodar `npm audit`, ativar **Dependabot** (`.github/dependabot.yml`) e usar SBOM. |
| **A05 Injection (SQLi/XSS)** | Concatenar entrada do usuário na query: `"WHERE nome = '" + q + "'"`. | Usar sempre **Queries Parametrizadas**: `db.query("... WHERE nome = ?", [q])`. |
| **A10 Mishandling of Exceptional Conditions** | Devolver `err.stack` ou dados do banco no JSON de erro `500`. | No `catch`, logar `err.stack` apenas internamente e responder `{ error: "Erro interno" }`. |

---

## 4. Gestão de Secrets (`.env` e Vazamentos no Git)

- **Regra:** `.env` vai **SEMPRE** no `.gitignore`. No Git, suba apenas `.env.example` com valores fictícios (`DB_PASSWORD=troque_aqui`).
- **Carregando `.env` nativamente no Node 22:** `node --env-file=.env arquivo.js`.
- **Se uma chave vazou no Git:** apagar no próximo commit **NÃO resolve** (fica no histórico!). **1º passo imediato:** **REVOGAR / ROTACIONAR a chave** no painel do provedor!
