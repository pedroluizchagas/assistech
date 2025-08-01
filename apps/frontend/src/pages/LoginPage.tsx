// Página de Login - Design Premium
// Single Responsibility: Gerencia apenas a página de login
// Open/Closed: Fácil de estender sem modificar
// Interface Segregation: Props específicas
// Dependency Inversion: Depende do componente de login

import React, { useEffect } from 'react'
import { LoginForm } from '@/components/auth/LoginForm'
import { useAuth } from '@/hooks/useAuth'
import { useNavigate } from '@tanstack/react-router'
import { LoadingPage } from '@/components/ui/loading-spinner'

export function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  // Redirecionar se já estiver autenticado
  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      navigate({ to: '/' })
    }
  }, [isAuthenticated, isLoading, navigate])

  // Mostrar loading enquanto verifica autenticação
  if (isLoading) {
    return <LoadingPage message="Verificando autenticação..." />
  }

  // Se já estiver autenticado, não mostrar a página
  if (isAuthenticated) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-4 transition-colors duration-500">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 dark:from-blue-900/10 dark:via-indigo-900/5 dark:to-purple-900/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-400/5 rounded-full blur-3xl animate-pulse delay-500" />
      </div>
      
      <LoginForm
        onSuccess={() => {
          navigate({ to: '/' })
        }}
        onError={(error) => {
          console.error('Erro no login:', error)
        }}
      />
    </div>
  )
} 