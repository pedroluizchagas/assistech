import React, { useState } from 'react'
import { 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Package,
  Filter,
  Download,
  Eye,
  Check,
  X,
  MoreHorizontal,
  Shield,
  AlertCircle,
  Info
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useWarrantyAlerts, useResolveWarrantyAlert } from '@/hooks/useApi'
import { WarrantyAlert } from '@/types/api'
import { cn } from '@/lib/utils'

// Componente de Detalhes do Alerta
interface AlertDetailsProps {
  alert: WarrantyAlert
  onResolve: () => void
  onClose: () => void
  isLoading?: boolean
}

function AlertDetails({ alert, onResolve, onClose, isLoading }: AlertDetailsProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'medium':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />
      case 'low':
        return <Info className="h-5 w-5 text-blue-500" />
      default:
        return <Info className="h-5 w-5 text-gray-500" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      case 'low':
        return 'text-blue-600 bg-blue-50 border-blue-200'
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'expiring':
        return 'Garantia Expirando'
      case 'expired':
        return 'Garantia Expirada'
      case 'low_stock':
        return 'Estoque Baixo'
      default:
        return 'Alerta'
    }
  }

  return (
    <div className="space-y-4">
      <div className={cn(
        "p-4 border rounded-lg",
        getSeverityColor(alert.severity)
      )}>
        <div className="flex items-start space-x-3">
          {getSeverityIcon(alert.severity)}
          <div className="flex-1">
            <h3 className="font-medium">{alert.title}</h3>
            <p className="text-sm mt-1">{alert.description}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="font-medium">Tipo:</span>
          <Badge variant="outline" className="ml-2">
            {getTypeLabel(alert.type)}
          </Badge>
        </div>
        <div>
          <span className="font-medium">Severidade:</span>
          <Badge 
            variant={alert.severity === 'high' ? 'destructive' : 'secondary'}
            className="ml-2"
          >
            {alert.severity === 'high' ? 'Alta' : alert.severity === 'medium' ? 'Média' : 'Baixa'}
          </Badge>
        </div>
      </div>

      <div className="text-sm text-muted-foreground">
        <span className="font-medium">Criado em:</span>
        <span className="ml-2">
          {new Date(alert.createdAt).toLocaleString('pt-BR')}
        </span>
      </div>

      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Fechar
        </Button>
        {!alert.resolved && (
          <Button 
            onClick={onResolve}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700"
          >
            <Check className="w-4 h-4 mr-2" />
            {isLoading ? 'Resolvendo...' : 'Marcar como Resolvido'}
          </Button>
        )}
      </DialogFooter>
    </div>
  )
}

