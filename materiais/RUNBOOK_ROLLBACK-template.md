# Runbook de Rollback de Emergência

1. Confirmar o incidente nos logs/métricas e avisar o squad no canal.
2. **Se for Feature Flag:** Desligar a flag correspondente imediatamente (`false`).
3. **Se for Código na `main`:** Executar `git revert <hash-do-merge> --no-edit` e abrir PR emergencial.
4. Validar `/health` após o deploy e iniciar o Blameless Postmortem.
