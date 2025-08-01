// Layout Context - Estado Global do Layout
// Assistência Técnica SaaS

import React, { createContext, useContext, useState, ReactNode } from 'react'

// Types
interface LayoutConfig {
  sidebar: {
    collapsed: boolean
    width: number
  }
  topbar: {
    searchEnabled: boolean
    notificationsEnabled: boolean
  }
}

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'OWNER' | 'MANAGER' | 'TECH'
}

interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  timestamp: string
}

interface LayoutContextType {
  config: LayoutConfig
  user: User | null
  notifications: Notification[]
  unreadCount: number
  searchQuery: string
  setSearchQuery: (query: string) => void
  toggleSidebar: () => void
  markNotificationAsRead: (id: string) => void
  clearAllNotifications: () => void
}

// Default values
const defaultConfig: LayoutConfig = {
  sidebar: {
    collapsed: false,
    width: 256
  },
  topbar: {
    searchEnabled: true,
    notificationsEnabled: true
  }
}

const mockUser: User = {
  id: '1',
  name: 'Pedro Santos',
  email: 'pedro@assistencia-tecnica.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
  role: 'OWNER'
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'Nova OS Criada',
    message: 'OS #1234 foi criada para iPhone 12',
    type: 'info',
    read: false,
    timestamp: '2 min atrás'
  },
  {
    id: '2',
    title: 'Pagamento Recebido',
    message: 'Pagamento de R$ 450 foi confirmado',
    type: 'success',
    read: false,
    timestamp: '15 min atrás'
  },
  {
    id: '3',
    title: 'Estoque Baixo',
    message: 'Tela iPhone 11 com apenas 2 unidades',
    type: 'warning',
    read: true,
    timestamp: '1 hora atrás'
  }
]

// Context
const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

// Provider
interface LayoutProviderProps {
  children: ReactNode
}

export function LayoutProvider({ children }: LayoutProviderProps) {
  const [config, setConfig] = useState<LayoutConfig>(defaultConfig)
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [searchQuery, setSearchQuery] = useState('')

  const unreadCount = notifications.filter(n => !n.read).length

  const toggleSidebar = () => {
    setConfig(prev => ({
      ...prev,
      sidebar: {
        ...prev.sidebar,
        collapsed: !prev.sidebar.collapsed
      }
    }))
  }

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification =>
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    )
  }

  const clearAllNotifications = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    )
  }

  const value: LayoutContextType = {
    config,
    user: mockUser,
    notifications,
    unreadCount,
    searchQuery,
    setSearchQuery,
    toggleSidebar,
    markNotificationAsRead,
    clearAllNotifications
  }

  return (
    <LayoutContext.Provider value={value}>
      {children}
    </LayoutContext.Provider>
  )
}

// Hook
export function useLayout() {
  const context = useContext(LayoutContext)
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }
  return context
}