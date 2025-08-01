import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Receipt, 
  ShoppingCart, 
  DollarSign,
  Calendar,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  MoreHorizontal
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
  DialogTrigger,
} from '@/components/ui/dialog'
import { useSales, useCreateSale, useClients, useInventory } from '@/hooks/useApi'
import { Sale, CreateSaleRequest, Client, InventoryItem } from '@/types/api'
import { cn } from '@/lib/utils'

// Componente do Formulário de Venda
interface SaleFormProps {
  onSubmit: (data: CreateSaleRequest) => void
  onCancel: () => void
  isLoading?: boolean
}

function SaleForm({ onSubmit, onCancel, isLoading }: SaleFormProps) {
  const { data: clientsData } = useClients()
  const { data: inventoryData } = useInventory()
  
  const clients = clientsData?.data || []
  const inventory = inventoryData?.data || []
  
  const [formData, setFormData] = useState({
    clientId: '',
    clientName: '',
    items: [] as Array<{ name: string; quantity: number; price: number }>,
    paymentMethod: 'PIX'
  })

  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null)
  const [itemQuantity, setItemQuantity] = useState(1)

  const handleAddItem = () => {
    if (!selectedItem) return
    
    const newItem = {
      name: selectedItem.name,
      quantity: itemQuantity,
      price: selectedItem.price
    }
    
    setFormData({
      ...formData,
      items: [...formData.items, newItem]
    })
    
    setSelectedItem(null)
    setItemQuantity(1)
  }

  const handleRemoveItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.items.length === 0) return
    
    onSubmit(formData)
  }

  const total = formData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Seleção do Cliente */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Cliente *</label>
        <select
          value={formData.clientId}
          onChange={(e) => {
            const client = clients.find(c => c.id === e.target.value)
            setFormData({
              ...formData,
              clientId: e.target.value,
              clientName: client?.name || ''
            })
          }}
          className="w-full p-2 border rounded-md"
          required
        >
          <option value="">Selecione um cliente</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
      </div>

      {/* Adicionar Itens */}
      <div className="space-y-4">
        <label className="text-sm font-medium">Itens *</label>
        
        <div className="flex space-x-2">
          <select
            value={selectedItem?.id || ''}
            onChange={(e) => {
              const item = inventory.find(i => i.id === e.target.value)
              setSelectedItem(item || null)
            }}
            className="flex-1 p-2 border rounded-md"
          >
            <option value="">Selecione um item</option>
            {inventory.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} - R$ {item.price.toFixed(2)} (Estoque: {item.quantity})
              </option>
            ))}
          </select>
          
          <Input
            type="number"
            min="1"
            value={itemQuantity}
            onChange={(e) => setItemQuantity(parseInt(e.target.value) || 1)}
            className="w-20"
            placeholder="Qtd"
          />
          
          <Button 
            type="button" 
            onClick={handleAddItem}
            disabled={!selectedItem}
            size="sm"
          >
            Adicionar
          </Button>
        </div>

        {/* Lista de Itens */}
        {formData.items.length > 0 && (
          <div className="space-y-2">
            {formData.items.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-2 border rounded-md">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.quantity}x R$ {item.price.toFixed(2)}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveItem(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            
            <div className="border-t pt-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total:</span>
                <span className="text-lg font-bold">R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Método de Pagamento */}
      <div className="space-y-2">
        <label className="text-sm font-medium">Método de Pagamento *</label>
        <select
          value={formData.paymentMethod}
          onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          className="w-full p-2 border rounded-md"
          required
        >
          <option value="PIX">PIX</option>
          <option value="Cartão de Crédito">Cartão de Crédito</option>
          <option value="Cartão de Débito">Cartão de Débito</option>
          <option value="Dinheiro">Dinheiro</option>
          <option value="Transferência">Transferência</option>
        </select>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading || formData.items.length === 0}>
          {isLoading ? 'Registrando...' : 'Registrar Venda'}
        </Button>
      </DialogFooter>
    </form>
  )
}

// Componente de Detalhes da Venda
interface SaleDetailsProps {
  sale: Sale
  onClose: () => void
}

