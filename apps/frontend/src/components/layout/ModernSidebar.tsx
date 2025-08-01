// Modern Sidebar - Design de Classe Mundial
// Assistência Técnica SaaS

import React, { useState } from 'react'
import { Link, useRouter } from '@tanstack/react-router'
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Package, 
  DollarSign, 
  Settings,
  BarChart3,
  MessageSquare,
  Calendar,
  Bell,
  ChevronRight,
  Sparkles,
  Zap,
  Target,
  TrendingUp,
  Shield,
  Star
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useLayout } from './LayoutContext'

const navigationItems = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    gradient: 'from-blue-500 to-cyan-500',
    badge: { count: 0, variant: 'default' as const }
  },
  {
    id: 'os',
    name: 'Ordens de Serviço',
    href: '/os',
    icon: FileText,
    gradient: 'from-purple-500 to-pink-500',
    badge: { count: 12, variant: 'default' as const }
  },
  {
    id: 'clientes',
    name: 'Clientes',
    href: '/clientes',
    icon: Users,
    gradient: 'from-green-500 to-emerald-500',
    badge: { count: 0, variant: 'default' as const }
  },
  {
    id: 'estoque',
    name: 'Estoque',
    href: '/estoque',
    icon: Package,
    gradient: 'from-orange-500 to-red-500',
    badge: { count: 3, variant: 'warning' as const }
  },
  {
    id: 'financeiro',
    name: 'Financeiro',
    href: '/financeiro',
    icon: DollarSign,
    gradient: 'from-yellow-500 to-orange-500',
    badge: { count: 0, variant: 'default' as const }
  },
  {
    id: 'relatorios',
    name: 'Relatórios',
    href: '/relatorios',
    icon: BarChart3,
    gradient: 'from-indigo-500 to-purple-500',
    badge: { count: 0, variant: 'default' as const }
  },
  {
    id: 'chat',
    name: 'Chat',
    href: '/chat',
    icon: MessageSquare,
    gradient: 'from-teal-500 to-cyan-500',
    badge: { count: 5, variant: 'success' as const }
  },
  {
    id: 'agenda',
    name: 'Agenda',
    href: '/agenda',
    icon: Calendar,
    gradient: 'from-rose-500 to-pink-500',
    badge: { count: 0, variant: 'default' as const }
  }
]

interface ModernSidebarProps {
  className?: string
}

export function ModernSidebar({ className }: ModernSidebarProps) {
  const router = useRouter()
  const currentPath = router.state.location.pathname
  const { config, user, toggleSidebar } = useLayout()
  const collapsed = config.sidebar.collapsed
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  return (
    <aside className={cn(
      'fixed left-0 top-0 z-50 h-full transition-all duration-500 ease-out',
      'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900',
      'border-r border-slate-700/50 backdrop-blur-xl',
      'shadow-2xl shadow-black/20',
      collapsed ? 'w-20' : 'w-72',
      className
    )}>
      {/* Glassmorphism Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/20" />
      
      {/* Content */}
      <div className="relative h-full flex flex-col">
        {/* Header */}
        <div className="flex h-20 items-center justify-between px-6 border-b border-slate-700/50">
          <div className={cn(
            'flex items-center space-x-3 transition-all duration-300',
            collapsed && 'justify-center'
          )}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg blur-sm opacity-75" />
              <div className="relative bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg p-2">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                  Assistência
                </h1>
                <p className="text-xs text-slate-400">Técnica Pro</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigationItems.map((item) => {
            const isActive = currentPath === item.href
            const isHovered = hoveredItem === item.id
            const Icon = item.icon

            return (
              <Link
                key={item.id}
                to={item.href}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className={cn(
                  'group relative flex items-center px-4 py-3 rounded-xl transition-all duration-300',
                  'hover:scale-105 hover:shadow-lg hover:shadow-black/20',
                  'focus:outline-none focus:ring-2 focus:ring-blue-500/50',
                  isActive 
                    ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30' 
                    : 'hover:bg-white/5 border border-transparent'
                )}
              >
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-r-full" />
                )}

                {/* Icon Container */}
                <div className={cn(
                  'relative flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300',
                  'group-hover:scale-110',
                  isActive 
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/25' 
                    : `bg-gradient-to-r ${item.gradient} opacity-60 group-hover:opacity-100`
                )}>
                  <Icon className="h-5 w-5 text-white" />
                  
                  {/* Hover Glow */}
                  {isHovered && !isActive && (
                    <div className="absolute inset-0 bg-white/20 rounded-lg animate-pulse" />
                  )}
                </div>

                {!collapsed && (
                  <div className="ml-4 flex-1">
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        'text-sm font-medium transition-colors duration-300',
                        isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                      )}>
                        {item.name}
                      </span>
                      
                      {/* Badge */}
                      {item.badge.count > 0 && (
                        <Badge
                          variant={item.badge.variant}
                          className={cn(
                            'ml-2 h-5 px-1.5 text-xs font-medium',
                            'bg-gradient-to-r from-red-500 to-pink-500 text-white',
                            'shadow-lg shadow-red-500/25'
                          )}
                        >
                          {item.badge.count}
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700/50">
          <div className={cn(
            'flex items-center space-x-3 transition-all duration-300',
            collapsed && 'justify-center'
          )}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-sm opacity-75" />
              <div className="relative w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold text-white">
                  {user.name.charAt(0)}
                </span>
              </div>
            </div>
            
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  {user.name}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {user.email}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
} 