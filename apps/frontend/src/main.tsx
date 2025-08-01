// Main Entry Point - Design Premium
// Assistência Técnica SaaS

import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './app/App'

// Import fonts
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'

// Import global styles
import './app/globals.css'

// Import providers
import { ThemeProvider } from '@/components/providers/ThemeProvider'

// Suppress browser extension errors (common in development)
window.addEventListener('error', (e) => {
  // Ignore extension-related errors
  if (e.message?.includes('message channel closed') || 
      e.message?.includes('Extension context invalidated') ||
      e.message?.includes('listener indicated an asynchronous response')) {
    e.preventDefault()
    e.stopPropagation()
    return false
  }
})

// Suppress unhandled promise rejections from extensions
window.addEventListener('unhandledrejection', (e) => {
  if (e.reason?.message?.includes('message channel closed') || 
      e.reason?.message?.includes('Extension context invalidated') ||
      e.reason?.message?.includes('listener indicated an asynchronous response')) {
    e.preventDefault()
    return false
  }
})

// Initialize MSW in development - DESABILITADO TEMPORARIAMENTE
async function enableMocking() {
  // Desabilitar MSW temporariamente
  return Promise.resolve()
  
  // if (import.meta.env.DEV && import.meta.env.VITE_ENABLE_MOCKS === 'true') {
  //   const { worker } = await import('./mocks/browser')
  //   return worker.start({
  //     serviceWorker: { url: '/mockServiceWorker.js' }
  //   })
  // }
  // return Promise.resolve()
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <ThemeProvider defaultTheme="light" storageKey="assistencia-tecnica-theme">
        <App />
      </ThemeProvider>
    </React.StrictMode>,
  )
}) 