# Módulo de Ordens de Serviço (OS)

Este módulo implementa o sistema completo de gerenciamento de Ordens de Serviço para a aplicação de Assistência Técnica SaaS.

## 📁 Estrutura do Módulo

```
src/features/os/
├── components/           # Componentes reutilizáveis
│   ├── OSStatusBadge.tsx
│   ├── OSListTable.tsx
│   ├── OSCreateWizard.tsx
│   └── OSDetailPage.tsx
├── pages/               # Páginas principais
│   └── OSListPage.tsx
├── hooks/               # Hooks customizados
│   └── useOSWebSocket.ts
├── api.ts              # Hooks da API (TanStack Query)
├── osSocket.ts         # WebSocket para atualizações em tempo real
├── types.ts            # Tipos TypeScript
├── index.ts            # Exports do módulo
└── README.md           # Esta documentação
```

## 🚀 Funcionalidades

### ✅ Implementadas

- **Listagem de OS** com filtros avançados
- **Criação de OS** via wizard de 3 etapas
- **Visualização detalhada** com timeline
- **Atualização de status** em tempo real
- **WebSocket** para notificações
- **Responsividade** mobile-first
- **Acessibilidade** com ARIA labels
- **Validação** com Zod + React Hook Form
- **Cache inteligente** com TanStack Query

### 🎯 Componentes Principais

#### OSListTable
- Tabela responsiva com filtros
- Paginação
- Ações: Visualizar, Editar, Excluir
- Filtros: Status, Técnico, Período

#### OSCreateWizard
- 3 etapas: Cliente → Dispositivo → Revisão
- Validação por etapa
- Progress bar visual
- Formulário com React Hook Form + Zod

#### OSDetailPage
- Timeline de eventos
- Seções organizadas: Status, Cliente, Dispositivo, Custos
- Atualização de status via dropdown
- Ações de edição e exclusão

#### OSStatusBadge
- Badges coloridos por status
- Contraste AA para acessibilidade
- Cores consistentes com design system

## 🔧 Configuração

### Dependências Necessárias

```json
{
  "@tanstack/react-query": "^5.17.9",
  "@tanstack/react-router": "^1.16.6",
  "axios": "^1.6.5",
  "react-hook-form": "^7.48.2",
  "zod": "^3.22.4",
  "lucide-react": "^0.303.0"
}
```

### Variáveis de Ambiente

```env
VITE_API_URL=http://localhost:3000
VITE_WS_HOST=localhost:3000
```

## 📡 API Endpoints

### REST API
- `GET /api/os` - Listar OS com filtros
- `GET /api/os/:id` - Buscar OS específica
- `POST /api/os` - Criar nova OS
- `PATCH /api/os/:id` - Atualizar OS
- `DELETE /api/os/:id` - Excluir OS

### WebSocket
- `wss://{HOST}/ws/os` - Eventos em tempo real
- Eventos: `os.created`, `os.updated`, `os.deleted`

## 🎨 Design System

### Cores dos Status
- **PENDENTE**: Amarelo (`yellow-500`)
- **EM_ANDAMENTO**: Azul (`blue-500`)
- **CONCLUÍDA**: Verde (`green-500`)
- **CANCELADA**: Vermelho (`red-500`)

### Componentes UI Utilizados
- `Card`, `CardContent`, `CardHeader`, `CardTitle`
- `Button` com variantes
- `Badge` customizado
- `Toast` para notificações

## 🔄 Estado e Cache

### TanStack Query
- `staleTime`: 2 minutos
- `gcTime`: 10 minutos
- `retry`: 1 tentativa
- Invalidação automática via WebSocket

### WebSocket
- Reconexão exponencial (até 5 tentativas)
- Invalidação de cache em eventos
- Fallback graceful

## 🧪 Testes

```bash
# Executar testes do módulo
npm test -- --testPathPattern=features/os

# Cobertura
npm run test:coverage
```

### Estrutura de Testes
- Testes unitários para componentes
- Testes de integração para hooks
- Mocks para API e WebSocket

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px (accordion layout)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px (tabela completa)

### Adaptações Mobile
- Tabela vira cards/accordion
- Wizard em tela cheia
- Filtros em modal

## ♿ Acessibilidade

### ARIA Labels
- `aria-label` em botões de ação
- `aria-current` no wizard
- `aria-describedby` em formulários

### Navegação por Teclado
- Foco gerenciado no wizard
- Tab order lógico
- Atalhos de teclado

### Contraste
- Badges com contraste AA
- Cores consistentes com WCAG 2.1

## 🚀 Uso

```tsx
import { OSListPage } from '@/features/os'

function App() {
  return (
    <div>
      <OSListPage />
    </div>
  )
}
```

## 🔮 Próximos Passos

- [ ] Integração com sistema de notificações
- [ ] Exportação para PDF
- [ ] Histórico de alterações
- [ ] Comentários e anotações
- [ ] Upload de imagens
- [ ] Relatórios avançados 