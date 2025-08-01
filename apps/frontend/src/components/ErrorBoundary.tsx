// Premium Error Boundary - Tratamento Elegante de Erros
// Assistência Técnica SaaS

import React from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
  errorInfo?: React.ErrorInfo
}

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<{ error: Error; reset: () => void }>
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error
    }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Ignore extension-related errors
    if (error.message?.includes('message channel closed') || 
        error.message?.includes('Extension context invalidated') ||
        error.message?.includes('listener indicated an asynchronous response')) {
      this.setState({ hasError: false })
      return
    }

    console.error('ErrorBoundary caught an error:', error, errorInfo)
    this.setState({
      hasError: true,
      error,
      errorInfo
    })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback
        return (
          <FallbackComponent 
            error={this.state.error!} 
            reset={() => this.setState({ hasError: false })} 
          />
        )
      }

      return <PremiumErrorFallback error={this.state.error!} reset={() => this.setState({ hasError: false })} />
    }

    return this.props.children
  }
}

function PremiumErrorFallback({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center p-6">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 dark:from-blue-900/10 dark:via-indigo-900/5 dark:to-purple-900/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="glass-premium p-12 max-w-2xl w-full text-center">
        {/* Error Icon */}
        <div className="w-20 h-20 mx-auto mb-8 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center">
          <AlertTriangle className="w-10 h-10 text-white" />
        </div>

        {/* Error Title */}
        <h1 className="text-3xl font-bold mb-4">
          <span className="gradient-text">Oops! Algo deu errado</span>
        </h1>

        {/* Error Description */}
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Não se preocupe, nossa equipe já foi notificada. Enquanto isso, 
          você pode tentar recarregar a página ou voltar ao início.
        </p>

        {/* Error Details (Development) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-4 mb-8 text-left">
            <h3 className="font-semibold text-sm mb-2 text-red-600 dark:text-red-400">
              Error Details (Development)
            </h3>
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400 break-all">
              {error.message}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={reset} 
            size="lg" 
            variant="premium"
            className="group"
          >
            <RefreshCw className="w-5 h-5 mr-2 group-hover:rotate-180 transition-transform duration-500" />
            <span>Tentar Novamente</span>
          </Button>
          
          <Button 
            onClick={() => window.location.href = '/'} 
            size="lg" 
            variant="outline"
          >
            <Home className="w-5 h-5 mr-2" />
            <span>Voltar ao Início</span>
          </Button>
        </div>

        {/* Support Link */}
        <p className="text-sm text-muted-foreground mt-8">
          Precisa de ajuda? Entre em contato com nosso{' '}
          <a 
            href="mailto:suporte@assistencia-tecnica.com" 
            className="gradient-text font-medium hover:underline"
          >
            suporte técnico
          </a>
        </p>
      </div>
    </div>
  )
}