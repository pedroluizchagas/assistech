# ADR-0002: Multi-Tenant Schema-Per-Tenant

## Status
Aprovado

## Contexto
Precisamos definir a estratégia de multi-tenancy para o SaaS, considerando isolamento de dados, performance, escalabilidade e manutenibilidade.

## Decisão
Adotamos a estratégia **Schema-Per-Tenant** no PostgreSQL com as seguintes características:

### 1. Estratégia de Isolamento
- **Schema-Per-Tenant**: Cada tenant tem seu próprio schema no PostgreSQL
- **Database-Per-Tenant**: Para tenants enterprise com alta demanda
- **Shared Database**: Para tenants pequenos e médios

### 2. Implementação Técnica

#### 2.1 Estrutura de Schemas
```sql
-- Schema padrão para configurações globais
CREATE SCHEMA public;

-- Schemas por tenant
CREATE SCHEMA tenant_123;
CREATE SCHEMA tenant_456;
```

#### 2.2 Tabelas por Schema
```sql
-- Cada tenant tem suas próprias tabelas
CREATE TABLE tenant_123.tenants (...);
CREATE TABLE tenant_123.orders (...);
CREATE TABLE tenant_123.inventory (...);
```

#### 2.3 Middleware de Roteamento
```typescript
// Middleware para determinar schema baseado no tenant
app.use((req, res, next) => {
  const tenantId = req.headers['x-tenant-id'];
  req.schema = `tenant_${tenantId}`;
  next();
});
```

### 3. Vantagens

#### 3.1 Isolamento
- **Dados**: Isolamento completo entre tenants
- **Performance**: Queries não interferem entre tenants
- **Segurança**: Acesso controlado por schema
- **Backup**: Backup individual por tenant

#### 3.2 Escalabilidade
- **Horizontal**: Migração de tenants para databases separados
- **Vertical**: Otimização por tenant
- **Sharding**: Distribuição geográfica

#### 3.3 Compliance
- **GDPR**: Dados isolados facilitam compliance
- **Auditoria**: Logs separados por tenant
- **Retenção**: Políticas específicas por tenant

### 4. Desvantagens

#### 4.1 Complexidade
- **Migrations**: Mais complexas com múltiplos schemas
- **Queries**: Necessidade de prefixar schema
- **Tooling**: Ferramentas precisam suportar schemas

#### 4.2 Recursos
- **Storage**: Overhead de metadados por schema
- **Connections**: Pool de conexões por tenant
- **Memory**: Cache separado por tenant

## Alternativas Consideradas

### 1. Shared Database, Shared Schema
```sql
-- Tabelas com tenant_id
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  tenant_id UUID NOT NULL,
  customer_name VARCHAR(100),
  ...
);
```
**Prós**: Simplicidade, menos overhead
**Contras**: Isolamento limitado, performance degradada

### 2. Database-Per-Tenant
```sql
-- Cada tenant em database separado
CREATE DATABASE tenant_123;
CREATE DATABASE tenant_456;
```
**Prós**: Máximo isolamento, performance ótima
**Contras**: Complexidade extrema, custo alto

### 3. Row-Level Security (RLS)
```sql
-- PostgreSQL RLS
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON orders
  FOR ALL USING (tenant_id = current_setting('app.tenant_id'));
```
**Prós**: Isolamento nativo, flexibilidade
**Contras**: Complexidade, overhead de performance

## Implementação

### Fase 1: Setup Inicial
1. **Migration System**: Suporte a múltiplos schemas
2. **Tenant Provisioning**: Criação automática de schemas
3. **Connection Pooling**: Pool por tenant
4. **Monitoring**: Métricas por schema

### Fase 2: Otimizações
1. **Caching**: Cache por tenant
2. **Indexing**: Índices específicos por tenant
3. **Partitioning**: Partições por tenant
4. **Backup**: Backup individual

### Fase 3: Enterprise Features
1. **Database-Per-Tenant**: Para tenants enterprise
2. **Geo-Distribution**: Schemas em regiões diferentes
3. **Compliance**: Políticas específicas por tenant

## Código de Exemplo

### 1. Tenant Middleware
```typescript
export class TenantMiddleware {
  static async handle(req: Request, res: Response, next: NextFunction) {
    const tenantId = req.headers['x-tenant-id'] as string;
    
    if (!tenantId) {
      return res.status(400).json({ error: 'Tenant ID required' });
    }
    
    // Valida tenant
    const tenant = await TenantService.getById(tenantId);
    if (!tenant || tenant.status !== 'ACTIVE') {
      return res.status(403).json({ error: 'Invalid tenant' });
    }
    
    // Define schema
    req.schema = `tenant_${tenantId}`;
    req.tenantId = tenantId;
    
    next();
  }
}
```

### 2. Database Connection
```typescript
export class DatabaseService {
  static async getConnection(tenantId: string) {
    const schema = `tenant_${tenantId}`;
    
    return await prisma.$extends({
      query: {
        $allModels: {
          async $allOperations({ args, query, operation, model }) {
            // Prefixa schema em todas as queries
            if (args?.where) {
              args.where = { ...args.where, _schema: schema };
            }
            return query(args);
          },
        },
      },
    });
  }
}
```

### 3. Migration System
```typescript
export class TenantMigrationService {
  static async createTenantSchema(tenantId: string) {
    const schema = `tenant_${tenantId}`;
    
    await prisma.$executeRaw`CREATE SCHEMA IF NOT EXISTS ${schema}`;
    await prisma.$executeRaw`SET search_path TO ${schema}`;
    
    // Executa migrations no schema do tenant
    await this.runMigrations(schema);
  }
}
```

## Métricas de Monitoramento

### 1. Performance
- **Query Time**: Tempo médio por schema
- **Connection Pool**: Utilização por tenant
- **Lock Contention**: Locks por schema

### 2. Storage
- **Schema Size**: Tamanho por tenant
- **Index Usage**: Utilização de índices
- **Vacuum Stats**: Estatísticas de limpeza

### 3. Business
- **Active Tenants**: Número de tenants ativos
- **Data Growth**: Crescimento por tenant
- **Migration Success**: Taxa de sucesso de migrations

## Conclusão
A estratégia Schema-Per-Tenant oferece o melhor equilíbrio entre isolamento, performance e manutenibilidade para nosso SaaS de assistência técnica. 