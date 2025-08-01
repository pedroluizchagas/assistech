export type OSStatus = 'PENDENTE' | 'EM_ANDAMENTO' | 'CONCLUÍDA' | 'CANCELADA'

export interface OSTechnician {
  id: string
  name: string
}

export interface OSDevice {
  id: string
  model: string
  serialNumber: string
}

export interface OrdemServico {
  id: string
  code: string
  status: OSStatus
  openedAt: string
  closedAt?: string
  customerName: string
  technician?: OSTechnician
  device: OSDevice
  problemDescription: string
  priceEstimate?: number
  total?: number
  createdAt: string
  updatedAt: string
}

export interface OSListQuery {
  page?: number
  limit?: number
  status?: OSStatus[]
  technician?: string
  from?: string
  to?: string
}

export interface OSCreateData {
  customerName: string
  customerEmail: string
  customerPhone: string
  deviceModel: string
  deviceSerialNumber: string
  problemDescription: string
  priceEstimate?: number
}

export interface OSUpdateData {
  status?: OSStatus
  technicianId?: string
  priceEstimate?: number
  total?: number
  closedAt?: string
} 