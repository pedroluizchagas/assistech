// Ultra Premium Dashboard - SaaS Class Design
// Advanced Analytics & Modern Cards

import React from 'react'
import { cn } from '@/lib/utils'
import { LayoutSection, PageContainer } from '@/components/layout/RootLayout'
import {
  DollarSign,
  Users,
  Package,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  Calendar,
  BarChart3,
  Activity,
  Zap,
  Star,
  Award,
  Target,
  Smartphone,
  Wrench,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Eye
} from 'lucide-react'

interface PremiumStatCardProps {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative' | 'neutral'
  icon: React.ComponentType<{ className?: string }>
  gradient: string
  percentage: number
}

function PremiumStatCard({ title, value, change, changeType, icon: Icon, gradient, percentage }: PremiumStatCardProps) {
  return (
    <div className={cn(
      'group relative overflow-hidden',
      'glass-premium p-8 rounded-3xl',
      'border border-white/20 dark:border-white/10',
      'hover-lift transition-all duration-500',
      'shadow-premium hover:shadow-glow-lg'
    )}>
      {/* Background Pattern */}
      <div className={cn(
        'absolute inset-0 opacity-5 dark:opacity-10',
        gradient
      )} />
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-200/30 dark:bg-slate-700/30">
        <div 
          className={cn('h-full transition-all duration-1000 delay-500', gradient)}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="relative">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              {title}
            </p>
            <p className="text-4xl font-bold text-slate-900 dark:text-white">
              {value}
            </p>
          </div>
          <div className={cn(
            'w-16 h-16 rounded-2xl flex items-center justify-center',
            'shadow-glow transition-all duration-300 group-hover:scale-110',
            gradient
          )}>
            <Icon className="w-8 h-8 text-white" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {changeType === 'positive' ? (
              <ArrowUpRight className="w-4 h-4 text-green-500" />
            ) : changeType === 'negative' ? (
              <ArrowDownRight className="w-4 h-4 text-red-500" />
            ) : (
              <div className="w-4 h-4" />
            )}
            <span className={cn(
              'text-sm font-semibold',
              changeType === 'positive' && 'text-green-600 dark:text-green-400',
              changeType === 'negative' && 'text-red-600 dark:text-red-400',
              changeType === 'neutral' && 'text-slate-600 dark:text-slate-400'
            )}>
              {change}
            </span>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            vs. mês anterior
          </span>
        </div>
      </div>
    </div>
  )
}

interface PremiumActivityCardProps {
  title: string
  items: Array<{
    id: string
    description: string
    time: string
    type: 'success' | 'warning' | 'info' | 'premium'
    value?: string
  }>
}

