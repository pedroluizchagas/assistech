# 🏗️ Arquitetura Frontend - Princípios SOLID

## 📋 Visão Geral

Este projeto implementa uma arquitetura robusta seguindo os princípios SOLID, preparada para produção com dados reais em vez de mocks.

## 🎯 Princípios SOLID Implementados

### 1. **Single Responsibility Principle (SRP)**

Cada classe/componente tem uma única responsabilidade:

- `AuthService`: Gerencia apenas autenticação
- `EnvironmentConfigFactory`: Gerencia apenas configurações
- `LoginForm`: Gerencia apenas formulário de login
- `ProtectedRoute`: Gerencia apenas proteção de rotas

### 2. **Open/Closed Principle (OCP)**

Sistema aberto para extensão, fechado para modificação:

- `IAuthService`: Interface que permite diferentes implementações
- `EnvironmentConfigFactory`: Fácil adicionar novos tipos de configuração
- Hooks customizados: Fácil estender funcionalidades

### 3. **Liskov Substitution Principle (LSP)**

Implementações podem ser substituídas sem quebrar o sistema:

- `AuthService` implementa `IAuthService`
- Diferentes providers podem implementar as mesmas interfaces

### 4. **Interface Segregation Principle (ISP)**

Interfaces específicas para cada necessidade:

- `ApiConfig`, `WebSocketConfig`, `AppConfig`
- `LoginCredentials`, `LoginResponse`, `AuthState`

### 5. **Dependency Inversion Principle (DIP)**

Depende de abstrações, não de implementações concretas:

- Hooks dependem de interfaces de serviços
- Componentes dependem de hooks abstratos

## 🏛️ Estrutura da Arquitetura

```
src/
├── config/
│   └── environment.ts          # Factory de configurações
├── services/
│   └── auth.service.ts         # Serviço de autenticação
├── hooks/
│   ├── useAuth.ts             # Hook de autenticação
│   └── useApi.ts              # Hook de API
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx      # Formulário de login
│   │   └── ProtectedRoute.tsx # Proteção de rotas
│   └── ui/                    # Componentes base
├── pages/
│   └── LoginPage.tsx          # Página de login
├── lib/
│   └── api.ts                 # Configuração da API
└── app/
    ├── App.tsx                # Componente raiz
    ├── router.tsx             # Configuração de rotas
    └── main.tsx               # Ponto de entrada
```

## 🔧 Configuração de Ambiente

### Factory Pattern para Configurações

```typescript
// src/config/environment.ts
export class EnvironmentConfigFactory {
  private static instance: EnvironmentConfigFactory

  public static getInstance(): EnvironmentConfigFactory {
    if (!EnvironmentConfigFactory.instance) {
      EnvironmentConfigFactory.instance = new EnvironmentConfigFactory()
    }
    return EnvironmentConfigFactory.instance
  }

  // Métodos para diferentes tipos de configuração
  public getApiConfig(): ApiConfig { ... }
  public getWebSocketConfig(): WebSocketConfig { ... }
  public getFeatureFlags(): FeatureFlags { ... }
}
```

### Configurações por Ambiente

- **Desenvolvimento**: URLs locais, timeouts menores, logs detalhados
- **Produção**: URLs de produção, timeouts maiores, logs mínimos
- **Feature Flags**: Controle de funcionalidades por ambiente

## 🔐 Sistema de Autenticação

### Service Layer Pattern

```typescript
// src/services/auth.service.ts
export interface IAuthService {
  login(credentials: LoginCredentials): Promise<LoginResponse>
  logout(): Promise<void>
  refreshToken(): Promise<RefreshTokenResponse>
  getCurrentUser(): Promise<User>
  isAuthenticated(): boolean
}

export class AuthService implements IAuthService {
  // Implementação com Singleton Pattern
  private static instance: AuthService

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }
}
```

### Hook Pattern para Estado

```typescript
// src/hooks/useAuth.ts
export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({...})

  // Queries e mutations do React Query
  const { data: user } = useQuery({...})
  const loginMutation = useMutation({...})

  return {
    user,
    isAuthenticated,
    login,
    logout,
    hasRole,
    hasAnyRole,
  }
}
```

## 🛡️ Proteção de Rotas

### Component Pattern com HOC

