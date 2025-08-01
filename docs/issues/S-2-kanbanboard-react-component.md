# S-2: KanbanBoard React component

## Sprint 2 - React Kanban Board Implementation

### Objetivo
Construir componente KanbanBoard com drag-and-drop, integração tRPC e Storybook stories.

### Tarefas
- [ ] **KanbanBoard Component**
  - [ ] Implementar drag-and-drop com `@dnd-kit`
  - [ ] 4 colunas: Criada, Em reparo, Pronta, Entregue
  - [ ] Cards com informações da OS
  - [ ] Priority colors (LOW, MEDIUM, HIGH, URGENT)
  - [ ] Responsive design

- [ ] **Order Interface**
  - [ ] Definir interface `Order`
  - [ ] Status enum: `CREATED`, `IN_REPAIR`, `READY`, `DELIVERED`
  - [ ] Priority enum: `LOW`, `MEDIUM`, `HIGH`, `URGENT`
  - [ ] Timestamps e datas estimadas

- [ ] **Drag & Drop Logic**
  - [ ] Implementar `onDragEnd` handler
  - [ ] Validar transições de status
  - [ ] Optimistic updates
  - [ ] Error handling para falhas

- [ ] **tRPC Integration**
  - [ ] `osRouter.list()` - Buscar ordens
  - [ ] `osRouter.updateStatus()` - Atualizar status
  - [ ] TanStack Query para cache
  - [ ] Optimistic updates
  - [ ] Error boundaries

- [ ] **UI/UX Features**
  - [ ] Loading states
  - [ ] Error states
  - [ ] Empty states
  - [ ] Hover effects
  - [ ] Animations

- [ ] **Storybook Stories**
  - [ ] Default story
  - [ ] With orders story
  - [ ] Loading state story
  - [ ] Error state story
  - [ ] Empty state story
  - [ ] Interactive story com drag-and-drop

- [ ] **Testing**
  - [ ] Unit tests para componente
  - [ ] Integration tests com tRPC
  - [ ] E2E tests para drag-and-drop
  - [ ] Accessibility tests

### Critérios de Aceitação
- [ ] Componente renderiza corretamente
- [ ] Drag-and-drop funciona
- [ ] tRPC integration funciona
- [ ] Stories estão funcionando no Storybook
- [ ] Testes passam
- [ ] Acessibilidade (ARIA labels)

### Arquivos a Criar/Modificar
```
packages/ui/
├── src/
│   ├── components/
│   │   ├── KanbanBoard.tsx
│   │   ├── OrderCard.tsx
│   │   └── KanbanColumn.tsx
│   └── stories/
│       └── KanbanBoard.stories.tsx
├── test/
│   ├── KanbanBoard.test.tsx
│   └── __mocks__/
└── package.json (adicionar @dnd-kit)
```

### Interface Order
```typescript
interface Order {
  id: string;
  customerName: string;
  deviceModel: string;
  problem: string;
  status: 'CREATED' | 'IN_REPAIR' | 'READY' | 'DELIVERED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  createdAt: string;
  estimatedDelivery: string;
}
```

### tRPC Hooks
```typescript
// hooks/useOrders.ts
const { data: orders, isLoading } = useQuery(['orders'], () => 
  trpc.osRouter.list.query()
);

const updateStatusMutation = useMutation(
  (params: { orderId: string; status: OrderStatus }) =>
    trpc.osRouter.updateStatus.mutate(params)
);
```

### Estimativa
**8 horas** - Sprint 2 completo

### Labels
`sprint-2`, `react`, `kanban`, `dnd-kit`, `storybook` 