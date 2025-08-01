import { useEffect, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import OSSocket from '../osSocket'

export function useOSWebSocket() {
  const queryClient = useQueryClient()
  const socketRef = useRef<OSSocket | null>(null)

  useEffect(() => {
    // Criar instância do WebSocket
    socketRef.current = new OSSocket(queryClient)
    
    // Conectar ao WebSocket
    socketRef.current.connect()

    // Cleanup na desmontagem
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect()
      }
    }
  }, [queryClient])

  return {
    isConnected: socketRef.current?.ws?.readyState === WebSocket.OPEN
  }
} 