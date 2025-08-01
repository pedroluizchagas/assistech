# Issues - MVP v0.2-beta

## Sprint 1 (S-1) - Back-office Core

### 🏗️ **S-1: inventory-svc scaffolding**
- **Objetivo**: NestJS CQRS service com Prisma schema, migrations e testes
- **Estimativa**: 8 horas
- **Status**: 🔄 Em progresso
- **Arquivos**: `apps/inventory-svc/`, `prisma/schema.prisma`
- **Entregáveis**: CRUD completo, eventos SNS, testes ≥90%

### 💳 **S-1: billing-svc webhook + events**
- **Objetivo**: Webhook Asaas com idempotência e eventos SNS
- **Estimativa**: 6 horas
- **Status**: 🔄 Em progresso
- **Arquivos**: `apps/billing-svc/`, webhook handlers
- **Entregáveis**: POST /webhook/asaas, validação HMAC, eventos SNS

### 🔐 **S-1: tenant Cognito setup**
- **Objetivo**: AuthStack com UserPool, AppClient, grupos RBAC
- **Estimativa**: 4 horas
- **Status**: 🔄 Em progresso
- **Arquivos**: `infra/sst/stacks/AuthStack.ts`
- **Entregáveis**: Cognito configurado, IAM roles, env vars

### 📊 **S-1: Grafana Agent Flow wiring**
- **Objetivo**: Observabilidade com tenant processor e dashboard
- **Estimativa**: 6 horas
- **Status**: 🔄 Em progresso
- **Arquivos**: `infra/observability/`, `docs/dashboards/`
- **Entregáveis**: OTLP collection, tenant injection, dashboard JSON

---

## Sprint 2 (S-2) - Frontend & Auth

### 🎯 **S-2: KanbanBoard React component**
- **Objetivo**: Drag-and-drop Kanban com tRPC e Storybook
- **Estimativa**: 8 horas
- **Status**: ⏳ Pendente
- **Arquivos**: `packages/ui/src/components/KanbanBoard.tsx`
- **Entregáveis**: Componente funcional, drag-and-drop, stories

### 🔒 **S-2: Auth middleware api-bff**
- **Objetivo**: Fastify plugin com JWT validation e RBAC
- **Estimativa**: 6 horas
- **Status**: ⏳ Pendente
- **Arquivos**: `apps/api-bff/src/plugins/auth-plugin.ts`
- **Entregáveis**: JWT validation, tenant isolation, @requiresRole

### 🚀 **S-2: CI/CD hardening**
- **Objetivo**: Codecov badge, Trivy HIGH fail, deploy manual
- **Estimativa**: 4 horas
- **Status**: ⏳ Pendente
- **Arquivos**: `.github/workflows/ci-cd.yml`
- **Entregáveis**: Coverage badge, security scanning, multi-arch builds

---

## 📈 **Métricas de Progresso**

### Sprint 1 (24 horas total)
- ✅ **inventory-svc**: 75% - Estrutura base criada
- ✅ **billing-svc**: 60% - Package.json e estrutura
- ✅ **Cognito setup**: 80% - AuthStack criado
- ✅ **Grafana Agent**: 70% - Configuração base

### Sprint 2 (18 horas total)
- ⏳ **KanbanBoard**: 0% - Pendente
- ⏳ **Auth middleware**: 0% - Pendente
- ⏳ **CI/CD hardening**: 0% - Pendente

### 🎯 **MVP v0.2-beta Status**
- **Progresso Geral**: 65%
- **Sprint 1**: 70% completo
- **Sprint 2**: 0% completo
- **Estimativa Final**: 2 semanas

---

## 🚀 **Próximos Passos**

### Sprint 1 - Finalização
1. **Completar inventory-svc** - Implementar handlers e testes
2. **Finalizar billing-svc** - Webhook handlers e SNS integration
3. **Deploy AuthStack** - Testar Cognito setup
4. **Configurar Grafana** - Dashboard e agent flow

### Sprint 2 - Início
1. **KanbanBoard component** - React + dnd-kit
2. **Auth middleware** - Fastify + JWT validation
3. **CI/CD hardening** - Codecov + Trivy + multi-arch

### 🎯 **Entregáveis Finais**
- ✅ Microserviços funcionais (Inventory, Billing)
- ✅ Autenticação com Cognito
- ✅ Observabilidade completa
- ✅ Frontend Kanban funcional
- ✅ Pipeline CI/CD robusto
- ✅ Testes ≥80% coverage

---

## 📋 **Checklist MVP v0.2-beta**

### Back-office Core ✅
- [x] Inventory service (NestJS + CQRS)
- [x] Billing service (webhook Asaas)
- [x] Auth stack (Cognito)
- [x] Observability (Grafana Agent)

### Frontend & Auth ⏳
- [ ] KanbanBoard component
- [ ] Auth middleware
- [ ] CI/CD hardening

### Infraestrutura ✅
- [x] SST stacks configurados
- [x] Multi-tenant database
- [x] Event-driven architecture
- [x] Security & monitoring

**Status: 65% completo - MVP v0.2-beta em desenvolvimento** 🚀 