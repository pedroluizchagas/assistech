import React, { useState } from 'react'
import { 
  CreditCard, 
  CheckCircle, 
  AlertTriangle, 
  Calendar,
  Download,
  RefreshCw,
  Settings,
  Shield,
  Zap,
  Crown,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

// Dados mockados da assinatura
const subscriptionData = {
  plan: 'Pro',
  status: 'active',
  nextBilling: '2024-02-15T00:00:00Z',
  amount: 99.90,
  currency: 'BRL',
  billingCycle: 'monthly',
  features: [
    'Até 100 clientes',
    'Estoque ilimitado',
    'Relatórios avançados',
    'Suporte prioritário',
    'Backup automático',
    'Integração com WhatsApp'
  ],
  usage: {
    clients: 45,
    maxClients: 100,
    storage: 2.5,
    maxStorage: 10
  }
}

// Planos disponíveis
const availablePlans = [
  {
    id: 'basic',
    name: 'Básico',
    price: 49.90,
    currency: 'BRL',
    billingCycle: 'monthly',
    features: [
      'Até 50 clientes',
      'Estoque básico',
      'Relatórios simples',
      'Suporte por email'
    ],
    popular: false
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 99.90,
    currency: 'BRL',
    billingCycle: 'monthly',
    features: [
      'Até 100 clientes',
      'Estoque ilimitado',
      'Relatórios avançados',
      'Suporte prioritário',
      'Backup automático',
      'Integração com WhatsApp'
    ],
    popular: true
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199.90,
    currency: 'BRL',
    billingCycle: 'monthly',
    features: [
      'Clientes ilimitados',
      'Estoque ilimitado',
      'Relatórios personalizados',
      'Suporte 24/7',
      'Backup em tempo real',
      'Integração completa',
      'API personalizada',
      'Treinamento incluído'
    ],
    popular: false
  }
]

// Componente de Plano
interface PlanCardProps {
  plan: typeof availablePlans[0]
  isCurrentPlan?: boolean
  onUpgrade?: () => void
}

function PlanCard({ plan, isCurrentPlan, onUpgrade }: PlanCardProps) {
  return (
    <Card className={cn(
      "relative",
      plan.popular && "border-primary shadow-lg",
      isCurrentPlan && "border-green-500 bg-green-50"
    )}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground">
            <Star className="w-3 h-3 mr-1" />
            Mais Popular
          </Badge>
        </div>
      )}
      
      {isCurrentPlan && (
        <div className="absolute -top-3 right-4">
          <Badge className="bg-green-600 text-white">
            <CheckCircle className="w-3 h-3 mr-1" />
            Atual
          </Badge>
        </div>
      )}
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {plan.name}
          <div className="text-right">
            <span className="text-2xl font-bold">R$ {plan.price}</span>
            <span className="text-sm text-muted-foreground">/mês</span>
          </div>
        </CardTitle>
        <CardDescription>
          Plano {plan.name} - {plan.billingCycle === 'monthly' ? 'Mensal' : 'Anual'}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-sm">{feature}</span>
            </div>
          ))}
        </div>
        
        <Button 
          className="w-full" 
          variant={isCurrentPlan ? "outline" : "default"}
          disabled={isCurrentPlan}
          onClick={onUpgrade}
        >
          {isCurrentPlan ? 'Plano Atual' : 'Escolher Plano'}
        </Button>
      </CardContent>
    </Card>
  )
}

