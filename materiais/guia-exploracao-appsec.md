# Guia de Exploração e Correção AppSec (OWASP 2025)

1. **Testar IDOR (A01):** Usuário `10` acessando pedido do usuário `20`:
   `curl -H "x-user-id: 10" http://localhost:3002/pedidos/2`
   → *Correção:* retornar `403 Forbidden` se `pedido.donoId !== usuarioLogadoId`.
2. **Testar Vazamento de Exceção (A10):**
   `curl http://localhost:3002/pedidos/999`
   → *Correção:* logar `err.stack` internamente e retornar apenas `{ error: "Erro interno", correlation_id }` ao cliente.
3. **Testar Injection (A05):**
   `curl "http://localhost:3002/busca?q=' OR '1'='1"`
   → *Correção:* usar query parametrizada (`SELECT * FROM produtos WHERE nome = ?`, `[q]`).
