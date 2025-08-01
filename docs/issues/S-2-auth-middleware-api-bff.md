# S-2: Auth middleware api-bff

## Sprint 2 - Fastify Authentication Middleware

### Objetivo
Implementar middleware de autenticação no API BFF com validação JWT, tenant isolation e decorator `@requiresRole`.

### Tarefas
- [ ] **JWT Validation**
  - [ ] Validar tokens Cognito
  - [ ] Verificar assinatura
  - [ ] Validar claims (sub, email, tenantId, groups)
  - [ ] Cache de JWKS keys
  - [ ] Token refresh logic

- [ ] **Tenant Isolation**
  - [ ] Extrair `x-tenant-id` header
  - [ ] Validar tenant ID do JWT
  - [ ] Injetar tenant context na request
  - [ ] Block requests sem tenant ID
  - [ ] Log de tentativas de bypass

- [ ] **Role-Based Access Control**
  - [ ] Implementar decorator `@requiresRole`
  - [ ] Validar grupos do JWT
  - [ ] Check permissions por endpoint
  - [ ] Fallback para roles padrão
  - [ ] Audit log de acessos

- [ ] **Fastify Plugin**
  - [ ] Criar `auth-plugin.ts`
  - [ ] Registrar middleware global
  - [ ] Configurar error handlers
  - [ ] Setup rate limiting por tenant
  - [ ] Health check endpoint

- [ ] **Error Handling**
  - [ ] 401 Unauthorized para tokens inválidos
  - [ ] 403 Forbidden para roles insuficientes
  - [ ] 400 Bad Request para tenant inválido
  - [ ] Logs estruturados de erros
  - [ ] Metrics para auth failures

- [ ] **Testing**
  - [ ] Unit tests para JWT validation
  - [ ] Integration tests para middleware
  - [ ] E2E tests para auth flow
  - [ ] Mock Cognito responses

### Critérios de Aceitação
- [ ] JWT validation funciona corretamente
- [ ] Tenant isolation está funcionando
- [ ] RBAC está implementado
- [ ] Error handling está correto
- [ ] Testes passam
- [ ] Performance está aceitável (< 10ms auth check)

### Arquivos a Criar/Modificar
```
apps/api-bff/
├── src/
│   ├── plugins/
│   │   └── auth-plugin.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── tenant.middleware.ts
│   ├── decorators/
│   │   └── requires-role.decorator.ts
│   ├── services/
│   │   └── cognito.service.ts
│   └── types/
│       └── auth.types.ts
├── test/
│   ├── auth.test.ts
│   └── middleware.test.ts
└── package.json (adicionar jsonwebtoken)
```

### JWT Token Structure
```typescript
interface JWTPayload {
  sub: string;
  email: string;
  'custom:tenantId': string;
  'cognito:groups': string[];
  exp: number;
  iat: number;
}
```

### Decorator Usage
```typescript
// Exemplo de uso
@Get('/orders')
@RequiresRole('MANAGER', 'OWNER')
async getOrders(req: FastifyRequest) {
  // Apenas managers e owners podem acessar
}
```

### Estimativa
**6 horas** - Sprint 2 completo

### Labels
`sprint-2`, `auth`, `fastify`, `jwt`, `rbac` 