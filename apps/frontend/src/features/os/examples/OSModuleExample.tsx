import React from 'react'
import { OSListPage } from '../pages/OSListPage'
import { useOSWebSocket } from '../hooks/useOSWebSocket'

/**
 * Exemplo de uso do módulo de Ordens de Serviço
 * 
 * Este componente demonstra como integrar o módulo OS
 * em uma aplicação React com todas as funcionalidades.
 */
export function OSModuleExample() {
  // Hook para gerenciar WebSocket
  const { isConnected } = useOSWebSocket()

  return (
    <div className="min-h-screen bg-background">
      {/* Indicador de status do WebSocket */}
      {isConnected && (
        <div className="fixed top-4 right-4 z-50">
          <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm">
            Conectado
          </div>
        </div>
      )}
      
      {/* Página principal do módulo OS */}
      <OSListPage />
    </div>
  )
}

/**
 * Exemplo de configuração do módulo em uma aplicação
 * 
 * 1. Instalar dependências:
 *    npm install @tanstack/react-query axios react-hook-form zod
 * 
 * 2. Configurar variáveis de ambiente:
 *    VITE_API_URL=http://localhost:3000
 *    VITE_WS_HOST=localhost:3000
 * 
 * 3. Configurar providers no App.tsx:
 *    - QueryClientProvider
 *    - ThemeProvider
 *    - NotificationProvider
 * 
 * 4. Importar e usar o módulo:
 *    import { OSListPage } from '@/features/os'
 */ 