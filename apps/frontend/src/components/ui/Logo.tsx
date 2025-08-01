import React from 'react'
import { Wrench } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
        <Wrench className="h-5 w-5 text-primary-foreground" />
      </div>
      <span className="font-bold text-lg">Assistência Técnica</span>
    </div>
  )
} 