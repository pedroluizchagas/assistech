// Ultra Premium Topbar - Modern SaaS Design
// Advanced Search, Notifications & User Menu

import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import { useLayout } from './LayoutContext'
import { Button } from '@/components/ui/button'
import { 
  Search,
  Bell,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  Menu,
  Command,
  Zap,
  MessageSquare,
  Calendar,
  Plus,
  Filter,
  Star
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useTheme } from '@/components/providers/ThemeProvider'

export function Topbar() {
  const { config } = useLayout()
  const { user, logout } = useAuth()
  const { theme, setTheme } = useTheme()
  const [searchFocused, setSearchFocused] = useState(false)
  
  const sidebarCollapsed = config.sidebar.collapsed

  return (
    <header className={cn(
      'sticky top-0 z-40 h-20', // Taller header
      'glass-premium',
      'border-b border-white/10 dark:border-white/5',
      'shadow-premium',
      'transition-all duration-500'
    )}>
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 dark:from-indigo-500/10 dark:via-purple-500/10 dark:to-pink-500/10 pointer-events-none" />
      
      <div className="relative flex items-center justify-between h-full px-8">
        {/* Left Side - Advanced Search */}
        <div className="flex items-center space-x-6">
          {/* Premium Search */}
          <div className={cn(
            'relative group transition-all duration-300',
            searchFocused ? 'w-96' : 'w-80'
          )}>
            <div className={cn(
              'absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-all duration-300'
            )} />
            
            <div className="relative flex items-center">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              <input
                type="text"
                placeholder="Buscar clientes, produtos, atendimentos..."
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={cn(
                  'w-full h-12 pl-12 pr-16',
                  'bg-white/10 dark:bg-white/5',
                  'border border-white/20 dark:border-white/10',
                  'rounded-2xl',
                  'text-sm font-medium',
                  'placeholder-slate-400',
                  'focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50',
                  'transition-all duration-300',
                  'backdrop-blur-xl'
                )}
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                <kbd className="px-2 py-1 text-xs bg-slate-200 dark:bg-slate-700 rounded-lg font-mono">
                  ⌘K
                </kbd>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="hidden lg:flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="sm"
              className="h-10 px-4 bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-200"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="h-10 px-4 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 rounded-xl hover:from-indigo-500/30 hover:to-purple-500/30 transition-all duration-200 text-indigo-300"
            >
              <Plus className="h-4 w-4 mr-2" />
              Novo
            </Button>
          </div>
        </div>

        {/* Right Side - Premium Actions */}
        <div className="flex items-center space-x-4">
          {/* Premium Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={cn(
                'h-11 w-11 p-0 rounded-2xl hover-glow group',
                'bg-white/10 dark:bg-white/5',
                'border border-white/20 dark:border-white/10',
                'hover:bg-white/20 dark:hover:bg-white/10',
                'transition-all duration-300'
              )}
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-amber-500 group-hover:rotate-12 transition-transform duration-300" />
              ) : (
                <Moon className="h-5 w-5 text-indigo-500 group-hover:-rotate-12 transition-transform duration-300" />
              )}
            </Button>

            {/* Messages */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                'h-11 w-11 p-0 rounded-2xl hover-glow group relative',
                'bg-white/10 dark:bg-white/5',
                'border border-white/20 dark:border-white/10',
                'hover:bg-white/20 dark:hover:bg-white/10',
                'transition-all duration-300'
              )}
            >
              <MessageSquare className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full text-xs text-white flex items-center justify-center font-bold animate-pulse">
                7
              </div>
            </Button>

            {/* Notifications */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                'h-11 w-11 p-0 rounded-2xl hover-glow group relative',
                'bg-white/10 dark:bg-white/5',
                'border border-white/20 dark:border-white/10',
                'hover:bg-white/20 dark:hover:bg-white/10',
                'transition-all duration-300'
              )}
            >
              <Bell className="h-5 w-5 text-orange-500 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full text-xs text-white flex items-center justify-center font-bold animate-bounce">
                3
              </div>
            </Button>

            {/* Calendar */}
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                'h-11 w-11 p-0 rounded-2xl hover-glow group',
                'bg-white/10 dark:bg-white/5',
                'border border-white/20 dark:border-white/10',
                'hover:bg-white/20 dark:hover:bg-white/10',
                'transition-all duration-300'
              )}
            >
              <Calendar className="h-5 w-5 text-purple-500 group-hover:scale-110 transition-transform duration-300" />
            </Button>
          </div>

          {/* Premium User Menu */}
          {user && (
            <div className="flex items-center space-x-4">
              {/* User Info */}
              <div className="hidden lg:block text-right">
                <p className="font-semibold text-slate-900 dark:text-white flex items-center">
                  {user.name}
                  <Star className="h-4 w-4 ml-1 text-yellow-500 fill-current" />
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 capitalize flex items-center justify-end">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                  {user.role.toLowerCase()} • Premium
                </p>
              </div>
              
              {/* Premium Avatar */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-75 transition-opacity duration-300" />
                <Button
                  variant="ghost"
                  size="sm"
                  className="relative h-12 w-12 p-0 rounded-2xl hover-scale"
                >
                  <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-glow">
                    <span className="text-white font-bold text-lg">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </Button>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-900 animate-pulse" />
              </div>

              {/* Settings */}
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'h-11 w-11 p-0 rounded-2xl hover-glow group',
                  'bg-white/10 dark:bg-white/5',
                  'border border-white/20 dark:border-white/10',
                  'hover:bg-white/20 dark:hover:bg-white/10',
                  'transition-all duration-300'
                )}
              >
                <Settings className="h-5 w-5 text-slate-600 dark:text-slate-400 group-hover:rotate-90 transition-transform duration-300" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}