# ADR-0005: Estratégia de Tratamento de Erros

## Status

Aprovado

## Contexto

Precisamos definir uma estratégia consistente de tratamento de erros para o SaaS de Assistência Técnica, considerando:

- Multi-tenancy com isolamento de dados
- Observabilidade e debugging
- Experiência do usuário
- Segurança e compliance

## Decisão

Implementar uma estratégia de tratamento de erros em camadas com as seguintes características:

### 1. **Estrutura de Erro Padronizada**

```typescript
interface AppError {
  code: string // Código único do erro
  message: string // Mensagem amigável
  details?: any // Detalhes técnicos
  traceId: string // ID para rastreamento
  tenantId?: string // Contexto do tenant
  timestamp: string // ISO timestamp
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
}
```

### 2. **Códigos de Erro Categorizados**

```typescript
enum ErrorCodes {
  // Autenticação (AUTH-*)
  AUTH_INVALID_TOKEN = 'AUTH-001',
  AUTH_TOKEN_EXPIRED = 'AUTH-002',
  AUTH_INSUFFICIENT_PERMISSIONS = 'AUTH-003',

  // Validação (VAL-*)
  VAL_INVALID_INPUT = 'VAL-001',
  VAL_REQUIRED_FIELD = 'VAL-002',
  VAL_INVALID_FORMAT = 'VAL-003',

  // Negócio (BIZ-*)
  BIZ_ENTITY_NOT_FOUND = 'BIZ-001',
  BIZ_DUPLICATE_ENTITY = 'BIZ-002',
  BIZ_INVALID_STATE = 'BIZ-003',

  // Infraestrutura (INFRA-*)
  INFRA_DATABASE_ERROR = 'INFRA-001',
  INFRA_EXTERNAL_SERVICE_ERROR = 'INFRA-002',
  INFRA_TIMEOUT = 'INFRA-003',

  // Sistema (SYS-*)
  SYS_INTERNAL_ERROR = 'SYS-001',
  SYS_SERVICE_UNAVAILABLE = 'SYS-002',
}
```

### 3. **Camadas de Tratamento**

#### 3.1 **Camada de Aplicação (Controllers/Services)**

```typescript
// Error classes específicas
export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super({
      code: ErrorCodes.VAL_INVALID_INPUT,
      message,
      details,
      severity: 'LOW',
    })
  }
}

export class BusinessError extends AppError {
  constructor(code: string, message: string, details?: any) {
    super({
      code,
      message,
      details,
      severity: 'MEDIUM',
    })
  }
}

// Uso em controllers
@Controller('parts')
export class PartsController {
  @Post()
  async create(@Body() dto: CreatePartDto) {
    try {
      return await this.partsService.create(dto)
    } catch (error) {
      if (error instanceof ValidationError) {
        throw new BadRequestException(error.toResponse())
      }
      if (error instanceof BusinessError) {
        throw new ConflictException(error.toResponse())
      }
      throw new InternalServerErrorException(
        new AppError({
          code: ErrorCodes.SYS_INTERNAL_ERROR,
          message: 'Erro interno do servidor',
          severity: 'HIGH',
        }).toResponse()
      )
    }
  }
}
```

#### 3.2 **Camada de Middleware (Global Error Handler)**

```typescript
// Global exception filter
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse()
    const request = ctx.getRequest()

    const error = this.normalizeError(exception)
    const traceId = request.traceId || generateTraceId()

    // Log error with context
    this.logger.error({
      message: 'Unhandled exception',
      error: error.message,
      code: error.code,
      traceId,
      tenantId: request.headers['x-tenant-id'],
      url: request.url,
      method: request.method,
      userAgent: request.headers['user-agent'],
    })

    // Send appropriate response
    response.status(error.statusCode).json({
      error: error.toResponse(),
      traceId,
      timestamp: new Date().toISOString(),
    })
  }
}
```

#### 3.3 **Camada de Frontend (Error Boundaries)**

```typescript
// React Error Boundary
export class AppErrorBoundary extends Component {
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const logId = generateLogId()

    // Log error
    console.error('Error Boundary caught error:', {
      logId,
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    })

    // Send to error tracking service
    this.reportError(error, errorInfo, logId)
  }

  render() {
    if (this.state.hasError) {
      return (
        <ErrorFallback
          logId={this.state.logId}
          onRetry={() => this.setState({ hasError: false })}
        />
      )
    }

    return this.props.children
  }
}
```

### 4. **Observabilidade e Logging**

#### 4.1 **Estrutura de Log**

```typescript
interface LogEntry {
  level: 'debug' | 'info' | 'warn' | 'error'
  message: string
  traceId: string
  tenantId?: string
  userId?: string
  service: string
  timestamp: string
  metadata: {
    url?: string
    method?: string
    userAgent?: string
    duration?: number
    [key: string]: any
  }
}
```

#### 4.2 **Correlação de Traces**

```typescript
// Propagate trace ID across services
const traceId = request.headers['x-trace-id'] || generateTraceId()

// Add to all outgoing requests
const response = await fetch(url, {
  headers: {
    'x-trace-id': traceId,
    'x-tenant-id': tenantId,
  },
})
```

