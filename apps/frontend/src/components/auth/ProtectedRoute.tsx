// Protected Route Component - Authentication Guard
// Assistência Técnica SaaS

import React from 'react'
import { useAuth } from '@/hooks/useAuth'
import { LoadingPage } from '@/components/ui/loading-spinner'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'OWNER' | 'MANAGER' | 'TECH'
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user, hasRole } = useAuth()

  if (isLoading) {
    return <LoadingPage message="Verificando autenticação..." />
  }

  if (!isAuthenticated) {
    // In a real app, redirect to login
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Acesso Negado
          </h1>
          <p className="text-slate-600 mb-6">
            Você precisa estar logado para acessar esta página.
          </p>
          <button 
            onClick={() => window.location.href = '/login'}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Fazer Login
          </button>
        </div>
      </div>
    )
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-100">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">
            Permissão Insuficiente
          </h1>
          <p className="text-slate-600 mb-6">
            Você não tem permissão para acessar esta página.
          </p>
          <button 
            onClick={() => window.history.back()}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Voltar
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}