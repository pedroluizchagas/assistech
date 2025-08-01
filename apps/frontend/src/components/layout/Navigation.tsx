// Navigation Component - Single Responsibility Principle
// Assistência Técnica SaaS

import React from 'react'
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
  ChevronDown
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Logo } from '@/components/ui/Logo'
import { Badge } from '@/components/ui/badge'
import type { NavigationItem } from './types'

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    id: 'os',
    name: 'Ordens de Serviço',
    href: '/os',
    icon: FileText,
    badge: {
      count: 12,
      variant: 'default',
    },
  },
  {
    id: 'clientes',
    name: 'Clientes',
    href: '/clientes',
    icon: Users,
  },
  {
    id: 'estoque',
    name: 'Estoque',
    href: '/estoque',
    icon: Package,
    badge: {
      count: 3,
      variant: 'warning',
    },
  },
  {
    id: 'financeiro',
    name: 'Financeiro',
    href: '/financeiro',
    icon: DollarSign,
  },
  {
    id: 'relatorios',
    name: 'Relatórios',
    href: '/relatorios',
    icon: BarChart3,
  },
  {
    id: 'chat',
    name: 'Chat',
    href: '/chat',
    icon: MessageSquare,
    badge: {
      count: 5,
      variant: 'success',
    },
  },
  {
    id: 'agenda',
    name: 'Agenda',
    href: '/agenda',
    icon: Calendar,
  },
  {
    id: 'notificacoes',
    name: 'Notificações',
    href: '/notificacoes',
    icon: Bell,
    badge: {
      count: 8,
      variant: 'destructive',
    },
  },
  {
    id: 'configuracoes',
    name: 'Configurações',
    href: '/configuracoes',
    icon: Settings,
  },
]

interface NavigationProps {
  collapsed?: boolean
  className?: string
}

export function Navigation({ collapsed = false, className }: NavigationProps) {
  const router = useRouter()
  const currentPath = router.state.location.pathname

  return (
    <nav className={cn('flex flex-col space-y-1', className)}>
      {navigationItems.map((item) => {
        const isActive = currentPath === item.href
        const Icon = item.icon

        return (
          <Link
            key={item.id}
            to={item.href}
            className={cn(
              'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-all duration-200',
              'hover:bg-accent hover:text-accent-foreground',
              'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
              isActive
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground',
              item.disabled && 'opacity-50 cursor-not-allowed pointer-events-none'
            )}
          >
            <div className="relative flex items-center flex-1">
              <Icon
                className={cn(
                  'h-5 w-5 flex-shrink-0 transition-colors',
                  isActive ? 'text-primary-foreground' : 'text-muted-foreground group-hover:text-accent-foreground'
                )}
              />
              
              {!collapsed && (
                <>
                  <span className="ml-3 flex-1">{item.name}</span>
                  
                  {/* Badge */}
                  {item.badge && (
                    <Badge
                      variant={item.badge.variant || 'default'}
                      className="ml-auto h-5 px-1.5 text-xs"
                    >
                      {item.badge.count}
                    </Badge>
                  )}
                  
                  {/* Children indicator */}
                  {item.children && item.children.length > 0 && (
                    <ChevronRight className="ml-2 h-4 w-4 text-muted-foreground" />
                  )}
                </>
              )}
            </div>
          </Link>
        )
      })}
    </nav>
  )
}

interface NavigationHeaderProps {
  collapsed?: boolean
}

export function NavigationHeader({ collapsed = false }: NavigationHeaderProps) {
  return (
    <div className="flex h-16 items-center px-6 border-b">
      <Logo className={cn('h-8 w-auto transition-opacity', collapsed && 'opacity-0')} />
    </div>
  )
}

interface NavigationFooterProps {
  collapsed?: boolean
  user?: {
    name: string
    email: string
    avatar?: string
  }
}

export function NavigationFooter({ collapsed = false, user }: NavigationFooterProps) {
  return (
    <div className="border-t p-4">
      <div className="flex items-center space-x-3">
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          {user?.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name}
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <span className="text-sm font-medium text-primary-foreground">
              {user?.name?.charAt(0) || 'U'}
            </span>
          )}
        </div>
        
        {!collapsed && user && (
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {user.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {user.email}
            </p>
          </div>
        )}
      </div>
    </div>
  )
} 