// Root Layout Component - Design Premium
// Assistência Técnica SaaS

import React from 'react'
import { cn } from '@/lib/utils'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { LayoutProvider, useLayout } from './LayoutContext'
import { Toaster } from '@/components/ui/toaster'

interface RootLayoutProps {
  children: React.ReactNode
  className?: string
}

function RootLayoutContent({ children, className }: RootLayoutProps) {
  const { config } = useLayout()
  const sidebarCollapsed = config.sidebar.collapsed

  return (
    <div className={cn(
      'flex h-screen overflow-hidden',
      'bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/30',
      'dark:from-slate-950 dark:via-slate-900 dark:to-slate-900',
      'transition-all duration-500',
      className
    )}>
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className={cn(
        'flex flex-1 flex-col transition-all duration-500 ease-out',
        sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-80' // Adjusted for wider sidebar
      )}>
        {/* Topbar */}
        <Topbar />
        
        {/* Main Content Area */}
        <main className={cn(
          'flex-1 overflow-y-auto',
          'bg-transparent',
          'scrollbar-thin scrollbar-thumb-slate-300/50 dark:scrollbar-thumb-slate-600/50',
          'scrollbar-track-transparent hover:scrollbar-thumb-slate-400/70 dark:hover:scrollbar-thumb-slate-500/70',
          'transition-all duration-500'
        )}>
          <div className={cn(
            'container mx-auto px-4 py-6 lg:px-8 lg:py-8',
            'max-w-7xl',
            'animate-in fade-in-0 slide-in-from-bottom-1 duration-500'
          )}>
            {children}
          </div>
        </main>
      </div>
      
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-40">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)`
        }} />
      </div>
    </div>
  )
}

export function RootLayout({ children, className }: RootLayoutProps) {
  return (
    <LayoutProvider>
      <RootLayoutContent className={className}>
        {children}
      </RootLayoutContent>
      <Toaster />
    </LayoutProvider>
  )
}

// Layout HOC for pages that need layout context
export function withLayout<P extends object>(
  Component: React.ComponentType<P>
) {
  return function WithLayoutComponent(props: P) {
    return (
      <LayoutProvider>
        <Component {...props} />
      </LayoutProvider>
    )
  }
}

// Layout wrapper for specific sections
export function LayoutSection({ 
  children, 
  className 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <section className={cn(
      'bg-white dark:bg-slate-900/50',
      'rounded-lg border border-slate-200 dark:border-slate-800',
      'shadow-sm',
      'transition-all duration-200',
      'hover:shadow-md',
      className
    )}>
      {children}
    </section>
  )
}

// Page wrapper with proper spacing and responsive design
export function PageContainer({ 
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
      'animate-in fade-in-0 slide-in-from-bottom-4 duration-700',
      className
    )}>
      {children}
    </div>
  )
} 