export function WarrantyPage() {
  const { data: alertsData, isLoading } = useWarrantyAlerts()
  const resolveAlertMutation = useResolveWarrantyAlert()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedAlert, setSelectedAlert] = useState<WarrantyAlert | null>(null)
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false)
  const [filterSeverity, setFilterSeverity] = useState<string>('all')
  const [filterType, setFilterType] = useState<string>('all')

  const alerts = alertsData?.data || []
  
  // Filtrar alertas
  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
    const matchesType = filterType === 'all' || alert.type === filterType
    
    return matchesSearch && matchesSeverity && matchesType
  })

  const handleResolveAlert = (alertId: string) => {
    resolveAlertMutation.mutate(alertId, {
      onSuccess: () => {
        setIsDetailsDialogOpen(false)
        setSelectedAlert(null)
      }
    })
  }

  const openAlertDetails = (alert: WarrantyAlert) => {
    setSelectedAlert(alert)
    setIsDetailsDialogOpen(true)
  }

  // Estatísticas
  const totalAlerts = alerts.length
  const activeAlerts = alerts.filter(alert => !alert.resolved).length
  const resolvedAlerts = alerts.filter(alert => alert.resolved).length
  const highSeverityAlerts = alerts.filter(alert => !alert.resolved && alert.severity === 'high').length

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'medium':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />
      case 'low':
        return <Info className="h-4 w-4 text-blue-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'expiring':
        return 'Garantia Expirando'
      case 'expired':
        return 'Garantia Expirada'
      case 'low_stock':
        return 'Estoque Baixo'
      default:
        return 'Alerta'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Garantia</h1>
          <p className="text-muted-foreground">
            Gerencie alertas de garantia e estoque
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Alertas</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAlerts}</div>
            <p className="text-xs text-muted-foreground">
              {activeAlerts} ativos, {resolvedAlerts} resolvidos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alertas Ativos</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{activeAlerts}</div>
            <p className="text-xs text-muted-foreground">
              Requerem atenção
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alta Severidade</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{highSeverityAlerts}</div>
            <p className="text-xs text-muted-foreground">
              Críticos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolvidos</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{resolvedAlerts}</div>
            <p className="text-xs text-muted-foreground">
              {totalAlerts > 0 ? Math.round((resolvedAlerts / totalAlerts) * 100) : 0}% do total
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Filtre os alertas por tipo e severidade
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <AlertTriangle className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar alertas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="all">Todas Severidades</option>
              <option value="high">Alta Severidade</option>
              <option value="medium">Média Severidade</option>
              <option value="low">Baixa Severidade</option>
            </select>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="all">Todos os Tipos</option>
              <option value="expiring">Garantia Expirando</option>
              <option value="expired">Garantia Expirada</option>
              <option value="low_stock">Estoque Baixo</option>
            </select>
            
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Alertas */}
      <Card>
        <CardHeader>
          <CardTitle>Alertas ({filteredAlerts.length})</CardTitle>
          <CardDescription>
            Lista de alertas de garantia e estoque
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground mt-2">Carregando alertas...</p>
            </div>
          ) : filteredAlerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Shield className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Nenhum alerta encontrado</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={cn(
                    "flex items-center justify-between p-4 border rounded-lg transition-colors",
                    alert.resolved 
                      ? "bg-green-50 border-green-200" 
                      : "hover:bg-accent/50",
                    alert.severity === 'high' && !alert.resolved && "border-red-200 bg-red-50"
                  )}
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      {getSeverityIcon(alert.severity)}
                      <div>
                        <h3 className="font-medium">{alert.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {alert.description}
                        </p>
                        <div className="flex items-center space-x-4 mt-2">
                          <Badge variant="outline" className="text-xs">
                            {getTypeLabel(alert.type)}
                          </Badge>
                          <Badge 
                            variant={alert.severity === 'high' ? 'destructive' : 'secondary'}
                            className="text-xs"
                          >
                            {alert.severity === 'high' ? 'Alta' : alert.severity === 'medium' ? 'Média' : 'Baixa'}
                          </Badge>
                          {alert.resolved && (
                            <Badge variant="default" className="text-xs bg-green-600">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Resolvido
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="text-right text-sm text-muted-foreground">
                      {new Date(alert.createdAt).toLocaleDateString('pt-BR')}
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openAlertDetails(alert)}>
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Detalhes
                        </DropdownMenuItem>
                        {!alert.resolved && (
                          <DropdownMenuItem 
                            onClick={() => handleResolveAlert(alert.id)}
                            className="text-green-600"
                          >
                            <Check className="h-4 w-4 mr-2" />
                            Marcar como Resolvido
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de Detalhes */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Detalhes do Alerta</DialogTitle>
            <DialogDescription>
              Informações completas do alerta selecionado.
            </DialogDescription>
          </DialogHeader>
          {selectedAlert && (
            <AlertDetails
              alert={selectedAlert}
              onResolve={() => handleResolveAlert(selectedAlert.id)}
              onClose={() => {
                setIsDetailsDialogOpen(false)
                setSelectedAlert(null)
              }}
              isLoading={resolveAlertMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 