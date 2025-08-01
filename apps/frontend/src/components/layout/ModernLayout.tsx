// Modern Layout - Design de Classe Mundial
// Assistência Técnica SaaS

import React from 'react'
import { cn } from '@/lib/utils'
import { ModernSidebar } from './ModernSidebar'
import { ModernTopbar } from './ModernTopbar'
import { LayoutProvider, useLayout } from './LayoutContext'

interface ModernLayoutProps {
  children: React.ReactNode
  className?: string
}

function ModernLayoutContent({ children, className }: ModernLayoutProps) {
  const { config } = useLayout()
  const sidebarCollapsed = config.sidebar.collapsed

  return (
    <div className={cn(
      'flex h-screen overflow-hidden',
      'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900',
      className
    )}>
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Sidebar */}
      <ModernSidebar />
      
      {/* Main Content */}
      <div className={cn(
        'flex flex-1 flex-col transition-all duration-500 ease-out',
        sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72'
      )}>
        {/* Topbar */}
        <ModernTopbar />
        
        {/* Main Content Area */}
        <main className={cn(
          'flex-1 overflow-y-auto transition-all duration-500 ease-out',
          'scrollbar-thin scrollbar-thumb-slate-600/50 scrollbar-track-transparent',
          'hover:scrollbar-thumb-slate-500/70'
        )}>
          <div className={cn(
            'container mx-auto px-6 py-8',
            'max-w-7xl'
          )}>
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export function ModernLayout({ children, className }: ModernLayoutProps) {
  return (
    <LayoutProvider>
      <ModernLayoutContent className={className}>
        {children}
      </ModernLayoutContent>
    </LayoutProvider>
  )
}

// Modern Page Container
export function ModernPageContainer({ 
  children, 
  className,
  maxWidth = 'max-w-7xl'
}: { 
  children: React.ReactNode
  className?: string
  maxWidth?: string
}) {
  return (
    <div className={cn(
      'mx-auto w-full',
      maxWidth,
      className
    )}>
      {children}
    </div>
  )
}

// Modern Page Header
export function ModernPageHeader({ 
  title, 
  subtitle, 
  actions,
  className 
}: { 
  title: string
  subtitle?: string
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-8', className)}>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-slate-200 to-slate-300 bg-clip-text text-transparent">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-lg text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        
        {actions && (
          <div className="flex items-center space-x-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

// Modern Card Component
export function ModernCard({ 
  children, 
  className,
  gradient = 'from-slate-800/50 to-slate-700/50'
}: { 
  children: React.ReactNode
  className?: string
  gradient?: string
}) {
  return (
    <div className={cn(
      'relative rounded-2xl border border-slate-700/50 backdrop-blur-xl',
      'bg-gradient-to-br',
      gradient,
      'shadow-2xl shadow-black/20',
      'hover:shadow-3xl hover:shadow-black/30 transition-all duration-300',
      className
    )}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/20 rounded-2xl" />
      <div className="relative p-6">
        {children}
      </div>
    </div>
  )
}

// Modern Stats Card
export function ModernStatsCard({ 
  title, 
  value, 
  change, 
  icon: Icon,
  gradient = 'from-blue-500 to-cyan-500',
  className 
}: { 
  title: string
  value: string
  change?: string
  icon: React.ComponentType<{ className?: string }>
  gradient?: string
  className?: string
}) {
  return (
    <ModernCard className={cn('group hover:scale-105 transition-transform duration-300', className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
          {change && (
            <p className="text-xs text-slate-500 mt-1">{change}</p>
          )}
        </div>
        <div className={cn(
          'relative p-3 rounded-xl bg-gradient-to-r',
          gradient,
          'shadow-lg group-hover:shadow-xl transition-shadow duration-300'
        )}>
          <div className="absolute inset-0 bg-white/20 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
          <Icon className="relative h-6 w-6 text-white" />
        </div>
      </div>
    </ModernCard>
  )
}

// Modern Button
export function ModernButton({ 
  children, 
  className,
  variant = 'default',
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'gradient' | 'outline'
}) {
  const baseClasses = 'px-6 py-3 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900'
  
  const variants = {
    default: 'bg-slate-800/50 text-white border border-slate-700/50 hover:bg-slate-700/50 hover:border-slate-600/50',
    gradient: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:scale-105',
    outline: 'bg-transparent text-white border border-slate-600/50 hover:bg-slate-800/50 hover:border-slate-500/50'
  }

  return (
    <button 
      className={cn(baseClasses, variants[variant], className)} 
      {...props}
    >
      {children}
    </button>
  )
} 