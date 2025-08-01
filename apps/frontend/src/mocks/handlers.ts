import { http, HttpResponse } from 'msw'

// Tipos para os dados mockados
interface Client {
  id: string
  name: string
  phone: string
  email: string
  address?: string
  createdAt: string
  updatedAt: string
}

interface InventoryItem {
  id: string
  name: string
  sku: string
  category: string
  quantity: number
  minQuantity: number
  price: number
  supplier?: string
  location?: string
  createdAt: string
  updatedAt: string
}

interface Sale {
  id: string
  clientId: string
  clientName: string
  items: Array<{
    id: string
    name: string
    quantity: number
    price: number
  }>
  total: number
  status: 'pending' | 'completed' | 'cancelled'
  paymentMethod: string
  createdAt: string
}

interface FinancialTransaction {
  id: string
  type: 'income' | 'expense'
  category: string
  description: string
  amount: number
  date: string
  status: 'pending' | 'completed'
}

interface WarrantyAlert {
  id: string
  type: 'expiring' | 'expired' | 'low_stock'
  title: string
  description: string
  severity: 'low' | 'medium' | 'high'
  createdAt: string
  resolved: boolean
}

// Dados mockados
const mockClients: Client[] = [
  {
    id: '1',
    name: 'João Silva',
    phone: '(11) 99999-9999',
    email: 'joao.silva@email.com',
    address: 'Rua das Flores, 123 - São Paulo, SP',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Maria Santos',
    phone: '(11) 88888-8888',
    email: 'maria.santos@email.com',
    address: 'Av. Paulista, 456 - São Paulo, SP',
    createdAt: '2024-01-10T14:30:00Z',
    updatedAt: '2024-01-10T14:30:00Z'
  },
  {
    id: '3',
    name: 'Pedro Oliveira',
    phone: '(11) 77777-7777',
    email: 'pedro.oliveira@email.com',
    address: 'Rua Augusta, 789 - São Paulo, SP',
    createdAt: '2024-01-05T09:15:00Z',
    updatedAt: '2024-01-05T09:15:00Z'
  },
  {
    id: '4',
    name: 'Ana Costa',
    phone: '(11) 66666-6666',
    email: 'ana.costa@email.com',
    address: 'Rua Oscar Freire, 321 - São Paulo, SP',
    createdAt: '2024-01-20T16:45:00Z',
    updatedAt: '2024-01-20T16:45:00Z'
  },
  {
    id: '5',
    name: 'Carlos Ferreira',
    phone: '(11) 55555-5555',
    email: 'carlos.ferreira@email.com',
    address: 'Av. Brigadeiro Faria Lima, 654 - São Paulo, SP',
    createdAt: '2024-01-12T11:20:00Z',
    updatedAt: '2024-01-12T11:20:00Z'
  }
]

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'Placa Mãe ASUS B450M',
    sku: 'MB-ASUS-B450M',
    category: 'Hardware',
    quantity: 15,
    minQuantity: 5,
    price: 450.00,
    supplier: 'ASUS Brasil',
    location: 'Prateleira A1',
    createdAt: '2024-01-01T08:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z'
  },
  {
    id: '2',
    name: 'Memória RAM 8GB DDR4',
    sku: 'RAM-8GB-DDR4',
    category: 'Hardware',
    quantity: 25,
    minQuantity: 10,
    price: 180.00,
    supplier: 'Kingston',
    location: 'Prateleira B2',
    createdAt: '2024-01-02T09:15:00Z',
    updatedAt: '2024-01-18T10:45:00Z'
  },
  {
    id: '3',
    name: 'SSD 256GB SATA',
    sku: 'SSD-256GB-SATA',
    category: 'Storage',
    quantity: 8,
    minQuantity: 5,
    price: 220.00,
    supplier: 'Samsung',
    location: 'Prateleira C3',
    createdAt: '2024-01-03T10:30:00Z',
    updatedAt: '2024-01-20T16:20:00Z'
  },
  {
    id: '4',
    name: 'Processador AMD Ryzen 5',
    sku: 'CPU-AMD-R5',
    category: 'Hardware',
    quantity: 12,
    minQuantity: 3,
    price: 850.00,
    supplier: 'AMD Brasil',
    location: 'Prateleira A2',
    createdAt: '2024-01-04T11:45:00Z',
    updatedAt: '2024-01-19T13:10:00Z'
  },
  {
    id: '5',
    name: 'Fonte 500W 80 Plus',
    sku: 'PSU-500W-80P',
    category: 'Hardware',
    quantity: 6,
    minQuantity: 4,
    price: 280.00,
    supplier: 'Corsair',
    location: 'Prateleira D1',
    createdAt: '2024-01-05T12:00:00Z',
    updatedAt: '2024-01-17T15:25:00Z'
  }
]

