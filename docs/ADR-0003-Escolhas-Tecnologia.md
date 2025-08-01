# ADR-0003: Escolhas de Tecnologia por Camada

## Status
Aprovado

## Contexto
Precisamos justificar as escolhas de tecnologia para cada camada do sistema, considerando performance, produtividade, ecossistema e manutenibilidade.

## Decisões por Camada

### 1. Frontend Web: React 18 + Vite

#### Decisão
Adotamos **React 18 + Vite + TypeScript** para o frontend web.

#### Justificativa
- **React 18**: Concorrência, Suspense, Server Components
- **Vite**: Build ultra-rápido, HMR instantâneo
- **TypeScript**: Type safety, melhor DX
- **Tailwind CSS**: Utility-first, design system consistente
- **shadcn/ui**: Componentes acessíveis e customizáveis

#### Alternativas Consideradas
- **Next.js**: Overkill para nosso caso, complexidade desnecessária
- **Vue.js**: Menor ecossistema, menos desenvolvedores
- **Svelte**: Imaturo, ferramentas limitadas

#### Métricas de Sucesso
- Build time < 30s
- Bundle size < 500KB
- Lighthouse score > 90

### 2. API Gateway / BFF: Fastify

#### Decisão
Adotamos **Fastify** como servidor principal do BFF.

#### Justificativa
- **Performance**: 2x mais rápido que Express
- **TypeScript**: Suporte nativo
- **Schema Validation**: JSON Schema integrado
- **Plugin System**: Ecossistema rico
- **Low Memory**: Footprint pequeno

#### Alternativas Consideradas
- **Express**: Mais lento, menos type-safe
- **Koa**: Menos plugins, ecossistema menor
- **Hapi**: Overkill, complexidade desnecessária

#### Métricas de Sucesso
- Throughput > 50k req/s
- Latência < 10ms
- Memory usage < 100MB

### 3. Microserviços: NestJS + Go

#### Decisão
- **NestJS** para serviços de negócio (inventory, billing)
- **Go** para serviços de alta performance (chat, workers)

#### Justificativa

##### NestJS
- **Arquitetura**: Clean Architecture, DDD
- **Dependency Injection**: IoC container
- **Decorators**: Metaprogramação poderosa
- **OpenAPI**: Documentação automática
- **Testing**: Suporte robusto a testes

##### Go
- **Performance**: Concorrência nativa
- **Memory**: Garbage collection eficiente
- **WebSocket**: Suporte nativo
- **Deployment**: Binário único
- **Observability**: Telemetria nativa

#### Alternativas Consideradas
- **Spring Boot**: Overkill, JVM overhead
- **FastAPI**: Menos maduro que NestJS
- **Node.js**: Menos performático que Go para I/O intensivo

#### Métricas de Sucesso
- NestJS: < 100ms latency
- Go: < 50ms latency, 10k concurrent connections

### 4. AI Pipeline: Python FastAPI

#### Decisão
Adotamos **Python FastAPI** para o pipeline de IA.

#### Justificativa
- **ML Ecosystem**: TensorFlow, PyTorch, scikit-learn
- **FastAPI**: Performance próxima ao Go
- **Pydantic**: Validação automática
- **Async/Await**: Concorrência nativa
- **OpenAI**: Integração oficial

#### Alternativas Consideradas
- **Node.js**: Ecossistema ML limitado
- **Go**: Menos bibliotecas ML
- **Java**: Overhead, menos produtivo

#### Métricas de Sucesso
- Latência < 200ms para inferência
- Throughput > 100 req/s
- Memory usage < 2GB

### 5. Database: PostgreSQL + Aurora

#### Decisão
Adotamos **PostgreSQL 15** com **Aurora Serverless v2**.

#### Justificativa
- **ACID**: Consistência forte
- **JSON**: Suporte nativo
- **Extensions**: PostGIS, pg_trgm
- **Multi-tenancy**: Schemas nativos
- **Aurora**: Auto-scaling, backup automático

#### Alternativas Consideradas
- **MySQL**: Menos features, performance inferior
- **MongoDB**: Sem ACID, complexidade
- **DynamoDB**: Vendor lock-in, menos flexível

#### Métricas de Sucesso
- Query time < 100ms
- Availability > 99.9%
- Storage efficiency > 80%

