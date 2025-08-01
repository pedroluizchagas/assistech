// API Hooks - Mock Implementation
// Assistência Técnica SaaS

import { useState, useEffect } from 'react'

// Mock data generators
const generateMockData = (type: string, count: number = 10) => {
  const data = []
  for (let i = 1; i <= count; i++) {
    switch (type) {
      case 'clients':
        data.push({
          id: i,
          name: `Cliente ${i}`,
          email: `cliente${i}@email.com`,
          phone: `(11) 9999-000${i}`,
          status: 'active'
        })
        break
      case 'inventory':
        data.push({
          id: i,
          name: `Produto ${i}`,
          sku: `SKU00${i}`,
          quantity: Math.floor(Math.random() * 100),
          price: Math.floor(Math.random() * 1000)
        })
        break
      case 'sales':
        data.push({
          id: i,
          amount: Math.floor(Math.random() * 5000),
          date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        })
        break
      case 'financial':
        data.push({
          id: i,
          type: Math.random() > 0.5 ? 'income' : 'expense',
          amount: Math.floor(Math.random() * 1000),
          description: `Transação ${i}`
        })
        break
      case 'warranty':
        data.push({
          id: i,
          deviceModel: `iPhone ${10 + i}`,
          expiryDate: new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000),
          status: 'active'
        })
        break
    }
  }
  return data
}

const useApiHook = (endpoint: string, count: number = 10) => {
  const [data, setData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000))
        
        const mockData = generateMockData(endpoint, count)
        setData({
          data: mockData,
          total: mockData.length,
          ...endpoint === 'sales' && { total: mockData.reduce((sum, sale) => sum + sale.amount, 0) }
        })
      } catch (err) {
        setError(err)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [endpoint, count])

  return { data, isLoading, error }
}

// Data fetching hooks
export const useClients = () => useApiHook('clients', 156)
export const useInventory = () => useApiHook('inventory', 89)
export const useSales = () => useApiHook('sales', 45)
export const useFinancialTransactions = () => useApiHook('financial', 23)
export const useWarrantyAlerts = () => useApiHook('warranty', 12)

// Mutation hooks for CRUD operations
export const useCreateClient = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const createClient = async (clientData: any) => {
    setIsLoading(true)
    setError(null)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Client created:', clientData)
      return { success: true, id: Math.random().toString() }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { createClient, isLoading, error }
}

export const useUpdateClient = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const updateClient = async (id: string, clientData: any) => {
    setIsLoading(true)
    setError(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      console.log('Client updated:', id, clientData)
      return { success: true }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { updateClient, isLoading, error }
}

export const useDeleteClient = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const deleteClient = async (id: string) => {
    setIsLoading(true)
    setError(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 600))
      console.log('Client deleted:', id)
      return { success: true }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { deleteClient, isLoading, error }
}

// Similar hooks for other entities
export const useCreateInventoryItem = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const createItem = async (itemData: any) => {
    setIsLoading(true)
    setError(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Item created:', itemData)
      return { success: true, id: Math.random().toString() }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { createItem, isLoading, error }
}

export const useCreateSale = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const createSale = async (saleData: any) => {
    setIsLoading(true)
    setError(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 1200))
      console.log('Sale created:', saleData)
      return { success: true, id: Math.random().toString() }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { createSale, isLoading, error }
}

// Warranty-specific hooks
export const useResolveWarrantyAlert = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const resolveAlert = async (alertId: string, resolution: string) => {
    setIsLoading(true)
    setError(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      console.log('Warranty alert resolved:', alertId, resolution)
      return { success: true }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { resolveAlert, isLoading, error }
}

export const useCreateWarranty = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const createWarranty = async (warrantyData: any) => {
    setIsLoading(true)
    setError(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log('Warranty created:', warrantyData)
      return { success: true, id: Math.random().toString() }
    } catch (err) {
      setError(err)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  return { createWarranty, isLoading, error }
}