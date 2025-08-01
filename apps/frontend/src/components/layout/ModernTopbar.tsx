// Modern Topbar - Design de Classe Mundial
// Assistência Técnica SaaS

import React, { useState } from 'react'
import { 
  Search, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Sun, 
  Moon,
  Menu,
  Sparkles,
  Zap,
  Crown,
  Star,
  TrendingUp,
  Activity
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useLayout } from './LayoutContext'
import { toggleTheme, isDarkMode } from '@/lib/theme'

interface ModernTopbarProps {
  className?: string
}

export function ModernTopbar({ className }: ModernTopbarProps) {
  const { 
    config, 
    user, 
    notifications, 
    unreadCount, 
    searchQuery, 
    setSearchQuery,
    markNotificationAsRead,
    clearAllNotifications,
    toggleSidebar
  } = useLayout()
  
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header className={cn(
      'flex h-20 items-center justify-between px-6',
      'bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95',
      'border-b border-slate-700/50 backdrop-blur-xl',
      'sticky top-0 z-30 shadow-lg shadow-black/10',
      className
    )}>
      {/* Left Section */}
      <div className="flex items-center space-x-6">
        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="lg:hidden text-slate-300 hover:text-white hover:bg-white/10"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        {/* Search */}
        {config.topbar.searchEnabled && (
          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg blur-sm" />
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Buscar ordens, clientes, produtos..."
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={cn(
                  'w-96 pl-10 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-400',
                  'focus:border-blue-500/50 focus:ring-blue-500/20',
                  'transition-all duration-300',
                  searchFocused && 'ring-2 ring-blue-500/20 shadow-lg shadow-blue-500/10'
                )}
              />
            </div>
          </div>
        )}
      </div>

      {/* Center Section - Stats */}
      <div className="hidden lg:flex items-center space-x-6">
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30">
          <Activity className="h-4 w-4 text-green-400" />
          <span className="text-sm font-medium text-green-300">Online</span>
        </div>
        
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full border border-blue-500/30">
          <TrendingUp className="h-4 w-4 text-blue-400" />
          <span className="text-sm font-medium text-blue-300">+12.5%</span>
        </div>
        
        <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30">
          <Crown className="h-4 w-4 text-purple-400" />
          <span className="text-sm font-medium text-purple-300">Premium</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="relative text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-lg blur-sm opacity-0 hover:opacity-100 transition-opacity" />
          <div className="relative">
            {isDarkMode() ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </div>
        </Button>

        {/* Notifications */}
        {config.topbar.notificationsEnabled && (
          <ModernNotificationsDropdown 
            notifications={notifications}
            unreadCount={unreadCount}
            onMarkAsRead={markNotificationAsRead}
            onClearAll={clearAllNotifications}
          />
        )}

        {/* User Menu */}
        {config.topbar.userMenuEnabled && (
          <ModernUserDropdown user={user} />
        )}
      </div>
    </header>
  )
}

// Modern Notifications Dropdown
interface ModernNotificationsDropdownProps {
  notifications: any[]
  unreadCount: number
  onMarkAsRead: (id: string) => void
  onClearAll: () => void
}

function ModernNotificationsDropdown({ 
  notifications, 
  unreadCount, 
  onMarkAsRead, 
  onClearAll 
}: ModernNotificationsDropdownProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-pink-500/20 rounded-lg blur-sm opacity-0 hover:opacity-100 transition-opacity" />
          <div className="relative">
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs font-bold bg-gradient-to-r from-red-500 to-pink-500 shadow-lg shadow-red-500/25"
              >
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            )}
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 bg-slate-800/95 backdrop-blur-xl border-slate-700/50" align="end">
        <div className="flex items-center justify-between p-4 border-b border-slate-700/50">
          <h3 className="font-semibold text-white">Notificações</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearAll}
              className="text-xs text-slate-400 hover:text-white"
            >
              Marcar todas como lidas
            </Button>
          )}
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-6 text-center text-slate-400">
              <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Nenhuma notificação</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-700/50">
              {notifications.slice(0, 5).map((notification) => (
                <div
                  key={notification.id}
                  className={cn(
                    'p-4 hover:bg-slate-700/50 transition-colors cursor-pointer',
                    !notification.read && 'bg-gradient-to-r from-blue-500/10 to-cyan-500/10'
                  )}
                  onClick={() => onMarkAsRead(notification.id)}
                >
                  <div className="flex items-start space-x-3">
                    <div className={cn(
                      'h-2 w-2 rounded-full mt-2 flex-shrink-0',
                      notification.read ? 'bg-slate-600' : 'bg-blue-500 animate-pulse'
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">
                        {notification.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-slate-500 mt-2">
                        {new Date(notification.timestamp).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {notifications.length > 5 && (
          <div className="p-4 border-t border-slate-700/50">
            <Button variant="ghost" size="sm" className="w-full text-slate-400 hover:text-white">
              Ver todas as notificações
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

// Modern User Dropdown
interface ModernUserDropdownProps {
  user: any
}

function ModernUserDropdown({ user }: ModernUserDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          className="relative h-10 w-10 rounded-full p-0 hover:bg-white/10 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-sm opacity-0 hover:opacity-100 transition-opacity" />
          <div className="relative">
            {user.avatar ? (
              <img 
                src={user.avatar} 
                alt={user.name}
                className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-700/50"
              />
            ) : (
              <div className="h-10 w-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center ring-2 ring-slate-700/50">
                <span className="text-sm font-bold text-white">
                  {user.name.charAt(0)}
                </span>
              </div>
            )}
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-slate-800/95 backdrop-blur-xl border-slate-700/50" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none text-white">{user.name}</p>
            <p className="text-xs leading-none text-slate-400">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-700/50" />
        <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700/50">
          <User className="mr-2 h-4 w-4" />
          <span>Perfil</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700/50">
          <Settings className="mr-2 h-4 w-4" />
          <span>Configurações</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-slate-700/50" />
        <DropdownMenuItem className="text-slate-300 hover:text-white hover:bg-slate-700/50">
          <LogOut className="mr-2 h-4 w-4" />
          <span>Sair</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
} 