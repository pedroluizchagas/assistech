// Layout System Exports
// Assistência Técnica SaaS

// Main Layout Components
export { RootLayout, withLayout, LayoutSection, PageContainer } from './RootLayout'
export { Sidebar, SidebarToggle } from './Sidebar'
export { Topbar } from './Topbar'
export { Navigation, NavigationHeader, NavigationFooter } from './Navigation'
export { Breadcrumb, PageHeader } from './Breadcrumb'

// Modern Layout Components
export { ModernLayout, ModernPageContainer, ModernPageHeader, ModernCard, ModernStatsCard, ModernButton } from './ModernLayout'
export { ModernSidebar } from './ModernSidebar'
export { ModernTopbar } from './ModernTopbar'
export { ModernDashboard } from './ModernDashboard'

// Context and Hooks
export { LayoutProvider, useLayout, useResponsive } from './LayoutContext'

// Types
export type {
  NavigationItem,
  UserProfile,
  NotificationItem,
  SearchResult,
  LayoutConfig,
  LayoutContextValue,
  LayoutProviderProps,
  Breakpoint,
} from './types'

// Constants
export { BREAKPOINTS, LAYOUT_ANIMATIONS, LAYOUT_VARS } from './types' 