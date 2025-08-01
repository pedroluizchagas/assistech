import React from 'react'
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Calendar, Download, Filter, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function FinanceiroPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financeiro</h1>
          <p className="text-muted-foreground">
            Controle financeiro da sua assistência técnica
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Nova Fatura
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">R$ 45.678</div>
            <p className="text-xs text-muted-foreground">
              +12% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Despesas</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">R$ 12.345</div>
            <p className="text-xs text-muted-foreground">
              -5% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lucro</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">R$ 33.333</div>
            <p className="text-xs text-muted-foreground">
              Margem de 73%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">A Receber</CardTitle>
            <CreditCard className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">R$ 8.456</div>
            <p className="text-xs text-muted-foreground">
              15 faturas pendentes
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por cliente, OS, valor..."
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filtros
            </Button>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Exportar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Faturas Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  id: '1',
                  client: 'João Silva',
                  os: 'OS #1234',
                  amount: 299.90,
                  status: 'PAGO',
                  date: '2024-01-15'
                },
                {
                  id: '2',
                  client: 'Maria Santos',
                  os: 'OS #1235',
                  amount: 150.00,
                  status: 'PENDENTE',
                  date: '2024-01-14'
                },
                {
                  id: '3',
                  client: 'Pedro Costa',
                  os: 'OS #1236',
                  amount: 89.90,
                  status: 'PAGO',
                  date: '2024-01-13'
                }
              ].map((fatura) => (
                <div key={fatura.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{fatura.client}</h4>
                    <p className="text-sm text-muted-foreground">{fatura.os}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">R$ {fatura.amount.toFixed(2)}</div>
                    <div className={`text-xs ${
                      fatura.status === 'PAGO' 
                        ? 'text-green-600' 
                        : 'text-orange-600'
                    }`}>
                      {fatura.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gastos por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { category: 'Peças', amount: 8.500, percentage: 68 },
                { category: 'Ferramentas', amount: 2.000, percentage: 16 },
                { category: 'Marketing', amount: 1.500, percentage: 12 },
                { category: 'Outros', amount: 345, percentage: 4 }
              ].map((gasto, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{gasto.category}</span>
                    <span>R$ {gasto.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${gasto.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Métodos de Pagamento</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CreditCard className="h-5 w-5 text-blue-600" />
                <span className="font-medium">PIX</span>
              </div>
              <div className="text-2xl font-bold">R$ 28.450</div>
              <div className="text-sm text-muted-foreground">62% das vendas</div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CreditCard className="h-5 w-5 text-green-600" />
                <span className="font-medium">Cartão</span>
              </div>
              <div className="text-2xl font-bold">R$ 12.890</div>
              <div className="text-sm text-muted-foreground">28% das vendas</div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="h-5 w-5 text-gray-600" />
                <span className="font-medium">Dinheiro</span>
              </div>
              <div className="text-2xl font-bold">R$ 4.338</div>
              <div className="text-sm text-muted-foreground">10% das vendas</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 