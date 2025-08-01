# ADR-0004: Estratégia de Autenticação e Autorização

## Status
Aceito

## Contexto
O SaaS de Assistência Técnica precisa de um sistema robusto de autenticação e autorização que suporte:
- Multi-tenancy com isolamento de dados
- Diferentes níveis de acesso (Owner, Manager, Tech)
- Integração com AWS Cognito
- JWT tokens para API authentication
- RBAC (Role-Based Access Control)

## Decisão
Implementar autenticação usando **AWS Cognito** com as seguintes características:

### 1. **AWS Cognito User Pool**
- **Login**: Email como username
- **MFA**: Opcional para usuários
- **Password Policy**: Forte (mínimo 8 chars, maiúsculas, números, símbolos)
- **Account Recovery**: Via email
- **Triggers**: Pre/Post authentication hooks

### 2. **Grupos de Usuários (RBAC)**
```typescript
enum UserRole {
  OWNER = 'OWNER',      // Acesso total ao tenant
  MANAGER = 'MANAGER',  // Gestão de OS, inventário, relatórios
  TECH = 'TECH'         // Apenas visualização e atualização de OS
}
```

### 3. **JWT Token Structure**
```json
{
  "sub": "user-id",
  "email": "user@tenant.com",
  "tenantId": "tenant-123",
  "groups": ["MANAGER"],
  "custom:role": "MANAGER",
  "custom:tenantId": "tenant-123"
}
```

### 4. **API Authentication Flow**
1. **Login**: Cognito → JWT Token
2. **API Request**: Bearer Token + `x-tenant-id` header
3. **Validation**: JWT verify + tenant isolation
4. **Authorization**: Role-based access control

### 5. **Middleware Implementation**
```typescript
// api-bff/src/middleware/auth.middleware.ts
@Injectable()
export class AuthMiddleware {
  async use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.replace('Bearer ', '');
    const tenantId = req.headers['x-tenant-id'] as string;
    
    if (!token || !tenantId) {
      throw new UnauthorizedException();
    }
    
    const decoded = await this.cognitoService.verifyToken(token);
    req.user = decoded;
    req.tenantId = tenantId;
    
    next();
  }
}

// Decorator para RBAC
export const RequiresRole = (...roles: UserRole[]) => 
  SetMetadata('roles', roles);
```

### 6. **Tenant Isolation**
- **Header Required**: `x-tenant-id` em todas as requests
- **Database**: Schema-per-tenant (PostgreSQL)
- **Cache**: Tenant prefix (Redis)
- **Events**: Tenant ID em todos os eventos

## Consequências Positivas
- ✅ **Segurança**: AWS Cognito é enterprise-grade
- ✅ **Escalabilidade**: Serverless, auto-scaling
- ✅ **Compliance**: GDPR, LGPD ready
- ✅ **Multi-tenancy**: Isolamento completo
- ✅ **RBAC**: Controle granular de acesso
- ✅ **Audit**: Logs completos de autenticação

## Consequências Negativas
- ❌ **Complexidade**: Setup inicial mais complexo
- ❌ **Vendor Lock-in**: AWS specific
- ❌ **Custo**: Cognito tem custos por MAU
- ❌ **Latência**: Cold starts em Lambda triggers

## Alternativas Consideradas

### 1. **Auth0**
- ✅ Mais features out-of-the-box
- ❌ Mais caro para scale
- ❌ Vendor lock-in similar

### 2. **Firebase Auth**
- ✅ Fácil integração
- ❌ Menos controle sobre multi-tenancy
- ❌ Google ecosystem lock-in

### 3. **Custom JWT + Redis**
- ✅ Controle total
- ❌ Muito trabalho para implementar
- ❌ Segurança manual

## Implementação

### 1. **SST Auth Stack**
```typescript
// infra/sst/stacks/AuthStack.ts
export function AuthStack({ stack }: StackContext) {
  const auth = new Cognito(stack, "Auth", {
    login: ["email"],
    triggers: {
      preAuthentication: "apps/auth/functions/pre-auth.handler",
      postAuthentication: "apps/auth/functions/post-auth.handler",
    },
  });
  
  // IAM Roles para cada grupo
  auth.addRole("Owner", { permissions: [{ actions: ["*"], resources: ["*"] }] });
  auth.addRole("Manager", { permissions: [/* manager permissions */] });
  auth.addRole("Tech", { permissions: [/* tech permissions */] });
}
```

### 2. **API BFF Integration**
```typescript
// apps/api-bff/src/guards/auth.guard.ts
@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = request.headers.authorization?.replace('Bearer ', '');
    const tenantId = request.headers['x-tenant-id'];
    
    if (!token || !tenantId) {
      throw new UnauthorizedException();
    }
    
    const user = await this.cognitoService.verifyToken(token);
    request.user = user;
    request.tenantId = tenantId;
    
    return true;
  }
}
```

### 3. **Role-based Decorator**
```typescript
// apps/api-bff/src/decorators/requires-role.decorator.ts
export const RequiresRole = (...roles: UserRole[]) => 
  SetMetadata('roles', roles);

// Usage
@Get('orders')
@RequiresRole(UserRole.MANAGER, UserRole.OWNER)
async getOrders() {
  // Only managers and owners can access
}
```

## Métricas de Sucesso
- **Uptime**: 99.9% availability
- **Performance**: < 100ms auth validation
- **Security**: Zero auth-related incidents
- **User Experience**: < 2s login time

## Roadmap
1. **Sprint 1**: Cognito setup + basic auth
2. **Sprint 2**: RBAC implementation
3. **Sprint 3**: Multi-tenant isolation
4. **Sprint 4**: Audit logs + monitoring 