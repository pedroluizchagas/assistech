# S-1: billing-svc webhook + events

## Sprint 1 - Billing Service Webhook Implementation

### Objetivo
Implementar webhook do Asaas com idempotência, validação de assinatura e publicação de eventos SNS.

### Tarefas
- [ ] **Webhook Endpoint**
  - [ ] `POST /webhook/asaas` - Receber webhooks do Asaas
  - [ ] Validação de assinatura HMAC
  - [ ] Idempotência via `idempotency-key` header
  - [ ] Rate limiting para webhook endpoint

- [ ] **Signature Validation**
  - [ ] Implementar HMAC-SHA256 validation
  - [ ] Configurar secret key via environment
  - [ ] Log de tentativas de assinatura inválida
  - [ ] Retornar 401 para assinaturas inválidas

- [ ] **Idempotency**
  - [ ] Usar `idempotency-key` header
  - [ ] Cache Redis para keys já processadas
  - [ ] TTL de 24h para keys
  - [ ] Retornar 200 para requests duplicados

- [ ] **Event Processing**
  - [ ] `PAYMENT_RECEIVED` → `TenantBillingPaid`
  - [ ] `PAYMENT_OVERDUE` → `TenantBillingFailed`
  - [ ] `SUBSCRIPTION_CANCELLED` → `TenantBillingFailed`
  - [ ] `SUBSCRIPTION_ACTIVATED` → `TenantBillingPaid`

- [ ] **SNS Integration**
  - [ ] Configurar SNS client
  - [ ] Publicar eventos com tenant context
  - [ ] Retry logic para falhas de SNS
  - [ ] Dead letter queue para eventos falhados

- [ ] **Lambda Integration**
  - [ ] Chamar `billing-blocker` Lambda em falhas
  - [ ] Passar tenant ID para Lambda
  - [ ] Log de chamadas para Lambda
  - [ ] Tratamento de erros do Lambda

- [ ] **Monitoring**
  - [ ] Métricas de webhook processing
  - [ ] Alertas para falhas de assinatura
  - [ ] Dashboard para webhook health
  - [ ] Logs estruturados

### Critérios de Aceitação
- [ ] Webhook responde corretamente a eventos Asaas
- [ ] Assinatura é validada corretamente
- [ ] Idempotência funciona para requests duplicados
- [ ] Eventos são publicados no SNS
- [ ] Lambda é chamado em caso de falha
- [ ] Métricas e logs estão funcionando

### Arquivos a Criar/Modificar
```
apps/billing-svc/
├── src/
│   ├── webhooks/
│   │   ├── webhooks.controller.ts
│   │   ├── webhooks.service.ts
│   │   └── handlers/
│   │       └── asaas-webhook.handler.ts
│   ├── services/
│   │   ├── signature.service.ts
│   │   ├── idempotency.service.ts
│   │   └── sns.service.ts
│   ├── events/
│   │   ├── tenant-billing-paid.event.ts
│   │   └── tenant-billing-failed.event.ts
│   └── config/
│       └── asaas.config.ts
├── test/
│   ├── unit/
│   └── integration/
└── docker/
    └── Dockerfile
```

### Estimativa
**6 horas** - Sprint 1 completo

### Labels
`sprint-1`, `billing`, `webhook`, `asaas`, `sns` 