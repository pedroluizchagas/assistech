// Premium Icons Component
// Assistência Técnica SaaS - Ícones Customizados

import React from 'react'
import { cn } from '@/lib/utils'

interface IconProps {
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const iconSizes = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12'
}

export function AssistenciaTecnicaLogo({ className, size = 'lg' }: IconProps) {
  return (
    <svg
      className={cn(iconSizes[size], 'text-primary', className)}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Smartphone outline */}
      <rect 
        x="30" 
        y="10" 
        width="40" 
        height="80" 
        rx="8" 
        stroke="currentColor" 
        strokeWidth="3" 
        fill="none"
      />
      
      {/* Screen */}
      <rect 
        x="35" 
        y="20" 
        width="30" 
        height="50" 
        rx="2" 
        fill="currentColor"
        opacity="0.3"
      />
      
      {/* Tools - Screwdriver */}
      <line 
        x1="15" 
        y1="25" 
        x2="25" 
        y2="35" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round"
      />
      <circle cx="12" cy="22" r="3" fill="currentColor" />
      
      {/* Tools - Wrench */}
      <path 
        d="M75 30 L85 20 L88 23 L78 33 Z" 
        fill="currentColor"
      />
      <circle cx="80" cy="25" r="2" fill="currentColor" />
      
      {/* Circuit pattern */}
      <g opacity="0.6">
        <circle cx="45" cy="35" r="2" fill="currentColor" />
        <circle cx="55" cy="45" r="2" fill="currentColor" />
        <line x1="45" y1="35" x2="55" y2="45" stroke="currentColor" strokeWidth="1" />
      </g>
      
      {/* Sparkle effect */}
      <g className="animate-pulse">
        <path d="M20 60 L22 65 L20 70 L18 65 Z" fill="currentColor" opacity="0.8" />
        <path d="M85 65 L87 70 L85 75 L83 70 Z" fill="currentColor" opacity="0.8" />
      </g>
    </svg>
  )
}

export function PremiumCheckmark({ className, size = 'md' }: IconProps) {
  return (
    <svg
      className={cn(iconSizes[size], 'text-green-500', className)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle 
        cx="12" 
        cy="12" 
        r="10" 
        fill="currentColor"
        className="animate-pulse"
      />
      <path 
        d="M8 12.5L10.5 15L16 9.5" 
        stroke="white" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function GradientStar({ className, size = 'md' }: IconProps) {
  return (
    <svg
      className={cn(iconSizes[size], className)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#FFD700' }} />
          <stop offset="50%" style={{ stopColor: '#FFA500' }} />
          <stop offset="100%" style={{ stopColor: '#FF6B6B' }} />
        </linearGradient>
      </defs>
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        fill="url(#starGradient)"
        className="drop-shadow-lg"
      />
    </svg>
  )
}

export function TechPattern({ className }: { className?: string }) {
  return (
    <svg
      className={cn('absolute inset-0 w-full h-full opacity-10', className)}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
    >
      <defs>
        <pattern id="techPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="1" fill="currentColor" />
          <line x1="5" y1="10" x2="15" y2="10" stroke="currentColor" strokeWidth="0.5" />
          <line x1="10" y1="5" x2="10" y2="15" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#techPattern)" />
    </svg>
  )
}

export function FloatingOrbs({ className }: { className?: string }) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-3/4 w-20 h-20 bg-pink-500/10 rounded-full blur-xl animate-pulse delay-500" />
      <div className="absolute bottom-1/4 left-1/2 w-28 h-28 bg-cyan-500/10 rounded-full blur-xl animate-pulse delay-2000" />
    </div>
  )
}

export function GlowingDot({ 
  className, 
  color = 'blue' 
}: { 
  className?: string
  color?: 'blue' | 'green' | 'purple' | 'pink' | 'yellow'
}) {
  const colors = {
    blue: 'bg-blue-500 shadow-blue-500/50',
    green: 'bg-green-500 shadow-green-500/50',
    purple: 'bg-purple-500 shadow-purple-500/50',
    pink: 'bg-pink-500 shadow-pink-500/50',
    yellow: 'bg-yellow-500 shadow-yellow-500/50'
  }

  return (
    <div className={cn(
      'w-2 h-2 rounded-full animate-pulse shadow-lg',
      colors[color],
      className
    )} />
  )
}