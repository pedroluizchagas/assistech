# 🚀 Frontend Premium - Assistência Técnica SaaS

Frontend moderno e responsivo para o sistema de assistência técnica, construído com React, TypeScript e Tailwind CSS.

## 🛠️ Stack Tecnológica

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + CSS Variables
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Routing**: TanStack Router
- **UI Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod
- **Testing**: Vitest + React Testing Library
- **E2E Testing**: Cypress

## 🚀 Quick Start

### Pré-requisitos

- Node.js 18+
- pnpm (recomendado)

### Instalação

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Build para produção
pnpm build

# Preview do build
pnpm preview
```

### Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor de desenvolvimento
pnpm build            # Build para produção
pnpm preview          # Preview do build

# Testes
pnpm test             # Executa testes unitários
pnpm test:ui          # Interface visual para testes
pnpm test:coverage    # Testes com cobertura
pnpm test:e2e         # Testes E2E com Cypress
pnpm test:e2e:open    # Abre Cypress UI

# Qualidade de Código
pnpm lint             # Executa ESLint
pnpm lint:fix         # Corrige problemas do ESLint
pnpm format           # Formata código com Prettier
pnpm type-check       # Verificação de tipos TypeScript

# Storybook
pnpm storybook        # Inicia Storybook
pnpm build-storybook  # Build do Storybook
```

## 🎨 Design System

### Tema e Cores

O sistema suporta temas claro/escuro e cores personalizadas:

```typescript
import { useTheme } from '@/components/providers/ThemeProvider'

function MyComponent() {
  const { theme, toggleTheme, setBrandColor } = useTheme()
  
  return (
    <button onClick={toggleTheme}>
      Toggle Theme: {theme}
    </button>
  )
}
```

### Cores Disponíveis

- **Primary**: Azul (#0ea5e9) - Cor principal da marca
- **Success**: Verde (#22c55e) - Ações positivas
- **Warning**: Amarelo (#f59e0b) - Avisos
- **Error**: Vermelho (#ef4444) - Erros
- **Neutral**: Cinza (#64748b) - Texto e bordas

### Tipografia

- **Fonte Principal**: Inter
- **Escala**: 12px, 14px, 16px, 20px, 24px, 32px, 40px, 48px
- **Pesos**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Espaçamento

Sistema baseado em grid de 4px:
- 1 = 4px
- 2 = 8px
- 4 = 16px
- 6 = 24px
- 8 = 32px
- 12 = 48px
- 16 = 64px

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Entry point e configurações
│   ├── App.tsx           # Componente principal
│   ├── globals.css       # Estilos globais
│   └── router.ts         # Configuração de rotas
├── components/            # Componentes reutilizáveis
│   ├── ui/               # Componentes base (shadcn/ui)
│   ├── layout/           # Componentes de layout
│   └── providers/        # Context providers
├── features/             # Funcionalidades por módulo
│   ├── dashboard/        # Dashboard
│   ├── os/              # Ordens de Serviço
│   ├── clients/         # Clientes
│   ├── inventory/       # Estoque
│   ├── sales/           # Vendas
│   ├── finance/         # Financeiro
│   ├── warranties/      # Garantias
│   ├── chat/            # Chat interno
│   ├── admin/           # Admin
│   └── settings/        # Configurações
├── hooks/               # Custom hooks
├── lib/                 # Utilitários e configurações
├── stores/              # Zustand stores
├── types/               # Tipos TypeScript
└── tests/               # Testes
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env.local`:

```env
# API
VITE_API_URL=http://localhost:3001
VITE_WS_URL=ws://localhost:3002

# Features
VITE_ENABLE_NOTIFICATIONS=true
VITE_ENABLE_ANALYTICS=false

# Development
VITE_DEBUG=true
```

### Proxy de Desenvolvimento

O Vite está configurado para fazer proxy das requisições:

- `/api/*` → `http://localhost:3001`
- `/ws/*` → `ws://localhost:3002`

## 🧪 Testes

### Testes Unitários

```bash
# Executar todos os testes
pnpm test

# Executar testes em modo watch
pnpm test --watch

# Executar testes com cobertura
pnpm test:coverage
```

### Testes E2E

```bash
# Executar testes E2E
pnpm test:e2e

# Abrir Cypress UI
pnpm test:e2e:open
```

### Estrutura de Testes

```
tests/
├── setup.ts              # Configuração global
├── __mocks__/           # Mocks
└── components/          # Testes de componentes
```

## 📱 Responsividade

O design é mobile-first e suporta:

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Breakpoints

```css
/* Tailwind breakpoints */
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## ♿ Acessibilidade

### WCAG 2.1 AA Compliance

- **Contraste**: Mínimo 4.5:1 para texto normal
- **Navegação**: Suporte completo a teclado
- **Screen Readers**: ARIA labels e landmarks
- **Focus**: Indicadores visíveis de foco
- **Reduced Motion**: Suporte a `prefers-reduced-motion`

### Boas Práticas

```typescript
// Sempre use aria-labels
<button aria-label="Fechar modal">
  <X className="h-4 w-4" />
</button>

// Use roles apropriados
<div role="main">
  <h1>Conteúdo principal</h1>
</div>

// Suporte a teclado
<button onKeyDown={(e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    handleClick()
  }
}}>
  Ação
</button>
```

## 🚀 Performance

### Otimizações Implementadas

- **Code Splitting**: Rotas carregadas sob demanda
- **Tree Shaking**: Remoção de código não utilizado
- **Image Optimization**: Lazy loading de imagens
- **Bundle Analysis**: Análise de tamanho do bundle
- **Caching**: Estratégias de cache otimizadas

### Métricas Alvo

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🔒 Segurança

### Boas Práticas

- **XSS Prevention**: Sanitização de inputs
- **CSRF Protection**: Tokens em formulários
- **Content Security Policy**: Headers de segurança
- **HTTPS Only**: Redirecionamento automático

## 📊 Monitoramento

### Métricas Coletadas

- **Performance**: Core Web Vitals
- **Errors**: JavaScript errors
- **User Interactions**: Cliques, navegação
- **Business Metrics**: Conversões, engajamento

## 🤝 Contribuição

### Padrões de Código

1. **TypeScript**: Uso obrigatório
2. **ESLint**: Regras configuradas
3. **Prettier**: Formatação automática
4. **Conventional Commits**: Padrão de commits

### Processo de Desenvolvimento

1. Fork do repositório
2. Criação de branch feature
3. Desenvolvimento com testes
4. Pull Request com descrição detalhada
5. Code Review obrigatório
6. Merge após aprovação

## 📚 Documentação Adicional

- [Design System](./docs/design-system.mdx)
- [API Documentation](./docs/api.md)
- [Component Library](./docs/components.md)
- [Testing Guide](./docs/testing.md)

## 🆘 Suporte

- **Issues**: GitHub Issues
- **Discussions**: GitHub Discussions
- **Documentation**: Wiki do projeto
- **Chat**: Slack/Discord da equipe

---

**Desenvolvido com ❤️ pela equipe Assistência Técnica** 