import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useCreateOS } from '../api'
import { useToast } from '@/hooks/use-toast'
import { 
  User, 
  Mail, 
  Phone, 
  Package, 
  FileText, 
  DollarSign,
  ArrowLeft,
  ArrowRight,
  Check
} from 'lucide-react'

// Schemas de validação por etapa
const customerSchema = z.object({
  customerName: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  customerEmail: z.string().email('Email inválido'),
  customerPhone: z.string().min(10, 'Telefone deve ter pelo menos 10 dígitos')
})

const deviceSchema = z.object({
  deviceModel: z.string().min(2, 'Modelo deve ter pelo menos 2 caracteres'),
  deviceSerialNumber: z.string().min(5, 'Número de série deve ter pelo menos 5 caracteres'),
  problemDescription: z.string().min(10, 'Descrição deve ter pelo menos 10 caracteres')
})

const priceSchema = z.object({
  priceEstimate: z.number().min(0, 'Preço deve ser maior ou igual a zero').optional()
})

const fullSchema = customerSchema.merge(deviceSchema).merge(priceSchema)

type OSCreateFormData = z.infer<typeof fullSchema>

interface OSCreateWizardProps {
  onSuccess: () => void
  onCancel: () => void
}

const steps = [
  { id: 1, title: 'Cliente & Contato', icon: User },
  { id: 2, title: 'Dispositivo & Problema', icon: Package },
  { id: 3, title: 'Revisão & Envio', icon: Check }
]

export function OSCreateWizard({ onSuccess, onCancel }: OSCreateWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Partial<OSCreateFormData>>({})
  const { toast } = useToast()
  const createOS = useCreateOS()

  const form = useForm<OSCreateFormData>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      deviceModel: '',
      deviceSerialNumber: '',
      problemDescription: '',
      priceEstimate: undefined
    }
  })

  const onSubmit = async (data: OSCreateFormData) => {
    try {
      await createOS.mutateAsync(data)
      toast({
        title: 'OS criada com sucesso!',
        description: 'A ordem de serviço foi criada e está disponível na lista.',
        variant: 'default'
      })
      onSuccess()
    } catch (error) {
      toast({
        title: 'Erro ao criar OS',
        description: 'Ocorreu um erro ao criar a ordem de serviço. Tente novamente.',
        variant: 'destructive'
      })
    }
  }

  const handleNext = async () => {
    const isValid = await form.trigger()
    if (isValid) {
      const currentData = form.getValues()
      setFormData(prev => ({ ...prev, ...currentData }))
      
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1)
      } else {
        // Última etapa - submeter formulário
        form.handleSubmit(onSubmit)()
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep1 = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Nome do Cliente</label>
        <input
          type="text"
          {...form.register('customerName')}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Digite o nome completo"
        />
        {form.formState.errors.customerName && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.customerName.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Email</label>
        <input
          type="email"
          {...form.register('customerEmail')}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="cliente@email.com"
        />
        {form.formState.errors.customerEmail && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.customerEmail.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Telefone</label>
        <input
          type="tel"
          {...form.register('customerPhone')}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="(11) 99999-9999"
        />
        {form.formState.errors.customerPhone && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.customerPhone.message}
          </p>
        )}
      </div>
    </div>
  )

  const renderStep2 = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Modelo do Dispositivo</label>
        <input
          type="text"
          {...form.register('deviceModel')}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Ex: iPhone 14, Samsung Galaxy S23"
        />
        {form.formState.errors.deviceModel && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.deviceModel.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Número de Série</label>
        <input
          type="text"
          {...form.register('deviceSerialNumber')}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Digite o número de série"
        />
        {form.formState.errors.deviceSerialNumber && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.deviceSerialNumber.message}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Descrição do Problema</label>
        <textarea
          {...form.register('problemDescription')}
          rows={4}
          className="w-full px-3 py-2 border rounded-md"
          placeholder="Descreva detalhadamente o problema relatado pelo cliente..."
        />
        {form.formState.errors.problemDescription && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.problemDescription.message}
          </p>
        )}
      </div>
    </div>
  )

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-3">Dados do Cliente</h4>
        <div className="space-y-2 text-sm">
          <p><strong>Nome:</strong> {formData.customerName}</p>
          <p><strong>Email:</strong> {formData.customerEmail}</p>
          <p><strong>Telefone:</strong> {formData.customerPhone}</p>
        </div>
      </div>

      <div className="bg-muted p-4 rounded-lg">
        <h4 className="font-medium mb-3">Dispositivo</h4>
        <div className="space-y-2 text-sm">
          <p><strong>Modelo:</strong> {formData.deviceModel}</p>
          <p><strong>Número de Série:</strong> {formData.deviceSerialNumber}</p>
          <p><strong>Problema:</strong> {formData.problemDescription}</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Orçamento Estimado (opcional)</label>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <input
            type="number"
            {...form.register('priceEstimate', { valueAsNumber: true })}
            className="w-full pl-10 pr-3 py-2 border rounded-md"
            placeholder="0,00"
            step="0.01"
          />
        </div>
        {form.formState.errors.priceEstimate && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.priceEstimate.message}
          </p>
        )}
      </div>
    </div>
  )

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderStep1()
      case 2:
        return renderStep2()
      case 3:
        return renderStep3()
      default:
        return null
    }
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Criar Nova Ordem de Serviço</CardTitle>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  currentStep >= step.id 
                    ? 'bg-primary text-primary-foreground border-primary' 
                    : 'bg-background border-muted-foreground'
                }`}>
                  {currentStep > step.id ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <step.icon className="w-4 h-4" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center text-sm text-muted-foreground">
            Etapa {currentStep} de {steps.length}: {steps[currentStep - 1].title}
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {renderStepContent()}
          
          <div className="flex justify-between mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={currentStep === 1 ? onCancel : handleBack}
              disabled={createOS.isPending}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {currentStep === 1 ? 'Cancelar' : 'Voltar'}
            </Button>
            
            <Button
              type="button"
              onClick={handleNext}
              disabled={createOS.isPending}
            >
              {currentStep === 3 ? 'Criar OS' : 'Próximo'}
              {currentStep === 3 ? (
                <Check className="w-4 h-4 ml-2" />
              ) : (
                <ArrowRight className="w-4 h-4 ml-2" />
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
} 