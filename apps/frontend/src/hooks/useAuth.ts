// Authentication Hook - Mock Implementation
// Assistência Técnica SaaS

import { useState, useEffect, createContext, useContext } from 'react'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'OWNER' | 'MANAGER' | 'TECH'
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  hasRole: (role: string) => boolean
}

// Mock user for development
const mockUser: User = {
  id: '1',
  name: 'Pedro Santos',
  email: 'pedro@assistencia-tecnica.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
  role: 'OWNER'
}

export function useAuth(): AuthContextType {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check
    const timer = setTimeout(() => {
      setUser(mockUser)
      setIsLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setUser(mockUser)
    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
  }

  const hasRole = (role: string) => {
    if (!user) return false
    const hierarchy = { OWNER: 3, MANAGER: 2, TECH: 1 }
    return hierarchy[user.role] >= hierarchy[role as keyof typeof hierarchy]
  }

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    hasRole
  }
}