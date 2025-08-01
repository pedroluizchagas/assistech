import api from '@/lib/api'
import type {
  Client,
  CreateClientRequest,
  UpdateClientRequest,
  InventoryItem,
  CreateInventoryItemRequest,
  UpdateInventoryItemRequest,
  Sale,
  CreateSaleRequest,
  FinancialTransaction,
  CreateFinancialTransactionRequest,
  WarrantyAlert,
  PaginatedResponse
} from '@/types/api'

// Serviços para Clientes
export const clientsApi = {
  async getClients(): Promise<PaginatedResponse<Client>> {
    const response = await api.get('/api/clients')
    return response.data
  },

  async createClient(data: CreateClientRequest): Promise<Client> {
    const response = await api.post('/api/clients', data)
    return response.data
  },

  async updateClient(id: string, data: UpdateClientRequest): Promise<Client> {
    const response = await api.patch(`/api/clients/${id}`, data)
    return response.data
  },

  async deleteClient(id: string): Promise<{ message: string }> {
    const response = await api.delete(`/api/clients/${id}`)
    return response.data
  }
}

// Serviços para Estoque
export const inventoryApi = {
  async getInventory(): Promise<PaginatedResponse<InventoryItem>> {
    const response = await api.get('/api/inventory')
    return response.data
  },

  async createInventoryItem(data: CreateInventoryItemRequest): Promise<InventoryItem> {
    const response = await api.post('/api/inventory', data)
    return response.data
  },

  async updateInventoryItem(id: string, data: UpdateInventoryItemRequest): Promise<InventoryItem> {
    const response = await api.patch(`/api/inventory/${id}`, data)
    return response.data
  }
}

// Serviços para Vendas
export const salesApi = {
  async getSales(): Promise<PaginatedResponse<Sale>> {
    const response = await api.get('/api/sales')
    return response.data
  },

  async createSale(data: CreateSaleRequest): Promise<Sale> {
    const response = await api.post('/api/sales', data)
    return response.data
  }
}

// Serviços para Financeiro
export const financialApi = {
  async getFinancialTransactions(): Promise<PaginatedResponse<FinancialTransaction>> {
    const response = await api.get('/api/financial')
    return response.data
  },

  async createFinancialTransaction(data: CreateFinancialTransactionRequest): Promise<FinancialTransaction> {
    const response = await api.post('/api/financial', data)
    return response.data
  }
}

// Serviços para Garantia
export const warrantyApi = {
  async getWarrantyAlerts(): Promise<{ data: WarrantyAlert[], total: number }> {
    const response = await api.get('/api/warranty/alerts')
    return response.data
  },

  async resolveWarrantyAlert(id: string): Promise<WarrantyAlert> {
    const response = await api.patch(`/api/warranty/alerts/${id}/resolve`)
    return response.data
  }
} 