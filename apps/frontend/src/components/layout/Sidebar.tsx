// Ultra Premium Sidebar - SaaS Class Design
// Modern Glassmorphism & Premium UI

import React from 'react'
import { cn } from '@/lib/utils'
import { useLayout } from './LayoutContext'
import { Button } from '@/components/ui/button'
import { 
  ChevronLeft, 
  ChevronRight,
  Home,
  Users,
  Package,
  DollarSign,
  ShoppingCart,
  Shield,
  Settings,
  BarChart3,
  MessageSquare,
  Calendar,
  FileText,
  Sparkles,
  Plus,
  Search
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useNavigate, useLocation } from '@tanstack/react-router'

interface SidebarItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href: string
  badge?: string
  role?: 'OWNER' | 'MANAGER' | 'TECH'
  isNew?: boolean
}

const sidebarItems: SidebarItem[] = [
  { icon: Home, label: 'Dashboard', href: '/' },
  { icon: Users, label: 'Clientes', href: '/clients' },
  { icon: Package, label: 'Estoque', href: '/inventory' },
  { icon: ShoppingCart, label: 'Vendas', href: '/sales', badge: '5' },
  { icon: DollarSign, label: 'Financeiro', href: '/finance', role: 'MANAGER' },
  { icon: Shield, label: 'Garantia', href: '/warranty', badge: '2' },
  { icon: MessageSquare, label: 'Chat', href: '/chat', isNew: true },
  { icon: Calendar, label: 'Agenda', href: '/agenda' },
  { icon: FileText, label: 'Relatórios', href: '/reports', role: 'MANAGER' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics', role: 'OWNER' },
  { icon: Settings, label: 'Configurações', href: '/settings', role: 'OWNER' },
]

export function Sidebar() {
  const { config, toggleSidebar } = useLayout()
  const { user, hasRole } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const isCollapsed = config.sidebar.collapsed

  const filteredItems = sidebarItems.filter(item => {
    if (!item.role) return true
    return hasRole(item.role)
  })

  return (
    <aside className={cn(
      'fixed left-0 top-0 z-50 h-full',
      'glass-premium', // Premium glassmorphism
      'border-r border-white/10 dark:border-white/5',
      'shadow-premium', // Premium shadow
      'transition-all duration-500 ease-out',
      isCollapsed ? 'w-20' : 'w-80' // Wider for premium feel
    )}>
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5 dark:from-indigo-500/10 dark:via-purple-500/10 dark:to-pink-500/10 pointer-events-none" />
      
      {/* Header */}
      <div className={cn(
        'relative flex items-center justify-between p-6',
        'border-b border-white/10 dark:border-white/5',
        'h-20' // Taller header
      )}>
        {!isCollapsed && (
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-glow">
                <Sparkles className="h-6 w-6 text-white animate-pulse" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-lg gradient-text">Assistência Técnica</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Premium SaaS</p>
            </div>
          </div>
        )}
        
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleSidebar}
          className={cn(
            'h-10 w-10 p-0 hover-glow',
            'bg-white/10 dark:bg-white/5',
            'hover:bg-white/20 dark:hover:bg-white/10',
            'border border-white/20 dark:border-white/10',
            'transition-all duration-300',
            'rounded-xl'
          )}
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5 text-slate-700 dark:text-slate-300" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-slate-700 dark:text-slate-300" />
          )}
        </Button>
      </div>

      {/* Quick Actions */}
      {!isCollapsed && (
        <div className="p-6 space-y-3">
          <Button 
            className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white border-0 rounded-2xl shadow-glow hover-lift font-medium"
          >
            <Plus className="h-5 w-5 mr-3" />
            Novo Atendimento
          </Button>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              placeholder="Buscar rápido..."
              className="w-full h-10 pl-11 pr-4 bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl text-sm placeholder-slate-400 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 transition-all duration-200"
            />
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1 pb-6">
        {filteredItems.map((item, index) => {
          const isActive = location.pathname === item.href
          const Icon = item.icon
          
          return (
            <div key={item.href} className="relative">
              <Button
                variant="ghost"
                className={cn(
                  'w-full h-14 px-4 hover-lift group',
                  'transition-all duration-300',
                  'rounded-2xl border border-transparent',
                  isCollapsed ? 'justify-center' : 'justify-start',
                  isActive 
                    ? 'bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 border-white/20 shadow-glow-lg backdrop-blur-xl' 
                    : 'hover:bg-white/10 dark:hover:bg-white/5 hover:border-white/10'
                )}
                onClick={() => navigate({ to: item.href })}
              >
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-indigo-500 to-purple-500 rounded-r-full" />
                )}
                
                <div className={cn(
                  'flex items-center',
                  isCollapsed ? 'justify-center w-full' : 'w-full'
                )}>
                  <div className={cn(
                    'relative flex items-center justify-center',
                    'w-10 h-10 rounded-xl transition-all duration-300',
                    isActive 
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-500 shadow-glow' 
                      : 'bg-white/10 dark:bg-white/5 group-hover:bg-white/20'
                  )}>
                    <Icon className={cn(
                      'h-5 w-5 transition-all duration-300',
                      isActive ? 'text-white' : 'text-slate-600 dark:text-slate-400'
                    )} />
                  </div>
                  
                  {!isCollapsed && (
                    <div className="flex items-center justify-between flex-1 ml-4">
                      <span className={cn(
                        'font-medium text-sm transition-colors duration-200',
                        isActive 
                          ? 'text-indigo-300 dark:text-indigo-200' 
                          : 'text-slate-700 dark:text-slate-300'
                      )}>
                        {item.label}
                      </span>
                      
                      <div className="flex items-center space-x-2">
                        {item.isNew && (
                          <span className="px-2 py-0.5 text-xs bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-medium animate-pulse">
                            Novo
                          </span>
                        )}
                        {item.badge && (
                          <span className="px-2 py-0.5 text-xs bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-medium shadow-glow">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Button>
            </div>
          )
        })}
      </nav>

      {/* Premium User Profile */}
      {user && (
        <div className={cn(
          'relative p-6',
          'border-t border-white/10 dark:border-white/5',
          'bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10'
        )}>
          {!isCollapsed ? (
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-glow hover-scale cursor-pointer">
                  <span className="text-white font-bold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-900 dark:text-white truncate">
                  {user.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                  {user.role.toLowerCase()} • Online
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 rounded-xl hover:bg-white/20 dark:hover:bg-white/10"
              >
                <Settings className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-glow hover-scale cursor-pointer">
                  <span className="text-white font-bold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900" />
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  )
} 