// Componente de Login - Design Premium
// Single Responsibility: Gerencia apenas formulário de login
// Open/Closed: Fácil de estender sem modificar
// Interface Segregation: Props específicas
// Dependency Inversion: Depende do hook de auth

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuth } from '@/hooks/useAuth'
import { Loader2, Eye, EyeOff, Smartphone, Shield, Zap, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

// Schema de validação
const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
})

type LoginFormData = z.infer<typeof loginSchema>

interface LoginFormProps {
  onSuccess?: () => void
  onError?: (error: string) => void
  className?: string
}

export function LoginForm({ onSuccess, onError, className }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false)
  const { login, isLoggingIn, error } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data)
      onSuccess?.()
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
      onError?.(errorMessage)
    }
  }

  return (
    <div className={cn(
      'relative w-full max-w-md',
      'animate-in fade-in-0 slide-in-from-bottom-4 duration-700',
      className
    )}>
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-3xl" />
      
      <Card className={cn(
        'relative bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl',
        'border-white/20 dark:border-slate-700/50',
        'shadow-2xl shadow-black/10 dark:shadow-black/30',
        'rounded-3xl overflow-hidden',
        'hover:shadow-3xl hover:shadow-black/20 dark:hover:shadow-black/40',
        'transition-all duration-500'
      )}>
        <CardHeader className="text-center space-y-4 pb-8">
          {/* Logo */}
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
            <Zap className="h-10 w-10 text-white" />
          </div>
          
          <div className="space-y-2">
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Assistência Técnica
            </CardTitle>
            <CardDescription className="text-slate-600 dark:text-slate-400 text-lg">
              Faça login para acessar o sistema
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Email
              </label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  {...register('email')}
                  className={cn(
                    'h-12 px-4',
                    'bg-white/50 dark:bg-slate-800/50',
                    'border-white/20 dark:border-slate-700/50',
                    'focus:bg-white dark:focus:bg-slate-800',
                    'focus:ring-2 focus:ring-blue-500/20',
                    'transition-all duration-200',
                    'rounded-xl',
                    errors.email && 'border-red-300 dark:border-red-600'
                  )}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-500 dark:text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Senha
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  {...register('password')}
                  className={cn(
                    'h-12 px-4 pr-12',
                    'bg-white/50 dark:bg-slate-800/50',
                    'border-white/20 dark:border-slate-700/50',
                    'focus:bg-white dark:focus:bg-slate-800',
                    'focus:ring-2 focus:ring-blue-500/20',
                    'transition-all duration-200',
                    'rounded-xl',
                    errors.password && 'border-red-300 dark:border-red-600'
                  )}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
              {errors.password && (
                <p className="text-sm text-red-500 dark:text-red-400">{errors.password.message}</p>
              )}
            </div>

            {/* Erro geral */}
            {error && (
              <div className="p-4 text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                {error}
              </div>
            )}

            {/* Botão de login */}
            <Button
              type="submit"
              className={cn(
                'w-full h-12',
                'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500',
                'hover:from-blue-600 hover:via-purple-600 hover:to-pink-600',
                'text-white font-semibold',
                'rounded-xl shadow-lg',
                'transition-all duration-200',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'hover:shadow-xl hover:shadow-blue-500/25'
              )}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Entrar
                </>
              )}
            </Button>
          </form>

          {/* Features */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-2">
                <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mx-auto">
                  <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Seguro</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center mx-auto">
                  <Zap className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Rápido</p>
              </div>
              <div className="space-y-2">
                <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/20 rounded-lg flex items-center justify-center mx-auto">
                  <Smartphone className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">Mobile</p>
              </div>
            </div>
          </div>

          {/* Links adicionais */}
          <div className="text-center space-y-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Esqueceu sua senha?{' '}
              <Button variant="link" className="p-0 h-auto text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                Recuperar senha
              </Button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 