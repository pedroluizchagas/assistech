// API Types - TypeScript Definitions
// Assistência Técnica SaaS

// Base types
export interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
}

// Client types
export interface Client extends BaseEntity {
  name: string
  email: string
  phone: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  status: 'active' | 'inactive' | 'blocked'
  notes?: string
  totalOrders?: number
  totalSpent?: number
}

export interface CreateClientRequest {
  name: string
  email: string
  phone: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  notes?: string
}

export interface UpdateClientRequest {
  name?: string
  email?: string
  phone?: string
  address?: string
  city?: string
  state?: string
  zipCode?: string
  notes?: string
  status?: 'active' | 'inactive' | 'blocked'
}

// Inventory types
export interface InventoryItem extends BaseEntity {
  name: string
  sku: string
  description?: string
  category: string
  brand?: string
  model?: string
  quantity: number
  minQuantity: number
  price: number
  cost: number
  supplier?: string
  location?: string
  status: 'available' | 'low_stock' | 'out_of_stock' | 'discontinued'
}

export interface CreateInventoryItemRequest {
  name: string
  sku: string
  description?: string
  category: string
  brand?: string
  model?: string
  quantity: number
  minQuantity: number
  price: number
  cost: number
  supplier?: string
  location?: string
}

export interface UpdateInventoryItemRequest {
  name?: string
  sku?: string
  description?: string
  category?: string
  brand?: string
  model?: string
  quantity?: number
  minQuantity?: number
  price?: number
  cost?: number
  supplier?: string
  location?: string
  status?: 'available' | 'low_stock' | 'out_of_stock' | 'discontinued'
}

// Order/OS types
export interface ServiceOrder extends BaseEntity {
  orderNumber: string
  clientId: string
  client?: Client
  deviceModel: string
  deviceSerial?: string
  problem: string
  diagnosis?: string
  solution?: string
  status: 'pending' | 'in_progress' | 'waiting_parts' | 'completed' | 'cancelled' | 'delivered'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  estimatedCost?: number
  finalCost?: number
  estimatedDelivery?: string
  deliveredAt?: string
  technicianId?: string
  notes?: string
  parts?: InventoryItem[]
}

// Sales types
export interface Sale extends BaseEntity {
  saleNumber: string
  clientId: string
  client?: Client
  items: SaleItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  status: 'pending' | 'paid' | 'cancelled' | 'refunded'
  paymentMethod: 'cash' | 'card' | 'pix' | 'bank_transfer'
  notes?: string
}

export interface SaleItem {
  id: string
  inventoryItemId: string
  inventoryItem?: InventoryItem
  quantity: number
  unitPrice: number
  total: number
}

// Financial types
export interface FinancialTransaction extends BaseEntity {
  type: 'income' | 'expense'
  category: string
  description: string
  amount: number
  date: string
  status: 'pending' | 'completed' | 'cancelled'
  paymentMethod?: 'cash' | 'card' | 'pix' | 'bank_transfer'
  relatedOrderId?: string
  relatedSaleId?: string
  notes?: string
}

// User types
export interface User extends BaseEntity {
  name: string
  email: string
  avatar?: string
  role: 'OWNER' | 'MANAGER' | 'TECH'
  status: 'active' | 'inactive'
  lastLogin?: string
  permissions: string[]
}

// API Response types
export interface ApiResponse<T> {
  data: T
  message: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// Error types
export interface ApiError {
  message: string
  code: string
  details?: any
}