// Modern Dashboard - Design de Classe Mundial
// Assistência Técnica SaaS

import React from 'react'
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  FileText, 
  Clock,
  CheckCircle,
  AlertTriangle,
  Star,
  Zap,
  Target,
  Activity,
  BarChart3,
  Calendar,
  MessageSquare,
  Settings
} from 'lucide-react'
import { 
  ModernLayout, 
  ModernPageContainer, 
  ModernPageHeader, 
  ModernCard, 
  ModernStatsCard, 
  ModernButton 
} from './ModernLayout'

export function ModernDashboard() {
  const stats = [
    {
      title: 'Total de OS',
      value: '1,234',
      change: '+20.1% este mês',
      icon: FileText,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Clientes Ativos',
      value: '856',
      change: '+12.5% este mês',
      icon: Users,
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Receita Mensal',
      value: 'R$ 45,231',
      change: '+18.3% este mês',
      icon: DollarSign,
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      title: 'Estoque Baixo',
      value: '3',
      change: 'Atenção necessária',
      icon: Package,
      gradient: 'from-red-500 to-pink-500'
    }
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'os',
      title: 'OS #001 - Cliente João Silva',
      description: 'Ordem de serviço criada',
      time: '2 minutos atrás',
      status: 'success'
    },
    {
      id: 2,
      type: 'payment',
      title: 'Pagamento Recebido',
      description: 'R$ 150,00 - OS #002',
      time: '15 minutos atrás',
      status: 'success'
    },
    {
      id: 3,
      type: 'stock',
      title: 'Estoque Baixo',
      description: 'Peça XYZ - 2 unidades restantes',
      time: '1 hora atrás',
      status: 'warning'
    },
    {
      id: 4,
      type: 'client',
      title: 'Novo Cliente',
      description: 'Maria Santos cadastrada',
      time: '2 horas atrás',
      status: 'success'
    }
  ]

  const quickActions = [
    { name: 'Nova OS', icon: FileText, gradient: 'from-blue-500 to-cyan-500' },
    { name: 'Novo Cliente', icon: Users, gradient: 'from-green-500 to-emerald-500' },
    { name: 'Estoque', icon: Package, gradient: 'from-orange-500 to-red-500' },
    { name: 'Relatórios', icon: BarChart3, gradient: 'from-purple-500 to-pink-500' },
    { name: 'Agenda', icon: Calendar, gradient: 'from-rose-500 to-pink-500' },
    { name: 'Chat', icon: MessageSquare, gradient: 'from-teal-500 to-cyan-500' }
  ]

  return (
    <ModernLayout>
      <ModernPageContainer>
        {/* Header */}
        <ModernPageHeader
          title="Dashboard"
          subtitle="Visão geral da sua assistência técnica"
          actions={
            <div className="flex items-center space-x-3">
              <ModernButton variant="outline">
                <Settings className="h-4 w-4 mr-2" />
                Configurações
              </ModernButton>
              <ModernButton variant="gradient">
                <Zap className="h-4 w-4 mr-2" />
                Ações Rápidas
              </ModernButton>
            </div>
          }
        />

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat, index) => (
            <ModernStatsCard
              key={index}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              icon={stat.icon}
              gradient={stat.gradient}
            />
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Quick Actions */}
          <ModernCard className="lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Ações Rápidas</h3>
              <Zap className="h-5 w-5 text-blue-400" />
            </div>
            <div className="grid gap-3">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  className="flex items-center space-x-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300 group"
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${action.gradient}`}>
                    <action.icon className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white">
                    {action.name}
                  </span>
                </button>
              ))}
            </div>
          </ModernCard>

          {/* Recent Activity */}
          <ModernCard className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Atividade Recente</h3>
              <Activity className="h-5 w-5 text-green-400" />
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center space-x-4 p-4 rounded-xl bg-slate-800/30 hover:bg-slate-700/30 transition-all duration-300"
                >
                                     <div className={cn(
                     'p-2 rounded-lg',
                     activity.status === 'success' ? 'bg-green-500/20 text-green-400' : '',
                     activity.status === 'warning' ? 'bg-yellow-500/20 text-yellow-400' : ''
                   )}>
                    {activity.status === 'success' ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : (
                      <AlertTriangle className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">{activity.title}</p>
                    <p className="text-xs text-slate-400">{activity.description}</p>
                  </div>
                  <span className="text-xs text-slate-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </ModernCard>
        </div>

        {/* Performance Charts */}
        <div className="grid gap-6 lg:grid-cols-2 mt-8">
          <ModernCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Performance Mensal</h3>
              <TrendingUp className="h-5 w-5 text-blue-400" />
            </div>
            <div className="h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-white">+23%</span>
                </div>
                <p className="text-sm text-slate-400">Crescimento este mês</p>
              </div>
            </div>
          </ModernCard>

          <ModernCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Status das OS</h3>
              <Target className="h-5 w-5 text-purple-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Pendentes</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-slate-700 rounded-full">
                    <div className="w-16 h-2 bg-yellow-500 rounded-full" />
                  </div>
                  <span className="text-sm text-white">45</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Em Andamento</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-slate-700 rounded-full">
                    <div className="w-20 h-2 bg-blue-500 rounded-full" />
                  </div>
                  <span className="text-sm text-white">67</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Concluídas</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 h-2 bg-slate-700 rounded-full">
                    <div className="w-28 h-2 bg-green-500 rounded-full" />
                  </div>
                  <span className="text-sm text-white">123</span>
                </div>
              </div>
            </div>
          </ModernCard>
        </div>
      </ModernPageContainer>
    </ModernLayout>
  )
}

function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ')
} 