```typescript
// src/components/auth/ProtectedRoute.tsx
export function ProtectedRoute({
  children,
  requiredRole,
  fallback
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user, hasRole } = useAuth()

  // Verificações de autenticação e autorização
  if (!isAuthenticated) return <Redirect to="/login" />
  if (requiredRole && !hasRole(requiredRole)) return <AccessDenied />

  return <>{children}</>
}

// HOC para facilitar uso
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  requiredRole?: UserRole
) {
  return function ProtectedComponent(props: P) {
    return (
      <ProtectedRoute requiredRole={requiredRole}>
        <Component {...props} />
      </ProtectedRoute>
    )
  }
}
```

## 🌐 Configuração da API

### Interceptor Pattern

```typescript
// src/lib/api.ts
const api = axios.create({
  baseURL: config.baseURL,
  timeout: config.timeout,
})

// Interceptor para adicionar tokens
api.interceptors.request.use(config => {
  const token = localStorage.getItem('auth_token')
  if (token) config.headers.Authorization = `Bearer ${token}`

  const tenantId = localStorage.getItem('tenant_id')
  if (tenantId) config.headers['x-tenant-id'] = tenantId

  return config
})

// Interceptor para tratamento de erros
api.interceptors.response.use(
  response => response,
  error => {
    switch (error.response?.status) {
      case 401: // Token expirado
        localStorage.removeItem('auth_token')
        window.location.href = '/login'
        break
      case 403: // Acesso negado
        console.error('Acesso negado')
        break
      // ... outros casos
    }
    return Promise.reject(error)
  }
)
```

## 🎨 Componentes UI

### Compound Component Pattern

```typescript
// Exemplo de componente reutilizável
export function Card({ children, className }: CardProps) {
  return (
    <div className={cn("rounded-lg border bg-card", className)}>
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Content = CardContent
Card.Footer = CardFooter
```

## 🧪 Testes

### Test Pattern

```typescript
// src/components/auth/__tests__/LoginForm.test.tsx
describe('LoginForm', () => {
  it('should validate email format', () => {
    render(<LoginForm />)
    const emailInput = screen.getByLabelText(/email/i)

    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.blur(emailInput)

    expect(screen.getByText(/email inválido/i)).toBeInTheDocument()
  })
})
```

## 🚀 Deploy e Produção

### Build Configuration

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-slot'],
          router: ['@tanstack/react-router'],
          query: ['@tanstack/react-query'],
        },
      },
    },
  },
})
```

### Environment Variables

```bash
# .env.production
VITE_API_URL=https://api.assistencia-tecnica.com
VITE_WS_HOST=wss://ws.assistencia-tecnica.com
VITE_ENABLE_MOCKS=false
VITE_ENABLE_ANALYTICS=true
VITE_SENTRY_DSN=https://your-sentry-dsn@sentry.io/project
```

## 📊 Monitoramento e Observabilidade

### Error Boundary Pattern

```typescript
// src/components/ErrorBoundary.tsx
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // Enviar para serviço de monitoramento
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />
    }

    return this.props.children
  }
}
```

## 🔄 Estado Global

### React Query Pattern

```typescript
// src/hooks/useApi.ts
export const useClients = () => {
  return useQuery({
    queryKey: ['clients'],
    queryFn: clientsApi.getClients,
    staleTime: 5 * 60 * 1000, // 5 minutos
    retry: 1,
  })
}

export const useCreateClient = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: clientsApi.createClient,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] })
    },
  })
}
```

## 🎯 Benefícios da Arquitetura

### ✅ Manutenibilidade

- Código organizado e bem estruturado
- Fácil localizar e modificar funcionalidades
- Separação clara de responsabilidades

### ✅ Escalabilidade

- Fácil adicionar novos recursos
- Componentes reutilizáveis
- Padrões consistentes

### ✅ Testabilidade

- Componentes isolados
- Dependências injetadas
- Fácil mockar serviços

### ✅ Performance

- Code splitting automático
- Lazy loading de componentes
- Cache inteligente com React Query

### ✅ Segurança

- Autenticação robusta
- Proteção de rotas
- Validação de dados

## 🚀 Próximos Passos

1. **Implementar testes unitários** para todos os componentes
2. **Adicionar testes de integração** para fluxos críticos
3. **Configurar monitoramento** com Sentry
4. **Implementar PWA** para funcionalidades offline
5. **Adicionar internacionalização** (i18n)
6. **Otimizar performance** com React.memo e useMemo
7. **Implementar cache persistente** com React Query
8. **Adicionar analytics** para métricas de uso

---

**Esta arquitetura está preparada para produção e segue as melhores práticas de desenvolvimento React moderno!** 🎉