const mockSales: Sale[] = [
  {
    id: '1',
    clientId: '1',
    clientName: 'João Silva',
    items: [
      { id: '1', name: 'Placa Mãe ASUS B450M', quantity: 1, price: 450.00 },
      { id: '2', name: 'Memória RAM 8GB DDR4', quantity: 2, price: 180.00 }
    ],
    total: 810.00,
    status: 'completed',
    paymentMethod: 'PIX',
    createdAt: '2024-01-15T14:30:00Z'
  },
  {
    id: '2',
    clientId: '2',
    clientName: 'Maria Santos',
    items: [
      { id: '4', name: 'Processador AMD Ryzen 5', quantity: 1, price: 850.00 },
      { id: '3', name: 'SSD 256GB SATA', quantity: 1, price: 220.00 }
    ],
    total: 1070.00,
    status: 'pending',
    paymentMethod: 'Cartão de Crédito',
    createdAt: '2024-01-18T10:15:00Z'
  },
  {
    id: '3',
    clientId: '3',
    clientName: 'Pedro Oliveira',
    items: [
      { id: '5', name: 'Fonte 500W 80 Plus', quantity: 1, price: 280.00 }
    ],
    total: 280.00,
    status: 'completed',
    paymentMethod: 'Dinheiro',
    createdAt: '2024-01-20T16:45:00Z'
  }
]

const mockFinancialTransactions: FinancialTransaction[] = [
  {
    id: '1',
    type: 'income',
    category: 'Vendas',
    description: 'Venda de hardware - João Silva',
    amount: 810.00,
    date: '2024-01-15T14:30:00Z',
    status: 'completed'
  },
  {
    id: '2',
    type: 'income',
    category: 'Vendas',
    description: 'Venda de hardware - Pedro Oliveira',
    amount: 280.00,
    date: '2024-01-20T16:45:00Z',
    status: 'completed'
  },
  {
    id: '3',
    type: 'expense',
    category: 'Fornecedores',
    description: 'Compra de estoque - ASUS Brasil',
    amount: -2250.00,
    date: '2024-01-10T09:00:00Z',
    status: 'completed'
  },
  {
    id: '4',
    type: 'expense',
    category: 'Operacional',
    description: 'Aluguel do escritório',
    amount: -1200.00,
    date: '2024-01-01T00:00:00Z',
    status: 'completed'
  },
  {
    id: '5',
    type: 'income',
    category: 'Vendas',
    description: 'Venda de hardware - Maria Santos',
    amount: 1070.00,
    date: '2024-01-18T10:15:00Z',
    status: 'pending'
  }
]

const mockWarrantyAlerts: WarrantyAlert[] = [
  {
    id: '1',
    type: 'low_stock',
    title: 'Estoque baixo - SSD 256GB',
    description: 'O item SSD 256GB SATA está com estoque abaixo do mínimo (8/5)',
    severity: 'medium',
    createdAt: '2024-01-20T16:20:00Z',
    resolved: false
  },
  {
    id: '2',
    type: 'low_stock',
    title: 'Estoque baixo - Fonte 500W',
    description: 'O item Fonte 500W 80 Plus está com estoque abaixo do mínimo (6/4)',
    severity: 'low',
    createdAt: '2024-01-17T15:25:00Z',
    resolved: false
  },
  {
    id: '3',
    type: 'expiring',
    title: 'Garantia expirando - Placa Mãe ASUS',
    description: 'A garantia da Placa Mãe ASUS B450M expira em 30 dias',
    severity: 'high',
    createdAt: '2024-01-19T10:00:00Z',
    resolved: false
  }
]

