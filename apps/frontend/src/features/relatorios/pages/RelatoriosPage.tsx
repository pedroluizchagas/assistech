import React from 'react'
import { BarChart3, TrendingUp, Users, Package, DollarSign, Calendar, Download, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function RelatoriosPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground">
            Análises e insights do seu negócio de assistência técnica
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtros
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Crescimento</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+23%</div>
            <p className="text-xs text-muted-foreground">
              Este mês vs mês anterior
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfação</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">4.8/5</div>
            <p className="text-xs text-muted-foreground">
              Avaliação média dos clientes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eficiência</CardTitle>
            <Package className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">87%</div>
            <p className="text-xs text-muted-foreground">
              Taxa de conclusão no prazo
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <DollarSign className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">R$ 245</div>
            <p className="text-xs text-muted-foreground">
              Por ordem de serviço
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Vendas por Mês</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { month: 'Jan', value: 42000, target: 45000 },
                { month: 'Fev', value: 38000, target: 45000 },
                { month: 'Mar', value: 52000, target: 45000 },
                { month: 'Abr', value: 48000, target: 45000 },
                { month: 'Mai', value: 55000, target: 45000 },
                { month: 'Jun', value: 45678, target: 45000 }
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.month}</span>
                    <span>R$ {item.value.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${
                        item.value >= item.target ? 'bg-green-500' : 'bg-orange-500'
                      }`}
                      style={{ width: `${Math.min((item.value / item.target) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Serviços Mais Populares</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { service: 'Troca de Tela', count: 156, percentage: 35 },
                { service: 'Troca de Bateria', count: 98, percentage: 22 },
                { service: 'Manutenção Geral', count: 87, percentage: 20 },
                { service: 'Troca de Conector', count: 45, percentage: 10 },
                { service: 'Outros', count: 58, percentage: 13 }
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{item.service}</span>
                    <span>{item.count} serviços</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Performance por Técnico</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'João Silva', os: 45, rating: 4.9, efficiency: 95 },
                { name: 'Maria Santos', os: 38, rating: 4.8, efficiency: 92 },
                { name: 'Pedro Costa', os: 32, rating: 4.7, efficiency: 88 },
                { name: 'Ana Oliveira', os: 28, rating: 4.6, efficiency: 85 }
              ].map((tech, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{tech.name}</h4>
                    <p className="text-sm text-muted-foreground">{tech.os} OS</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{tech.rating}/5</div>
                    <div className="text-sm text-muted-foreground">{tech.efficiency}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Clientes por Região</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { region: 'Centro', clients: 456, growth: 12 },
                { region: 'Zona Sul', clients: 389, growth: 8 },
                { region: 'Zona Norte', clients: 234, growth: 15 },
                { region: 'Zona Leste', clients: 198, growth: 5 },
                { region: 'Zona Oeste', clients: 167, growth: 3 }
              ].map((region, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{region.region}</h4>
                    <p className="text-sm text-muted-foreground">{region.clients} clientes</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">+{region.growth}%</div>
                    <div className="text-sm text-muted-foreground">crescimento</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Análise de Tempo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">2.3h</div>
                <div className="text-sm text-muted-foreground">Tempo médio por OS</div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Diagnóstico</span>
                  <span>15 min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Reparo</span>
                  <span>1h 45min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Testes</span>
                  <span>20 min</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Entrega</span>
                  <span>10 min</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Exportar Relatórios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <Calendar className="h-8 w-8 mb-2" />
              <span>Relatório Mensal</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <DollarSign className="h-8 w-8 mb-2" />
              <span>Relatório Financeiro</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <Users className="h-8 w-8 mb-2" />
              <span>Relatório de Clientes</span>
            </Button>
            <Button variant="outline" className="flex flex-col items-center p-4 h-auto">
              <Package className="h-8 w-8 mb-2" />
              <span>Relatório de Estoque</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 