### 5. **Estratégias por Tipo de Erro**

#### 5.1 **Erros de Validação (400)**

- Retornar detalhes específicos do erro
- Incluir sugestões de correção
- Não logar como erro (apenas debug)

#### 5.2 **Erros de Autenticação (401/403)**

- Não incluir detalhes sensíveis
- Logar tentativas de acesso não autorizado
- Rate limiting para tentativas repetidas

#### 5.3 **Erros de Negócio (409/422)**

- Mensagens claras para o usuário
- Incluir contexto quando apropriado
- Logar para análise de negócio

#### 5.4 **Erros de Sistema (500)**

- Mensagens genéricas para usuários
- Logs detalhados para debugging
- Alertas automáticos para equipe

### 6. **Implementação por Camada**

#### 6.1 **Backend (NestJS)**

```typescript
// Custom exception classes
export class TenantIsolationError extends BusinessError {
  constructor(tenantId: string) {
    super(ErrorCodes.BIZ_INVALID_STATE, 'Acesso negado: isolamento de tenant', {
      tenantId,
    })
  }
}

// Exception filters
@Catch(TenantIsolationError)
export class TenantIsolationFilter implements ExceptionFilter {
  catch(exception: TenantIsolationError, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse()

    response.status(403).json({
      error: exception.toResponse(),
      message: 'Acesso negado',
    })
  }
}
```

#### 6.2 **Frontend (React)**

```typescript
// Error handling hooks
export function useErrorHandler() {
  const { toast } = useToast()

  const handleError = useCallback(
    (error: any) => {
      const logId = generateLogId()

      // Log error
      console.error('Frontend error:', { error, logId })

      // Show user-friendly message
      toast({
        title: 'Erro',
        description: error.message || 'Algo deu errado',
        variant: 'destructive',
      })

      // Report to error tracking
      reportError(error, logId)
    },
    [toast]
  )

  return { handleError }
}
```

#### 6.3 **API Gateway (Fastify)**

```typescript
// Global error handler
fastify.setErrorHandler(async (error, request, reply) => {
  const traceId = request.traceId || generateTraceId()

  // Log error with context
  fastify.log.error({
    message: 'API Error',
    error: error.message,
    stack: error.stack,
    traceId,
    tenantId: request.headers['x-tenant-id'],
    url: request.url,
    method: request.method,
  })

  // Send appropriate response
  const statusCode = error.statusCode || 500
  const message = statusCode >= 500 ? 'Erro interno do servidor' : error.message

  reply.status(statusCode).send({
    error: {
      code: error.code || 'UNKNOWN_ERROR',
      message,
    },
    traceId,
    timestamp: new Date().toISOString(),
  })
})
```

## Consequências Positivas

- ✅ **Consistência**: Tratamento padronizado em toda aplicação
- ✅ **Observabilidade**: Rastreamento completo de erros
- ✅ **UX**: Mensagens apropriadas para usuários
- ✅ **Debugging**: Informações detalhadas para desenvolvedores
- ✅ **Segurança**: Não exposição de dados sensíveis
- ✅ **Compliance**: Logs para auditoria

## Consequências Negativas

- ❌ **Complexidade**: Mais código para tratamento de erros
- ❌ **Performance**: Overhead de logging e rastreamento
- ❌ **Manutenção**: Necessidade de manter códigos de erro atualizados

## Alternativas Consideradas

### 1. **Tratamento Simples**

- Prós: Simplicidade, menos código
- Contras: Difícil debugging, UX ruim

### 2. **Centralizado em Service**

- Prós: Reutilização, consistência
- Contras: Acoplamento, difícil customização

### 3. **Framework-Specific**

- Prós: Integração nativa
- Contras: Inconsistência entre camadas

## Implementação

### Fase 1: Estrutura Base (Sprint 1)

1. **Error Classes**: Criar classes de erro padronizadas
2. **Global Handlers**: Implementar handlers globais
3. **Logging**: Configurar logging estruturado
4. **Codes**: Definir códigos de erro

### Fase 2: Integração (Sprint 2)

1. **Backend**: Integrar com NestJS/Fastify
2. **Frontend**: Implementar Error Boundaries
3. **Observability**: Conectar com Grafana
4. **Testing**: Testes de cenários de erro

### Fase 3: Otimização (Sprint 3)

1. **Performance**: Otimizar logging
2. **UX**: Melhorar mensagens de erro
3. **Monitoring**: Alertas automáticos
4. **Documentation**: Guias de troubleshooting

## Métricas de Sucesso

- **Error Rate**: < 1% de erros 5xx
- **Response Time**: < 300ms para 95% das requisições
- **User Satisfaction**: > 90% em feedback de erro
- **Debugging Time**: < 30min para resolver problemas
- **Security**: Zero vazamento de dados sensíveis

## Conclusão

A estratégia de tratamento de erros em camadas oferece o melhor equilíbrio entre consistência, observabilidade e experiência do usuário para nosso SaaS de assistência técnica.