// Handlers para Clientes
export const clientHandlers = [
  http.get('/api/clients', () => {
    return HttpResponse.json({
      data: mockClients,
      total: mockClients.length,
      page: 1,
      limit: 20
    })
  }),

  http.post('/api/clients', async ({ request }) => {
    const newClient = await request.json() as Omit<Client, 'id' | 'createdAt' | 'updatedAt'>
    const client: Client = {
      ...newClient,
      id: (mockClients.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    mockClients.push(client)
    return HttpResponse.json(client, { status: 201 })
  }),

  http.patch('/api/clients/:id', async ({ params, request }) => {
    const { id } = params
    const updates = await request.json()
    const clientIndex = mockClients.findIndex(c => c.id === id)
    
    if (clientIndex === -1) {
      return HttpResponse.json({ error: 'Cliente não encontrado' }, { status: 404 })
    }
    
    mockClients[clientIndex] = {
      ...mockClients[clientIndex],
      ...(updates as Partial<Client>),
      updatedAt: new Date().toISOString()
    }
    
    return HttpResponse.json(mockClients[clientIndex])
  }),

  http.delete('/api/clients/:id', ({ params }) => {
    const { id } = params
    const clientIndex = mockClients.findIndex(c => c.id === id)
    
    if (clientIndex === -1) {
      return HttpResponse.json({ error: 'Cliente não encontrado' }, { status: 404 })
    }
    
    mockClients.splice(clientIndex, 1)
    return HttpResponse.json({ message: 'Cliente removido com sucesso' })
  })
]

// Handlers para Estoque
export const inventoryHandlers = [
  http.get('/api/inventory', () => {
    return HttpResponse.json({
      data: mockInventory,
      total: mockInventory.length,
      page: 1,
      limit: 20
    })
  }),

  http.post('/api/inventory', async ({ request }) => {
    const newItem = await request.json() as Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>
    const item: InventoryItem = {
      ...newItem,
      id: (mockInventory.length + 1).toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    mockInventory.push(item)
    return HttpResponse.json(item, { status: 201 })
  }),

  http.patch('/api/inventory/:id', async ({ params, request }) => {
    const { id } = params
    const updates = await request.json()
    const itemIndex = mockInventory.findIndex(i => i.id === id)
    
    if (itemIndex === -1) {
      return HttpResponse.json({ error: 'Item não encontrado' }, { status: 404 })
    }
    
    mockInventory[itemIndex] = {
      ...mockInventory[itemIndex],
      ...(updates as Partial<InventoryItem>),
      updatedAt: new Date().toISOString()
    }
    
    return HttpResponse.json(mockInventory[itemIndex])
  })
]

// Handlers para Vendas
export const salesHandlers = [
  http.get('/api/sales', () => {
    return HttpResponse.json({
      data: mockSales,
      total: mockSales.length,
      page: 1,
      limit: 20
    })
  }),

  http.post('/api/sales', async ({ request }) => {
    const newSale = await request.json() as Omit<Sale, 'id' | 'createdAt'>
    const sale: Sale = {
      ...newSale,
      id: (mockSales.length + 1).toString(),
      createdAt: new Date().toISOString()
    }
    mockSales.push(sale)
    return HttpResponse.json(sale, { status: 201 })
  })
]

// Handlers para Financeiro
export const financialHandlers = [
  http.get('/api/financial', () => {
    return HttpResponse.json({
      data: mockFinancialTransactions,
      total: mockFinancialTransactions.length,
      page: 1,
      limit: 20
    })
  }),

  http.post('/api/financial', async ({ request }) => {
    const newTransaction = await request.json() as Omit<FinancialTransaction, 'id'>
    const transaction: FinancialTransaction = {
      ...newTransaction,
      id: (mockFinancialTransactions.length + 1).toString()
    }
    mockFinancialTransactions.push(transaction)
    return HttpResponse.json(transaction, { status: 201 })
  })
]

// Handlers para Garantia
export const warrantyHandlers = [
  http.get('/api/warranty/alerts', () => {
    return HttpResponse.json({
      data: mockWarrantyAlerts,
      total: mockWarrantyAlerts.length
    })
  }),

  http.patch('/api/warranty/alerts/:id/resolve', ({ params }) => {
    const { id } = params
    const alertIndex = mockWarrantyAlerts.findIndex(a => a.id === id)
    
    if (alertIndex === -1) {
      return HttpResponse.json({ error: 'Alerta não encontrado' }, { status: 404 })
    }
    
    mockWarrantyAlerts[alertIndex].resolved = true
    return HttpResponse.json(mockWarrantyAlerts[alertIndex])
  })
]

// Exportar todos os handlers
export const handlers = [
  ...clientHandlers,
  ...inventoryHandlers,
  ...salesHandlers,
  ...financialHandlers,
  ...warrantyHandlers
] 