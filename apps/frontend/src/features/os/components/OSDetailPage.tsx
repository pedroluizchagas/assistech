import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { OSStatusBadge } from './OSStatusBadge'
import { useOS, useUpdateOS, useDeleteOS } from '../api'
import { useToast } from '@/hooks/use-toast'
import type { OrdemServico, OSStatus } from '../types'
import { 
  ArrowLeft,
  Edit,
  Trash2,
  User,
  Package,
  DollarSign,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  Phone,
  Mail,
  FileText,
  Settings
} from 'lucide-react'

interface OSDetailPageProps {
  osId: string
  onBack: () => void
  onEdit: () => void
}

export function OSDetailPage({ osId, onBack, onEdit }: OSDetailPageProps) {
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false)
  const { data, isLoading, error } = useOS(osId)
  const updateOS = useUpdateOS()
  const deleteOS = useDeleteOS()
  const { toast } = useToast()

  const handleStatusChange = async (newStatus: OSStatus) => {
    setIsUpdatingStatus(true)
    try {
      await updateOS.mutateAsync({
        id: osId,
        data: { 
          status: newStatus,
          ...(newStatus === 'CONCLUÍDA' && { closedAt: new Date().toISOString() })
        }
      })
      toast({
        title: 'Status atualizado!',
        description: 'O status da OS foi atualizado com sucesso.',
        variant: 'default'
      })
    } catch (error) {
      toast({
        title: 'Erro ao atualizar status',
        description: 'Ocorreu um erro ao atualizar o status da OS.',
        variant: 'destructive'
      })
    } finally {
      setIsUpdatingStatus(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Tem certeza que deseja excluir esta ordem de serviço?')) {
      return
    }

    try {
      await deleteOS.mutateAsync(osId)
      toast({
        title: 'OS excluída!',
        description: 'A ordem de serviço foi excluída com sucesso.',
        variant: 'default'
      })
      onBack()
    } catch (error) {
      toast({
        title: 'Erro ao excluir OS',
        description: 'Ocorreu um erro ao excluir a ordem de serviço.',
        variant: 'destructive'
      })
    }
  }

  const formatCurrency = (value?: number) => {
    if (!value) return '-'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusIcon = (status: OSStatus) => {
    switch (status) {
      case 'PENDENTE':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />
      case 'EM_ANDAMENTO':
        return <Clock className="w-4 h-4 text-blue-500" />
      case 'CONCLUÍDA':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'CANCELADA':
        return <AlertCircle className="w-4 h-4 text-red-500" />
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-muted-foreground">Carregando...</div>
      </div>
    )
  }

  if (error || !data?.data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-600">Erro ao carregar OS</div>
      </div>
    )
  }

  const os: OrdemServico = data.data

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="outline" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{os.code}</h1>
            <p className="text-muted-foreground">Ordem de Serviço</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <OSStatusBadge status={os.status} />
          <Button variant="outline" onClick={onEdit}>
            <Edit className="w-4 h-4 mr-2" />
            Editar
          </Button>
          <Button variant="outline" onClick={handleDelete}>
            <Trash2 className="w-4 h-4 mr-2" />
            Excluir
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Informações Principais */}
        <div className="md:col-span-2 space-y-6">
          {/* Status e Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Status e Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Status Atual */}
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(os.status)}
                    <span className="font-medium">Status Atual</span>
                  </div>
                  <select
                    value={os.status}
                    onChange={(e) => handleStatusChange(e.target.value as OSStatus)}
                    disabled={isUpdatingStatus}
                    className="px-3 py-1 border rounded-md"
                  >
                    <option value="PENDENTE">Pendente</option>
                    <option value="EM_ANDAMENTO">Em Andamento</option>
                    <option value="CONCLUÍDA">Concluída</option>
                    <option value="CANCELADA">Cancelada</option>
                  </select>
                </div>

                {/* Timeline */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full" />
                    <div>
                      <p className="font-medium">OS Aberta</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDate(os.openedAt)}
                      </p>
                    </div>
                  </div>
                  
                  {os.technician && (
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <div>
                        <p className="font-medium">Atribuída ao Técnico</p>
                        <p className="text-sm text-muted-foreground">
                          {os.technician.name}
                        </p>
                      </div>
                    </div>
                  )}
                  
                  {os.closedAt && (
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <div>
                        <p className="font-medium">OS Concluída</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(os.closedAt)}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Problema */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Descrição do Problema
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{os.problemDescription}</p>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Cliente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">{os.customerName}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>cliente@email.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>(11) 99999-9999</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dispositivo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Dispositivo
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium">{os.device.model}</p>
                <p className="text-sm text-muted-foreground">
                  S/N: {os.device.serialNumber}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Custos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Custos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>Orçamento:</span>
                <span className="font-medium">
                  {formatCurrency(os.priceEstimate)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Total:</span>
                <span className="font-medium">
                  {formatCurrency(os.total)}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Datas */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Datas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Criada em</p>
                <p className="font-medium">{formatDate(os.createdAt)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Última atualização</p>
                <p className="font-medium">{formatDate(os.updatedAt)}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
} 