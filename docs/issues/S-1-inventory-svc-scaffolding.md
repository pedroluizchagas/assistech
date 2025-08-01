# S-1: inventory-svc scaffolding

## Sprint 1 - Inventory Service Scaffolding

### Objetivo
Gerar estrutura completa do NestJS CQRS service com Prisma schema, migrations e testes.

### Tarefas
- [ ] **NestJS Setup**
  - [ ] Criar estrutura base do NestJS
  - [ ] Configurar CQRS module
  - [ ] Setup Prisma client
  - [ ] Configurar EventEmitter

- [ ] **Prisma Schema**
  - [ ] Definir modelo `Part` com multi-tenancy
  - [ ] Criar modelo `StockMovement` para auditoria
  - [ ] Definir modelo `StockAlert` para notificações
  - [ ] Configurar índices e constraints

- [ ] **Migrations**
  - [ ] Gerar migration inicial
  - [ ] Testar rollback/rollforward
  - [ ] Validar schema-per-tenant

- [ ] **CQRS Implementation**
  - [ ] Commands: `CreatePart`, `UpdatePart`, `DeletePart`
  - [ ] Queries: `GetPart`, `ListParts`, `GetStockLow`
  - [ ] Events: `PartCreated`, `PartUpdated`, `PartDeleted`
  - [ ] Handlers para cada command/query

- [ ] **API Endpoints**
  - [ ] `POST /parts` - Criar peça
  - [ ] `GET /parts` - Listar peças (com filtros)
  - [ ] `GET /parts/:id` - Buscar peça específica
  - [ ] `PATCH /parts/:id` - Atualizar peça
  - [ ] `DELETE /parts/:id` - Deletar peça
  - [ ] `GET /parts/stock/low` - Alertas de estoque baixo

- [ ] **Event Publishing**
  - [ ] `PartReserved` - Quando peça é reservada
  - [ ] `PartConsumed` - Quando peça é consumida
  - [ ] `StockLow` - Quando estoque fica abaixo do mínimo
  - [ ] Integração com SNS para eventos

- [ ] **Testes**
  - [ ] Unit tests para commands/queries
  - [ ] Integration tests para endpoints
  - [ ] E2E tests para fluxos completos
  - [ ] Coverage ≥90%

### Critérios de Aceitação
- [ ] Service compila sem erros
- [ ] Todos os endpoints respondem corretamente
- [ ] Eventos são publicados no SNS
- [ ] Testes passam com ≥90% coverage
- [ ] Prisma migrations funcionam
- [ ] Multi-tenancy isolado por `tenantId`

### Arquivos a Criar/Modificar
```
apps/inventory-svc/
├── src/
│   ├── commands/
│   │   ├── create-part.command.ts
│   │   ├── update-part.command.ts
│   │   └── delete-part.command.ts
│   ├── queries/
│   │   ├── get-part.query.ts
│   │   ├── list-parts.query.ts
│   │   └── get-stock-low.query.ts
│   ├── events/
│   │   ├── part-created.event.ts
│   │   ├── part-updated.event.ts
│   │   └── part-deleted.event.ts
│   └── handlers/
│       ├── create-part.handler.ts
│       ├── update-part.handler.ts
│       ├── delete-part.handler.ts
│       ├── get-part.handler.ts
│       ├── list-parts.handler.ts
│       └── get-stock-low.handler.ts
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── test/
    ├── unit/
    ├── integration/
    └── e2e/
```

### Estimativa
**8 horas** - Sprint 1 completo

### Labels
`sprint-1`, `inventory`, `nestjs`, `cqrs`, `prisma` 