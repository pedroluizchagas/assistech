import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { OSStatusBadge } from './OSStatusBadge'
import { useOSList } from '../api'
import type { OrdemServico, OSStatus, OSListQuery } from '../types'
import { 
  Search, 
  Filter, 
  Calendar,
  User,
  Package,
  DollarSign,
  Plus,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'

interface OSListTableProps {
  onViewOS: (id: string) => void
  onEditOS: (id: string) => void
  onDeleteOS: (id: string) => void
  onCreateOS: () => void
}

export function OSListTable({ 
  onViewOS, 
  onEditOS, 
  onDeleteOS, 
  onCreateOS 
}: OSListTableProps) {
  const [filters, setFilters] = useState<OSListQuery>({
    page: 1,
    status: [],
    technician: '',
    from: '',
    to: ''
  })

  const { data, isLoading, error } = useOSList(filters)

  const handleStatusFilter = (status: OSStatus) => {
    setFilters(prev => ({
      ...prev,
      status: prev.status?.includes(status)
        ? prev.status.filter(s => s !== status)
        : [...(prev.status || []), status]
    }))
  }

  const handleTechnicianFilter = (technician: string) => {
    setFilters(prev => ({ ...prev, technician }))
  }

  const handleDateFilter = (from: string, to: string) => {
    setFilters(prev => ({ ...prev, from, to }))
  }

  const formatCurrency = (value?: number) => {
    if (!value) return '-'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-red-600">
            Erro ao carregar ordens de serviço
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Ordens de Serviço</CardTitle>
          <Button onClick={onCreateOS} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nova OS
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filtros */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-wrap gap-4">
            {/* Filtro de Status */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">Status:</span>
              {(['PENDENTE', 'EM_ANDAMENTO', 'CONCLUÍDA', 'CANCELADA'] as OSStatus[]).map(status => (
                <Button
                  key={status}
                  variant={filters.status?.includes(status) ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleStatusFilter(status)}
                >
                  <OSStatusBadge status={status} />
                </Button>
              ))}
            </div>

            {/* Filtro de Técnico */}
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Filtrar por técnico..."
                className="px-3 py-1 text-sm border rounded-md"
                value={filters.technician}
                onChange={(e) => handleTechnicianFilter(e.target.value)}
              />
            </div>

            {/* Filtro de Data */}
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                className="px-3 py-1 text-sm border rounded-md"
                value={filters.from}
                onChange={(e) => handleDateFilter(e.target.value, filters.to || '')}
              />
              <span className="text-sm">até</span>
              <input
                type="date"
                className="px-3 py-1 text-sm border rounded-md"
                value={filters.to}
                onChange={(e) => handleDateFilter(filters.from || '', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Tabela */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium">Código</th>
                <th className="text-left py-3 px-4 font-medium">Cliente</th>
                <th className="text-left py-3 px-4 font-medium">Status</th>
                <th className="text-left py-3 px-4 font-medium">Técnico</th>
                <th className="text-left py-3 px-4 font-medium">Dispositivo</th>
                <th className="text-left py-3 px-4 font-medium">Abertura</th>
                <th className="text-left py-3 px-4 font-medium">Preço</th>
                <th className="text-left py-3 px-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-muted-foreground">
                    Carregando...
                  </td>
                </tr>
              ) : data?.data.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-muted-foreground">
                    Nenhuma ordem de serviço encontrada
                  </td>
                </tr>
              ) : (
                data?.data.map((os: OrdemServico) => (
                  <tr key={os.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4 font-medium">{os.code}</td>
                    <td className="py-3 px-4">{os.customerName}</td>
                    <td className="py-3 px-4">
                      <OSStatusBadge status={os.status} />
                    </td>
                    <td className="py-3 px-4">
                      {os.technician?.name || '-'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4 text-muted-foreground" />
                        <span>{os.device.model}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{formatDate(os.openedAt)}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        {formatCurrency(os.priceEstimate)}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onViewOS(os.id)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEditOS(os.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDeleteOS(os.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Paginação */}
        {data && data.total > 0 && (
          <div className="flex items-center justify-between mt-6">
            <div className="text-sm text-muted-foreground">
              Mostrando {((data.page - 1) * data.limit) + 1} a {Math.min(data.page * data.limit, data.total)} de {data.total} resultados
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={data.page <= 1}
                onClick={() => setFilters(prev => ({ ...prev, page: prev.page! - 1 }))}
              >
                Anterior
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={data.page * data.limit >= data.total}
                onClick={() => setFilters(prev => ({ ...prev, page: prev.page! + 1 }))}
              >
                Próxima
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
} 