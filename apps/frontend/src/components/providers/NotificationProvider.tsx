import React, { createContext, useContext, useEffect, useState } from 'react'
import { Toaster } from '@/components/ui/toaster'

interface Notification {
  id: string
  title: string
  message?: string
  type: 'success' | 'error' | 'warning' | 'info'
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

interface NotificationContextType {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
  requestPermission: () => Promise<boolean>
  hasPermission: boolean
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [hasPermission, setHasPermission] = useState(false)

  useEffect(() => {
    // Check if browser notifications are supported
    if ('Notification' in window) {
      setHasPermission(Notification.permission === 'granted')
    }
  }, [])

  const requestPermission = async (): Promise<boolean> => {
    if (!('Notification' in window)) {
      console.warn('Browser notifications not supported')
      return false
    }

    try {
      const permission = await Notification.requestPermission()
      const granted = permission === 'granted'
      setHasPermission(granted)
      return granted
    } catch (error) {
      console.error('Error requesting notification permission:', error)
      return false
    }
  }

  const addNotification = (notification: Omit<Notification, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const newNotification: Notification = {
      ...notification,
      id,
      duration: notification.duration ?? 5000,
    }

    setNotifications(prev => [...prev, newNotification])

    // Show browser notification if permission granted
    if (hasPermission && notification.title) {
      new Notification(notification.title, {
        body: notification.message,
        icon: '/logo-default.svg',
        badge: '/logo-default.svg',
        tag: id,
        requireInteraction: notification.type === 'error',
      })
    }

    // Auto-remove notification after duration
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(id)
      }, newNotification.duration)
    }
  }

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }

  const clearNotifications = () => {
    setNotifications([])
  }

  const value: NotificationContextType = {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
    requestPermission,
    hasPermission,
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <Toaster />
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

// Utility functions for easy notification creation
export function useNotificationUtils() {
  const { addNotification } = useNotifications()

  return {
    success: (title: string, message?: string, options?: Partial<Notification>) => {
      addNotification({
        title,
        message,
        type: 'success',
        ...options,
      })
    },
    error: (title: string, message?: string, options?: Partial<Notification>) => {
      addNotification({
        title,
        message,
        type: 'error',
        duration: 0, // Don't auto-dismiss errors
        ...options,
      })
    },
    warning: (title: string, message?: string, options?: Partial<Notification>) => {
      addNotification({
        title,
        message,
        type: 'warning',
        ...options,
      })
    },
    info: (title: string, message?: string, options?: Partial<Notification>) => {
      addNotification({
        title,
        message,
        type: 'info',
        ...options,
      })
    },
  }
} 