function PremiumActivityCard({ title, items }: PremiumActivityCardProps) {
  return (
    <div className="glass-premium p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-premium">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold gradient-text">
          {title}
        </h3>
        <button className="text-sm font-medium text-indigo-500 hover:text-indigo-600 transition-colors flex items-center space-x-1">
          <Eye className="w-4 h-4" />
          <span>Ver todos</span>
        </button>
      </div>
      
      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={item.id} className="group flex items-center space-x-4 p-4 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-200">
            <div className={cn(
              'w-3 h-3 rounded-full shadow-glow',
              item.type === 'success' && 'bg-gradient-to-r from-green-500 to-emerald-500',
              item.type === 'warning' && 'bg-gradient-to-r from-yellow-500 to-orange-500',
              item.type === 'info' && 'bg-gradient-to-r from-blue-500 to-cyan-500',
              item.type === 'premium' && 'bg-gradient-to-r from-purple-500 to-pink-500'
            )} />
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-indigo-300 transition-colors">
                {item.description}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {item.time}
              </p>
            </div>
            
            {item.value && (
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function DashboardPage() {
  const premiumStats = [
    {
      title: 'Faturamento Mensal',
      value: 'R$ 87.450',
      change: '+23.8%',
      changeType: 'positive' as const,
      icon: DollarSign,
      gradient: 'bg-gradient-to-br from-green-500 to-emerald-600',
      percentage: 89
    },
    {
      title: 'Clientes Ativos',
      value: '2.847',
      change: '+18.2%',
      changeType: 'positive' as const,
      icon: Users,
      gradient: 'bg-gradient-to-br from-blue-500 to-cyan-600',
      percentage: 76
    },
    {
      title: 'Atendimentos',
      value: '156',
      change: '+31.5%',
      changeType: 'positive' as const,
      icon: Wrench,
      gradient: 'bg-gradient-to-br from-purple-500 to-pink-600',
      percentage: 94
    },
    {
      title: 'Taxa Satisfação',
      value: '98.5%',
      change: '+2.1%',
      changeType: 'positive' as const,
      icon: Star,
      gradient: 'bg-gradient-to-br from-orange-500 to-red-600',
      percentage: 98
    }
  ]

  const premiumActivity = [
    {
      id: '1',
      description: 'Atendimento Premium finalizado - iPhone 15 Pro',
      time: 'há 2 minutos',
      type: 'premium' as const,
      value: 'R$ 850'
    },
    {
      id: '2',
      description: 'Novo cliente VIP cadastrado - Maria Silva',
      time: 'há 15 minutos',
      type: 'success' as const,
      value: 'VIP'
    },
    {
      id: '3',
      description: 'Reparo Express concluído - Samsung S24',
      time: 'há 1 hora',
      type: 'info' as const,
      value: 'R$ 420'
    },
    {
      id: '4',
      description: 'Meta mensal atingida! Parabéns equipe!',
      time: 'há 2 horas',
      type: 'success' as const,
      value: '🎉'
    }
  ]

  const upcomingAppointments = [
    {
      id: '1',
      client: 'Pedro Costa',
      service: 'Reparo iPhone 15 Pro Max',
      time: '14:30',
      priority: 'high',
      value: 'R$ 950'
    },
    {
      id: '2',
      client: 'Ana Silva',
      service: 'Troca de bateria MacBook',
      time: '16:00',
      priority: 'medium',
      value: 'R$ 350'
    },
    {
      id: '3',
      client: 'Carlos Santos',
      service: 'Diagnóstico completo iPad',
      time: '17:30',
      priority: 'low',
      value: 'R$ 120'
    }
  ]

  return (
    <PageContainer className="space-y-12">
      {/* Premium Header */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-3xl -inset-4" />
        <div className="relative">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-5xl font-bold gradient-text-premium mb-4">
                Dashboard Premium
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg font-medium">
                Visão completa do seu império tecnológico ✨
              </p>
            </div>
            <div className="hidden lg:flex items-center space-x-4">
              <button className="flex items-center space-x-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-glow hover-lift font-semibold">
                <Plus className="w-5 h-5" />
                <span>Novo Atendimento</span>
              </button>
              <button className="flex items-center space-x-3 glass-premium border border-white/20 dark:border-white/10 px-6 py-3 rounded-2xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 font-semibold">
                <BarChart3 className="w-5 h-5" />
                <span>Relatórios</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Premium Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {premiumStats.map((stat, index) => (
          <PremiumStatCard key={index} {...stat} />
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <PremiumActivityCard 
            title="Atividade em Tempo Real"
            items={premiumActivity}
          />
        </div>
        
        {/* Upcoming Appointments */}
        <div className="glass-premium p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-premium">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold gradient-text">
              Próximos Atendimentos
            </h3>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          </div>
          
          <div className="space-y-6">
            {upcomingAppointments.map((appointment, index) => (
              <div key={appointment.id} className="group p-5 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/20">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-bold text-slate-900 dark:text-white group-hover:text-indigo-300 transition-colors">
                      {appointment.client}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      {appointment.service}
                    </p>
                  </div>
                  <div className={cn(
                    'w-2 h-2 rounded-full',
                    appointment.priority === 'high' && 'bg-red-500',
                    appointment.priority === 'medium' && 'bg-yellow-500',
                    appointment.priority === 'low' && 'bg-green-500'
                  )} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {appointment.time}
                  </span>
                  <span className="text-sm font-bold text-green-600 dark:text-green-400">
                    {appointment.value}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Performance Chart Preview */}
      <div className="glass-premium p-8 rounded-3xl border border-white/20 dark:border-white/10 shadow-premium">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold gradient-text">
            Performance Mensal
          </h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
              <span className="text-sm text-slate-600 dark:text-slate-400">Faturamento</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full" />
              <span className="text-sm text-slate-600 dark:text-slate-400">Atendimentos</span>
            </div>
          </div>
        </div>
        
        {/* Simplified Chart Preview */}
        <div className="h-32 relative bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl flex items-end justify-center p-6">
          <div className="text-center">
            <p className="text-4xl font-bold gradient-text-premium mb-2">📈</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Gráficos detalhados em breve
            </p>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}