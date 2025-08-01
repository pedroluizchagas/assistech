import { createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { DashboardPage } from '@/features/dashboard/DashboardPage'
import { ClientesListPage } from '@/features/clientes/pages/ClientesListPage'
import { EstoqueListPage } from '@/features/estoque/pages/EstoqueListPage'
import { FinanceiroPage } from '@/features/financeiro/pages/FinanceiroPage'
import { SalesPage } from '@/features/sales/pages/SalesPage'
import { WarrantyPage } from '@/features/warranty/pages/WarrantyPage'
import { SubscriptionPage } from '@/features/settings/pages/SubscriptionPage'
import { BrandingPage } from '@/features/settings/pages/BrandingPage'
import { LoginPage } from '@/pages/LoginPage'

// Rota raiz
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen">
      <Outlet />
    </div>
  ),
})

// Rota de login
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

// Rota do dashboard (protegida)
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <ProtectedRoute>
      <RootLayout>
        <DashboardPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

// Rotas protegidas
const clientsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/clients',
  component: () => (
    <ProtectedRoute>
      <RootLayout>
        <ClientesListPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const inventoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/inventory',
  component: () => (
    <ProtectedRoute>
      <RootLayout>
        <EstoqueListPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const financeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/finance',
  component: () => (
    <ProtectedRoute requiredRole="MANAGER">
      <RootLayout>
        <FinanceiroPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const salesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sales',
  component: () => (
    <ProtectedRoute>
      <RootLayout>
        <SalesPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const warrantyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/warranty',
  component: () => (
    <ProtectedRoute>
      <RootLayout>
        <WarrantyPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const subscriptionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings/subscription',
  component: () => (
    <ProtectedRoute requiredRole="OWNER">
      <RootLayout>
        <SubscriptionPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const brandingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings/branding',
  component: () => (
    <ProtectedRoute requiredRole="OWNER">
      <RootLayout>
        <BrandingPage />
      </RootLayout>
    </ProtectedRoute>
  ),
})

const routeTree = rootRoute.addChildren([
  loginRoute,
  dashboardRoute,
  clientsRoute,
  inventoryRoute,
  financeRoute,
  salesRoute,
  warrantyRoute,
  subscriptionRoute,
  brandingRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
} 