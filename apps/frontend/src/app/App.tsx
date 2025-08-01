// App Component - Design Premium SaaS
// Assistência Técnica SaaS - Interface de Classe Mundial

import React from 'react'
import { RouterProvider } from '@tanstack/react-router'
import { router } from './router'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
} 