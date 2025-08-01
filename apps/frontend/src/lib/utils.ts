import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Premium animation utilities
export const animations = {
  fadeIn: "animate-in fade-in-0 duration-300",
  slideUp: "animate-in slide-in-from-bottom-2 duration-500",
  slideDown: "animate-in slide-in-from-top-2 duration-500",
  slideLeft: "animate-in slide-in-from-right-2 duration-500",
  slideRight: "animate-in slide-in-from-left-2 duration-500",
  scaleIn: "animate-in zoom-in-95 duration-300",
  bounceIn: "animate-bounce duration-1000",
  pulseGlow: "animate-pulse duration-2000"
}

// Premium gradient combinations
export const gradients = {
  primary: "bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600",
  success: "bg-gradient-to-r from-green-500 via-emerald-500 to-green-500",
  warning: "bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-500",
  danger: "bg-gradient-to-r from-red-500 via-pink-500 to-red-500",
  premium: "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500",
  ocean: "bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500",
  sunset: "bg-gradient-to-r from-orange-500 via-red-500 to-pink-500",
  forest: "bg-gradient-to-r from-green-600 via-teal-500 to-cyan-500"
}

// Glass morphism variants
export const glass = {
  light: "bg-white/10 backdrop-blur-md border border-white/20",
  medium: "bg-white/20 backdrop-blur-lg border border-white/30",
  strong: "bg-white/30 backdrop-blur-xl border border-white/40",
  premium: "bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-2xl border border-white/30 shadow-glass"
}

// Shadow variants
export const shadows = {
  subtle: "shadow-sm",
  normal: "shadow-md",
  strong: "shadow-lg",
  premium: "shadow-premium",
  glow: "shadow-glow",
  glowLg: "shadow-glow-lg"
}

// Hover effects
export const hovers = {
  lift: "hover-lift",
  scale: "hover-scale",
  glow: "hover-glow",
  shimmer: "hover-shimmer"
}

// Utility function to combine multiple effect classes
export function combineEffects(...effects: string[]) {
  return cn(...effects)
}

// Helper to create consistent spacing
export function spacing(size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl') {
  const sizes = {
    xs: 'p-2',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-12',
    '2xl': 'p-16'
  }
  return sizes[size]
}

// Helper for responsive grid layouts
export function gridCols(cols: number, responsive = true) {
  if (!responsive) return `grid-cols-${cols}`
  
  if (cols <= 2) return `grid-cols-1 md:grid-cols-${cols}`
  if (cols <= 4) return `grid-cols-1 md:grid-cols-2 lg:grid-cols-${cols}`
  return `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-${cols}`
}