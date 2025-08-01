// Layout Example - Demonstrating SOLID Principles
// Assistência Técnica SaaS

import React from 'react'
import { Plus, Download, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  RootLayout, 
  PageContainer, 
  PageHeader, 
  Breadcrumb,
  useLayout 
} from './index'

// Example page using the refined layout
export function LayoutExample() {
  const { user } = useLayout()

  const breadcrumbItems = [
    { label: 'Dashboard', href: '/' },
    { label: 'Ordens de Serviço', href: '/os' },
    { label: 'Lista' }
  ]

  const pageActions = (
    <>
      <Button variant="outline" size="sm">
        <Filter className="h-4 w-4 mr-2" />
        Filtrar
      </Button>
      <Button variant="outline" size="sm">
        <Download className="h-4 w-4 mr-2" />
        Exportar
      </Button>
      <Button size="sm">
        <Plus className="h-4 w-4 mr-2" />
        Nova OS
      </Button>
    </>
  )

  return (
    <RootLayout>
      <PageContainer>
        {/* Page Header with Breadcrumb */}
        <PageHeader
          title="Ordens de Serviço"
          subtitle="Gerencie todas as ordens de serviço da sua assistência técnica"
          breadcrumb={breadcrumbItems}
          actions={pageActions}
        />

        {/* Content Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Stats Cards */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total de OS
              </CardTitle>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="m22 21-2-2" />
                <path d="m16 16 2 2" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">
                +20.1% em relação ao mês passado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                OS Pendentes
              </CardTitle>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <rect width="20" height="14" x="2" y="3" rx="2" ry="2" />
                <line x1="8" x2=".01" y1="21" y2="21" />
                <line x1="16" x2="16" y1="21" y2="21" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45</div>
              <p className="text-xs text-muted-foreground">
                -5.2% em relação ao mês passado
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Receita Mensal
              </CardTitle>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                className="h-4 w-4 text-muted-foreground"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 45,231</div>
              <p className="text-xs text-muted-foreground">
                +12.3% em relação ao mês passado
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
            <CardDescription>
              Últimas ordens de serviço criadas ou atualizadas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center space-x-4">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-medium text-primary">
                      OS{item.toString().padStart(3, '0')}
                    </span>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      OS #{item.toString().padStart(3, '0')} - Cliente {item}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Atualizada há {item} hora{item > 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    R$ {(item * 150).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </PageContainer>
    </RootLayout>
  )
}

// Example of a simple page without layout context
export function SimplePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Página Simples</h1>
      <p>Esta é uma página que não usa o contexto do layout.</p>
    </div>
  )
} 