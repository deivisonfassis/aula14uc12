# Alertas Acionáveis & Runbook Resumido

| Alerta | Condição (Golden Signal) | Severidade | Ação Imediata (Runbook) |
| :--- | :--- | :---: | :--- |
| **Alta Taxa de Erros** | `erros5xx / trafego > 5%` por 5 min | P1 | Checar logs JSON recentes e último deploy; avaliar rollback. |
| **Latência p95 Alta** | `latenciaP95Ms > 500ms` | P2 | Verificar saturação de banco/CPU e traces lentos. |
