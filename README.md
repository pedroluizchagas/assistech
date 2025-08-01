# Assistência Técnica SaaS

[![Codecov](https://codecov.io/gh/assistencia-tecnica/saas/branch/main/graph/badge.svg)](https://codecov.io/gh/assistencia-tecnica/saas)

SaaS completo para gestão de assistência técnica de smartphones, construído com arquitetura hexagonal e multi-tenant.

## 🏗️ Arquitetura

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Fastify (BFF) + NestJS (microserviços) + Go (chat/workers)
- **AI**: Python FastAPI + Whisper/LLM
- **Infra**: AWS SST + ECS Fargate + Aurora Serverless
- **Observabilidade**: Grafana Agent Flow + Grafana Cloud

## 🚀 Quick Start

```bash
# Instalar dependências
make install

# Subir ambiente de desenvolvimento
make dev

# Executar testes
make test

# Deploy para produção
make deploy
```

## 📁 Estrutura do Projeto

```
apps/
  api-bff/              # Fastify + GraphQL + tRPC
  chat-service/         # Go WebSocket service
  inventory-svc/        # NestJS + CQRS + Prisma
  billing-svc/          # NestJS + Asaas webhooks
  ai-pipeline/          # Python FastAPI + AI
infra/
  observability/        # Grafana Agent Flow
  sst/                  # IaC stacks (Data, Auth, API, Chat, Worker)
packages/
  proto/                # Protocol Buffers
  domain-ts/            # Entidades e use-cases
  ui/                   # React components (Kanban Board)
```

## 🛠️ Comandos Makefile

- `make install` - Instala todas as dependências
- `make dev` - Inicia ambiente de desenvolvimento
- `make test` - Executa todos os testes
- `make lint` - Executa linting
- `make build` - Build de todos os serviços
- `make deploy` - Deploy para AWS
- `make clean` - Limpa arquivos temporários

## 🔧 Tecnologias

- **TypeScript 5** - Linguagem principal
- **Go 1.22** - Serviços de alta performance
- **Python 3.11** - Pipeline de IA
- **React 18** - Frontend
- **NestJS** - Microserviços
- **FastAPI** - API Python
- **PostgreSQL** - Banco principal
- **DynamoDB** - Event Store
- **AWS SST** - Infraestrutura

## 📊 Cobertura de Testes

![Test Coverage](https://img.shields.io/badge/test%20coverage-85%25-green)

## 🔐 Segurança

- JWT + RBAC por tenant
- KMS encryption at rest
- WAF managed rules
- Secrets via Parameter Store

## 📈 Observabilidade

- Grafana Agent Flow para coleta
- Traces via Tempo
- Logs via Loki
- Métricas via Prometheus

## 🚀 Deploy

```bash
# Deploy para desenvolvimento
make deploy-dev

# Deploy para produção
make deploy-prod
```

## 📝 Documentação

- [ADR-0001 - Arquitetura de Alto Nível](./docs/ADR-0001-Arquitetura-Alta-Nivel.md)
- [ADR-0002 - Multi-Tenant Schema-Per-Tenant](./docs/ADR-0002-Multi-Tenant-Schema-Per-Tenant.md)
- [ADR-0003 - Escolhas de Tecnologia](./docs/ADR-0003-Escolhas-Tecnologia.md)
- [ADR-0004 - Estratégia de Autenticação](./docs/ADR-0004-Auth-Strategy.md)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.
