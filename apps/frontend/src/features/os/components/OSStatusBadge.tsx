import React from 'react'
import { cn } from '@/lib/utils'
import type { OSStatus } from '../types'

interface OSStatusBadgeProps {
  status: OSStatus
  className?: string
}

const statusConfig = {
  PENDENTE: {
    label: 'Pendente',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    dotClassName: 'bg-yellow-500'
  },
  EM_ANDAMENTO: {
    label: 'Em Andamento',
    className: 'bg-blue-100 text-blue-800 border-blue-200',
    dotClassName: 'bg-blue-500'
  },
  CONCLUÍDA: {
    label: 'Concluída',
    className: 'bg-green-100 text-green-800 border-green-200',
    dotClassName: 'bg-green-500'
  },
  CANCELADA: {
    label: 'Cancelada',
    className: 'bg-red-100 text-red-800 border-red-200',
    dotClassName: 'bg-red-500'
  }
}

export function OSStatusBadge({ status, className }: OSStatusBadgeProps) {
  const config = statusConfig[status]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        config.className,
        className
      )}
    >
      <div className={cn('w-1.5 h-1.5 rounded-full', config.dotClassName)} />
      {config.label}
    </span>
  )
} 