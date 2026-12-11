# Estudo de Caso — Aula 12 (10/12/2026)

## Cenário: *"Vazou a Chave, Caiu o Deploy e Passou um IDOR"*

### Contexto
Na sexta-feira à tarde, um desenvolvedor da equipe **SenacPay** subiu um commit direto na branch `main` (sem Pull Request e sem CI rodando). Três coisas aconteceram em sequência:

1. **Segredo exposto (Secrets):** O commit continha a chave real de produção do gateway de pagamento (`sk_live_998877...`) hardcoded no arquivo `pagamento.js`. O repositório é público no GitHub para parceiros.
2. **Deploy quebrado:** O novo recurso de "Pix Parcelado" começou a retornar erro `500` para 40% dos clientes, exibindo na tela o **stack trace completo do banco de dados** (OWASP A10).
3. **Falha de Autorização (OWASP A01):** Um cliente percebeu que, ao alterar `/api/recibos/1042` para `/api/recibos/1043` na URL, conseguia baixar o recibo fiscal de outro usuário.

Um colega sugeriu: *"É só rodar `git reset --hard HEAD~1 && git push --force`, apagar a chave num novo commit e pedir para o cliente não trocar o número da URL!"*

---

### Sua Missão (Em Squad)
Elabore um **Plano de Resposta e Correção Técnica** cobrindo os 4 pilares aprendidos hoje (e conectando com a UC12):

1. **Contenção Imediata (Secrets + Deploy Seguro):**
   - Por que a sugestão do colega (`git push --force` + apagar a chave num novo commit) é perigosa? **a chave ja esta com invasor e apagar não surte efeitos**
   - Qual a sequência correta para **revogar/rotacionar** a chave vazada e desfazer o deploy quebrado (`git revert` vs **Feature Flag** / **Canary**)?**revogar -> rotacionar -> verificar os logs procurando ips invalidos -> limpar historico e voltar para a verção antiga**
2. **Correção de Segurança (OWASP Top 10:2025):**
   - Como corrigir o **IDOR (A01)** na rota `/api/recibos/:id`? **compara o id do dono do pedigo e não o id do pedido**
   - Como corrigir o vazamento de stack trace (**A10**) mantendo a observabilidade interna (logs JSON com `trace_id`)?**ocultar detalhes internos e registra logs corretamente e monitorar alertas**
3. **Prevenção Estrutural (CI/CD + Supply Chain):**
   - Quais verificações automáticas você colocaria no **GitHub Actions** (`npm ci`, `npm test`, scanner de secrets, bloqueio de merge na `main`) para isso nunca mais acontecer? **varreduras do secrets -> usar o npm ci -> Fixar SHA de actions de terceiros -> Restringir permição de redes**
   - Como o **Dependabot (A03)** ajuda a proteger as dependências do projeto?
4. **Teste de Regressão (Conexão com Aula 10):**
   - Descreva 1 teste automatizado (Red → Green) que você adicionaria para garantir que o IDOR nunca mais volte em futuros deploys.

---

## Atividade Extra (Para quem terminar antes)

Projete uma política de **Canary Release + Error Budget**:
- Se a nova versão do "Pix Parcelado" for liberada primeiro para **5% dos usuários** (Canary) e o SLI de sucesso cair abaixo de **99,5%**, qual ação automática o pipeline/monitoramento deve disparar?
- Escreva o trecho YAML do job no GitHub Actions que falha o build caso `process.env` não esteja sendo usado ou se `npm audit --audit-level=high` encontrar vulnerabilidades críticas.