### 6. Cache: Redis ElastiCache

#### Decisão
Adotamos **Redis** com **ElastiCache**.

#### Justificativa
- **Performance**: In-memory, < 1ms
- **Data Structures**: Strings, Lists, Sets, Hashes
- **Persistence**: RDB + AOF
- **Clustering**: Redis Cluster
- **ElastiCache**: Managed, auto-failover

#### Alternativas Consideradas
- **Memcached**: Menos features
- **Hazelcast**: Complexidade, overhead
- **In-memory**: Sem persistência

#### Métricas de Sucesso
- Hit rate > 90%
- Latência < 1ms
- Memory usage < 80%

### 7. Message Queue: SNS + SQS

#### Decisão
Adotamos **AWS SNS + SQS** para mensageria.

#### Justificativa
- **SNS**: Pub/Sub, fan-out
- **SQS**: Reliable delivery, DLQ
- **Managed**: Sem infraestrutura
- **Integration**: Lambda, ECS
- **Monitoring**: CloudWatch nativo

#### Alternativas Consideradas
- **Kafka**: Complexidade, overhead
- **RabbitMQ**: Self-managed
- **Redis Streams**: Menos features

#### Métricas de Sucesso
- Message delivery > 99.9%
- Latência < 100ms
- Throughput > 10k msg/s

### 8. Infrastructure: AWS SST

#### Decisão
Adotamos **SST (Serverless Stack)** para IaC.

#### Justificativa
- **CDK**: TypeScript, type safety
- **Serverless**: Pay-per-use
- **Developer Experience**: Live reload, console
- **Constructs**: Reutilização
- **AWS Native**: Integração profunda

#### Alternativas Consideradas
- **Terraform**: Menos type-safe, mais verboso
- **CloudFormation**: Menos produtivo
- **Kubernetes**: Overkill, complexidade

#### Métricas de Sucesso
- Deploy time < 10min
- Infrastructure cost < $500/month
- Developer productivity > 80%

### 9. Observability: Grafana Agent Flow

#### Decisão
Adotamos **Grafana Agent Flow** para telemetria.

#### Justificativa
- **Go**: Performance, baixo overhead
- **Flow**: Configuração declarativa
- **OTel**: Padrão da indústria
- **Grafana Cloud**: Managed, integrado
- **Multi-protocol**: OTLP, Prometheus, Loki

#### Alternativas Consideradas
- **Prometheus**: Self-managed, complexidade
- **Datadog**: Vendor lock-in, custo alto
- **New Relic**: Menos flexível

#### Métricas de Sucesso
- Agent overhead < 5%
- Data retention > 30 days
- Alert response < 5min

## Trade-offs Gerais

### 1. Type Safety vs Flexibility
- **TypeScript**: Type safety em toda stack
- **Go**: Type safety nativo
- **Python**: Type hints opcionais

### 2. Performance vs Developer Experience
- **Go**: Máxima performance
- **NestJS**: Boa performance + DX
- **FastAPI**: Performance + produtividade

### 3. Vendor Lock-in vs Managed Services
- **AWS**: Lock-in aceitável para managed services
- **Multi-cloud**: Complexidade desnecessária
- **Self-hosted**: Overhead de manutenção

## Roadmap de Evolução

### Fase 1: MVP (Meses 1-3)
- React + Fastify + PostgreSQL
- Observabilidade básica
- Deploy manual

### Fase 2: Microserviços (Meses 4-6)
- NestJS + Go services
- Redis cache
- SNS/SQS messaging

### Fase 3: AI + Otimizações (Meses 7-9)
- Python AI pipeline
- Advanced observability
- Auto-scaling

### Fase 4: Enterprise (Meses 10-12)
- Multi-region
- Advanced security
- Compliance features

## Conclusão
As escolhas de tecnologia foram baseadas em:
1. **Performance**: Go para I/O intensivo
2. **Developer Experience**: TypeScript, React, NestJS
3. **Ecosystem**: Python para ML, PostgreSQL para dados
4. **Managed Services**: AWS para infraestrutura
5. **Observability**: Grafana para telemetria

Esta stack oferece o melhor equilíbrio entre performance, produtividade e manutenibilidade para nosso SaaS de assistência técnica. 