// Layout System Types - Following SOLID Principles
// Assistência Técnica SaaS

export interface NavigationItem {
  id: string
  name: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: {
    count: number
    variant?: 'default' | 'destructive' | 'success' | 'warning'
  }
  children?: NavigationItem[]
  disabled?: boolean
  requiresPermission?: string
}

export interface UserProfile {
  id: string
  name: string
  email: string
  avatar?: string
  role: string
  permissions: string[]
  lastLogin?: string
}

export interface NotificationItem {
  id: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  timestamp: string
  read: boolean
  action?: {
    label: string
    href: string
  }
}

export interface SearchResult {
  id: string
  type: 'os' | 'cliente' | 'produto' | 'relatorio'
  title: string
  subtitle: string
  href: string
  icon: React.ComponentType<{ className?: string }>
}

export interface LayoutConfig {
  sidebar: {
    collapsed: boolean
    width: number
    collapsible: boolean
  }
  topbar: {
    height: number
    searchEnabled: boolean
    notificationsEnabled: boolean
    userMenuEnabled: boolean
  }
  main: {
    padding: number
    maxWidth?: number
  }
}

export interface LayoutContextValue {
  config: LayoutConfig
  user: UserProfile
  notifications: NotificationItem[]
  unreadCount: number
  searchQuery: string
  setSearchQuery: (query: string) => void
  toggleSidebar: () => void
  markNotificationAsRead: (id: string) => void
  clearAllNotifications: () => void
}

export interface LayoutProviderProps {
  children: React.ReactNode
  config?: Partial<LayoutConfig>
  user?: UserProfile
  notifications?: NotificationItem[]
}

// Responsive breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export type Breakpoint = keyof typeof BREAKPOINTS

// Animation variants
export const LAYOUT_ANIMATIONS = {
  sidebar: {
    open: { width: 'var(--sidebar-width)', opacity: 1 },
    closed: { width: 'var(--sidebar-collapsed-width)', opacity: 1 },
  },
  content: {
    open: { marginLeft: 'var(--sidebar-width)' },
    closed: { marginLeft: 'var(--sidebar-collapsed-width)' },
  },
} as const

// CSS Custom Properties for layout
export const LAYOUT_VARS = {
  '--sidebar-width': '16rem',
  '--sidebar-collapsed-width': '4rem',
  '--topbar-height': '4rem',
  '--main-padding': '1.5rem',
  '--border-radius': '0.5rem',
  '--transition-duration': '0.2s',
} as const 