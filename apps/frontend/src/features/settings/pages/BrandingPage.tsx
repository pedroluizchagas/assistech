import React, { useState } from 'react'
import { 
  Palette, 
  Upload, 
  Save, 
  Eye,
  Download,
  Trash2,
  Image,
  Type,
  Settings
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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

// Dados mockados da marca
const brandingData = {
  companyName: 'Assistência Técnica Premium',
  slogan: 'Soluções completas para seu negócio',
  primaryColor: '#3B82F6',
  secondaryColor: '#1E40AF',
  accentColor: '#F59E0B',
  logo: '/logo.png',
  favicon: '/favicon.ico',
  email: 'contato@assistenciatecnica.com',
  phone: '(11) 99999-9999',
  address: 'Rua das Flores, 123 - São Paulo, SP',
  website: 'https://assistenciatecnica.com'
}

// Cores predefinidas
const predefinedColors = [
  { name: 'Azul', primary: '#3B82F6', secondary: '#1E40AF', accent: '#F59E0B' },
  { name: 'Verde', primary: '#10B981', secondary: '#059669', accent: '#F59E0B' },
  { name: 'Roxo', primary: '#8B5CF6', secondary: '#7C3AED', accent: '#F59E0B' },
  { name: 'Rosa', primary: '#EC4899', secondary: '#DB2777', accent: '#F59E0B' },
  { name: 'Laranja', primary: '#F97316', secondary: '#EA580C', accent: '#F59E0B' },
  { name: 'Vermelho', primary: '#EF4444', secondary: '#DC2626', accent: '#F59E0B' }
]

// Componente de Preview
interface BrandingPreviewProps {
  data: typeof brandingData
}

function BrandingPreview({ data }: BrandingPreviewProps) {
  return (
    <div className="space-y-6">
      {/* Header Preview */}
      <div className="border rounded-lg p-6" style={{ backgroundColor: data.primaryColor }}>
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold" style={{ color: data.primaryColor }}>
                AT
              </span>
            </div>
            <div>
              <h2 className="text-xl font-bold">{data.companyName}</h2>
              <p className="text-sm opacity-90">{data.slogan}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">{data.phone}</p>
            <p className="text-sm opacity-90">{data.email}</p>
          </div>
        </div>
      </div>

      {/* Card Preview */}
      <div className="border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Card de Exemplo</h3>
          <Badge style={{ backgroundColor: data.accentColor, color: 'white' }}>
            Destaque
          </Badge>
        </div>
        <p className="text-muted-foreground mb-4">
          Este é um exemplo de como os cards aparecerão com suas cores personalizadas.
        </p>
        <div className="flex space-x-2">
          <Button style={{ backgroundColor: data.primaryColor }}>
            Botão Primário
          </Button>
          <Button variant="outline" style={{ borderColor: data.secondaryColor, color: data.secondaryColor }}>
            Botão Secundário
          </Button>
        </div>
      </div>

      {/* Informações da Empresa */}
      <div className="border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Informações da Empresa</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="font-medium">Nome:</span>
            <span>{data.companyName}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Slogan:</span>
            <span>{data.slogan}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Email:</span>
            <span>{data.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Telefone:</span>
            <span>{data.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Endereço:</span>
            <span>{data.address}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Website:</span>
            <span>{data.website}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Componente de Color Picker
interface ColorPickerProps {
  label: string
  color: string
  onChange: (color: string) => void
}

function ColorPicker({ label, color, onChange }: ColorPickerProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <div className="flex items-center space-x-2">
        <div 
          className="w-10 h-10 rounded-lg border cursor-pointer"
          style={{ backgroundColor: color }}
          onClick={() => {
            const input = document.createElement('input')
            input.type = 'color'
            input.value = color
            input.onchange = (e) => onChange((e.target as HTMLInputElement).value)
            input.click()
          }}
        />
        <Input
          value={color}
          onChange={(e) => onChange(e.target.value)}
          className="w-24"
          placeholder="#000000"
        />
      </div>
    </div>
  )
}

// Componente de Upload de Logo
interface LogoUploadProps {
  currentLogo: string
  onUpload: (file: File) => void
  onRemove: () => void
}

function LogoUpload({ currentLogo, onUpload, onRemove }: LogoUploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      onUpload(file)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <div className="w-20 h-20 border rounded-lg flex items-center justify-center bg-gray-50">
          {currentLogo ? (
            <img src={currentLogo} alt="Logo" className="w-16 h-16 object-contain" />
          ) : (
            <Image className="w-8 h-8 text-gray-400" />
          )}
        </div>
        <div className="space-y-2">
          <Button variant="outline" size="sm" onClick={() => document.getElementById('logo-upload')?.click()}>
            <Upload className="w-4 h-4 mr-2" />
            Upload Logo
          </Button>
          {currentLogo && (
            <Button variant="outline" size="sm" onClick={onRemove}>
              <Trash2 className="w-4 h-4 mr-2" />
              Remover
            </Button>
          )}
          <input
            id="logo-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">
        Formatos aceitos: PNG, JPG, SVG. Tamanho máximo: 2MB.
      </p>
    </div>
  )
}

export function BrandingPage() {
  const [branding, setBranding] = useState(brandingData)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)

  const handleColorChange = (type: 'primary' | 'secondary' | 'accent', color: string) => {
    setBranding(prev => ({
      ...prev,
      [type === 'primary' ? 'primaryColor' : type === 'secondary' ? 'secondaryColor' : 'accentColor']: color
    }))
  }

  const handleLogoUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setBranding(prev => ({
        ...prev,
        logo: e.target?.result as string
      }))
    }
    reader.readAsDataURL(file)
  }

  const handleLogoRemove = () => {
    setBranding(prev => ({
      ...prev,
      logo: ''
    }))
  }

  const handleSave = () => {
    // Aqui você salvaria as configurações no backend
    console.log('Salvando configurações de branding:', branding)
    setIsSaveDialogOpen(false)
  }

  const applyPredefinedColor = (colorSet: typeof predefinedColors[0]) => {
    setBranding(prev => ({
      ...prev,
      primaryColor: colorSet.primary,
      secondaryColor: colorSet.secondary,
      accentColor: colorSet.accent
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Branding</h1>
          <p className="text-muted-foreground">
            Personalize a aparência da sua assistência técnica
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogHeader>
                <DialogTitle>Preview do Branding</DialogTitle>
                <DialogDescription>
                  Visualize como sua marca aparecerá no sistema.
                </DialogDescription>
              </DialogHeader>
              <BrandingPreview data={branding} />
            </DialogContent>
          </Dialog>
          
          <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Salvar Configurações</DialogTitle>
                <DialogDescription>
                  Tem certeza que deseja salvar as alterações de branding?
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsSaveDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave}>
                  Salvar Alterações
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Configurações principais */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Informações da Empresa */}
        <Card>
          <CardHeader>
            <CardTitle>Informações da Empresa</CardTitle>
            <CardDescription>
              Configure os dados básicos da sua empresa
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nome da Empresa</label>
              <Input
                value={branding.companyName}
                onChange={(e) => setBranding(prev => ({ ...prev, companyName: e.target.value }))}
                placeholder="Nome da sua empresa"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Slogan</label>
              <Input
                value={branding.slogan}
                onChange={(e) => setBranding(prev => ({ ...prev, slogan: e.target.value }))}
                placeholder="Slogan da empresa"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                value={branding.email}
                onChange={(e) => setBranding(prev => ({ ...prev, email: e.target.value }))}
                type="email"
                placeholder="contato@empresa.com"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Telefone</label>
              <Input
                value={branding.phone}
                onChange={(e) => setBranding(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="(11) 99999-9999"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Endereço</label>
              <Input
                value={branding.address}
                onChange={(e) => setBranding(prev => ({ ...prev, address: e.target.value }))}
                placeholder="Endereço completo"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Website</label>
              <Input
                value={branding.website}
                onChange={(e) => setBranding(prev => ({ ...prev, website: e.target.value }))}
                placeholder="https://empresa.com"
              />
            </div>
          </CardContent>
        </Card>

        {/* Cores */}
        <Card>
          <CardHeader>
            <CardTitle>Cores da Marca</CardTitle>
            <CardDescription>
              Personalize as cores do seu sistema
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <ColorPicker
              label="Cor Primária"
              color={branding.primaryColor}
              onChange={(color) => handleColorChange('primary', color)}
            />
            
            <ColorPicker
              label="Cor Secundária"
              color={branding.secondaryColor}
              onChange={(color) => handleColorChange('secondary', color)}
            />
            
            <ColorPicker
              label="Cor de Destaque"
              color={branding.accentColor}
              onChange={(color) => handleColorChange('accent', color)}
            />

            {/* Cores predefinidas */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Cores Predefinidas</label>
              <div className="grid grid-cols-3 gap-2">
                {predefinedColors.map((colorSet) => (
                  <Button
                    key={colorSet.name}
                    variant="outline"
                    size="sm"
                    onClick={() => applyPredefinedColor(colorSet)}
                    className="flex flex-col items-center space-y-1 h-auto p-2"
                  >
                    <div className="flex space-x-1">
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: colorSet.primary }}
                      />
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: colorSet.secondary }}
                      />
                      <div 
                        className="w-4 h-4 rounded border"
                        style={{ backgroundColor: colorSet.accent }}
                      />
                    </div>
                    <span className="text-xs">{colorSet.name}</span>
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Logo */}
      <Card>
        <CardHeader>
          <CardTitle>Logo da Empresa</CardTitle>
          <CardDescription>
              Faça upload do logo da sua empresa
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LogoUpload
            currentLogo={branding.logo}
            onUpload={handleLogoUpload}
            onRemove={handleLogoRemove}
          />
        </CardContent>
      </Card>

      {/* Preview rápido */}
      <Card>
        <CardHeader>
          <CardTitle>Preview Rápido</CardTitle>
          <CardDescription>
            Visualize as alterações em tempo real
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BrandingPreview data={branding} />
        </CardContent>
      </Card>
    </div>
  )
} 