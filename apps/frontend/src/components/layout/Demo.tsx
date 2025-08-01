// Demo do Layout Moderno - Design de Classe Mundial
// Assistência Técnica SaaS

import React from 'react'
import { ModernDashboard } from './ModernDashboard'

export function LayoutDemo() {
  return <ModernDashboard />
}

// Componente para alternar entre layouts
export function LayoutSwitcher() {
  const [useModern, setUseModern] = React.useState(true)

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={() => setUseModern(!useModern)}
        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
      >
        {useModern ? 'Layout Clássico' : 'Layout Moderno'}
      </button>
    </div>
  )
} 