function SaleDetails({ sale, onClose }: SaleDetailsProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="font-medium">Cliente</h3>
        <p className="text-sm text-muted-foreground">{sale.clientName}</p>
      </div>
      
      <div className="space-y-2">
        <h3 className="font-medium">Itens</h3>
        <div className="space-y-2">
          {sale.items.map((item, index) => (
            <div key={index} className="flex justify-between items-center p-2 border rounded-md">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.quantity}x R$ {item.price.toFixed(2)}
                </p>
              </div>
              <span className="font-medium">
                R$ {(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <div className="border-t pt-4">
        <div className="flex justify-between items-center">
          <span className="font-medium">Total:</span>
          <span className="text-lg font-bold">R$ {sale.total.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="font-medium">Status:</span>
          <Badge 
            variant={sale.status === 'completed' ? 'default' : 'secondary'}
            className="ml-2"
          >
            {sale.status === 'completed' ? 'Concluída' : 'Pendente'}
          </Badge>
        </div>
        <div>
          <span className="font-medium">Pagamento:</span>
          <span className="ml-2">{sale.paymentMethod}</span>
        </div>
      </div>
      
      <div className="text-sm text-muted-foreground">
        <span className="font-medium">Data:</span>
        <span className="ml-2">
          {new Date(sale.createdAt).toLocaleString('pt-BR')}
        </span>
      </div>
      
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Fechar
        </Button>
        <Button>
          <Receipt className="w-4 h-4 mr-2" />
          Gerar Recibo
        </Button>
      </DialogFooter>
    </div>
  )
}

export function SalesPage() {
  const { data: salesData, isLoading } = useSales()
  const createSaleMutation = useCreateSale()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false)

  const sales = salesData?.data || []
  
  // Filtrar vendas por busca
  const filteredSales = sales.filter(sale =>
    sale.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sale.paymentMethod.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleCreateSale = (data: CreateSaleRequest) => {
    createSaleMutation.mutate(data, {
      onSuccess: () => {
        setIsCreateDialogOpen(false)
      }
    })
  }

  const openSaleDetails = (sale: Sale) => {
    setSelectedSale(sale)
    setIsDetailsDialogOpen(true)
  }

  // Estatísticas
  const totalSales = sales.length
  const completedSales = sales.filter(sale => sale.status === 'completed').length
  const pendingSales = sales.filter(sale => sale.status === 'pending').length
  const totalRevenue = sales
    .filter(sale => sale.status === 'completed')
    .reduce((sum, sale) => sum + sale.total, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vendas</h1>
          <p className="text-muted-foreground">
            Registre e gerencie as vendas da sua assistência técnica
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nova Venda
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Nova Venda</DialogTitle>
              <DialogDescription>
                Registre uma nova venda no sistema.
              </DialogDescription>
            </DialogHeader>
            <SaleForm
              onSubmit={handleCreateSale}
              onCancel={() => setIsCreateDialogOpen(false)}
              isLoading={createSaleMutation.isPending}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Estatísticas */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Vendas</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalSales}</div>
            <p className="text-xs text-muted-foreground">
              {completedSales} concluídas, {pendingSales} pendentes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              R$ {totalRevenue.toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">
              Apenas vendas concluídas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas Concluídas</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedSales}</div>
            <p className="text-xs text-muted-foreground">
              {totalSales > 0 ? Math.round((completedSales / totalSales) * 100) : 0}% do total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vendas Pendentes</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{pendingSales}</div>
            <p className="text-xs text-muted-foreground">
              Aguardando pagamento
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>
            Encontre vendas específicas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Buscar por cliente ou método de pagamento..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Exportar
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Vendas */}
      <Card>
        <CardHeader>
          <CardTitle>Vendas ({filteredSales.length})</CardTitle>
          <CardDescription>
            Lista completa de vendas registradas
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="text-muted-foreground mt-2">Carregando vendas...</p>
            </div>
          ) : filteredSales.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <ShoppingCart className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Nenhuma venda encontrada</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredSales.map((sale) => (
                <div
                  key={sale.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                        <ShoppingCart className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-medium">{sale.clientName}</h3>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{sale.items.length} item(s)</span>
                          <span>• {sale.paymentMethod}</span>
                          <span>• {new Date(sale.createdAt).toLocaleDateString('pt-BR')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-sm font-medium">R$ {sale.total.toFixed(2)}</p>
                      <Badge 
                        variant={sale.status === 'completed' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {sale.status === 'completed' ? 'Concluída' : 'Pendente'}
                      </Badge>
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openSaleDetails(sale)}>
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Detalhes
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Receipt className="h-4 w-4 mr-2" />
                          Gerar Recibo
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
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
            <DialogTitle>Detalhes da Venda</DialogTitle>
            <DialogDescription>
              Informações completas da venda selecionada.
            </DialogDescription>
          </DialogHeader>
          {selectedSale && (
            <SaleDetails
              sale={selectedSale}
              onClose={() => {
                setIsDetailsDialogOpen(false)
                setSelectedSale(null)
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
} 