// Componente de Uso
function UsageCard() {
  const { usage } = subscriptionData
  
  const clientUsagePercent = (usage.clients / usage.maxClients) * 100
  const storageUsagePercent = (usage.storage / usage.maxStorage) * 100
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Uso do Plano</CardTitle>
        <CardDescription>
          Monitoramento do uso dos recursos
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Clientes</span>
            <span className="text-sm text-muted-foreground">
              {usage.clients} / {usage.maxClients}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${clientUsagePercent}%` }}
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Armazenamento</span>
            <span className="text-sm text-muted-foreground">
              {usage.storage}GB / {usage.maxStorage}GB
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all"
              style={{ width: `${storageUsagePercent}%` }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Componente de Faturamento
function BillingCard() {
  const [isUpgradeDialogOpen, setIsUpgradeDialogOpen] = useState(false)
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Informações de Faturamento</CardTitle>
        <CardDescription>
          Detalhes da sua assinatura atual
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm font-medium">Plano Atual</span>
            <p className="text-lg font-semibold">{subscriptionData.plan}</p>
          </div>
          <div>
            <span className="text-sm font-medium">Status</span>
            <div className="flex items-center space-x-2">
              <Badge variant="default" className="bg-green-600">
                <CheckCircle className="w-3 h-3 mr-1" />
                Ativo
              </Badge>
            </div>
          </div>
          <div>
            <span className="text-sm font-medium">Valor Mensal</span>
            <p className="text-lg font-semibold">R$ {subscriptionData.amount}</p>
          </div>
          <div>
            <span className="text-sm font-medium">Próxima Cobrança</span>
            <p className="text-sm">
              {new Date(subscriptionData.nextBilling).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            Baixar Faturas
          </Button>
          <Button variant="outline" className="flex-1">
            <Settings className="w-4 h-4 mr-2" />
            Configurar Pagamento
          </Button>
        </div>
        
        <Dialog open={isUpgradeDialogOpen} onOpenChange={setIsUpgradeDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Crown className="w-4 h-4 mr-2" />
              Fazer Upgrade
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Fazer Upgrade do Plano</DialogTitle>
              <DialogDescription>
                Escolha um plano superior para obter mais recursos.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Você está atualmente no plano <strong>{subscriptionData.plan}</strong>. 
                Escolha um plano superior para obter mais recursos e funcionalidades.
              </p>
              <div className="space-y-2">
                {availablePlans
                  .filter(plan => plan.id !== 'pro')
                  .map(plan => (
                    <div key={plan.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{plan.name}</p>
                        <p className="text-sm text-muted-foreground">
                          R$ {plan.price}/mês
                        </p>
                      </div>
                      <Button size="sm">
                        Escolher
                      </Button>
                    </div>
                  ))}
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsUpgradeDialogOpen(false)}>
                Cancelar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}

export function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [isChangePlanDialogOpen, setIsChangePlanDialogOpen] = useState(false)

  const handleChangePlan = (planId: string) => {
    setSelectedPlan(planId)
    setIsChangePlanDialogOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Assinatura</h1>
          <p className="text-muted-foreground">
            Gerencie sua assinatura e planos
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            Atualizar
          </Button>
        </div>
      </div>

      {/* Cards principais */}
      <div className="grid gap-6 md:grid-cols-2">
        <BillingCard />
        <UsageCard />
      </div>

      {/* Planos disponíveis */}
      <Card>
        <CardHeader>
          <CardTitle>Planos Disponíveis</CardTitle>
          <CardDescription>
            Escolha o plano ideal para o seu negócio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            {availablePlans.map((plan) => (
              <PlanCard
                key={plan.id}
                plan={plan}
                isCurrentPlan={plan.id === 'pro'}
                onUpgrade={() => handleChangePlan(plan.id)}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recursos do plano atual */}
      <Card>
        <CardHeader>
          <CardTitle>Recursos do Plano {subscriptionData.plan}</CardTitle>
          <CardDescription>
            Funcionalidades incluídas na sua assinatura
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {subscriptionData.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dialog de mudança de plano */}
      <Dialog open={isChangePlanDialogOpen} onOpenChange={setIsChangePlanDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Mudança de Plano</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja alterar para o plano selecionado?
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedPlan && (
              <div className="p-4 border rounded-lg">
                <h3 className="font-medium">
                  {availablePlans.find(p => p.id === selectedPlan)?.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  R$ {availablePlans.find(p => p.id === selectedPlan)?.price}/mês
                </p>
              </div>
            )}
            <p className="text-sm text-muted-foreground">
              A mudança será aplicada na próxima fatura. Você continuará com acesso 
              ao plano atual até o final do período de cobrança.
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsChangePlanDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setIsChangePlanDialogOpen(false)}>
              Confirmar Mudança
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
} 