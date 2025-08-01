import { QueryClient } from '@tanstack/react-query'

interface OSEvent {
  type: 'os.created' | 'os.updated' | 'os.deleted'
  data: {
    id: string
    [key: string]: any
  }
}

class OSSocket {
  private ws: WebSocket | null = null
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private reconnectDelay = 1000
  private queryClient: QueryClient | null = null

  constructor(queryClient: QueryClient) {
    this.queryClient = queryClient
  }

  connect() {
    const host = (import.meta as any).env?.VITE_WS_HOST || window.location.host
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsUrl = `${protocol}//${host}/ws/os`

    try {
      this.ws = new WebSocket(wsUrl)
      this.setupEventListeners()
    } catch (error) {
      console.error('Erro ao conectar WebSocket:', error)
      this.scheduleReconnect()
    }
  }

  private setupEventListeners() {
    if (!this.ws) return

    this.ws.onopen = () => {
      console.log('WebSocket OS conectado')
      this.reconnectAttempts = 0
    }

    this.ws.onmessage = (event) => {
      try {
        const data: OSEvent = JSON.parse(event.data)
        this.handleEvent(data)
      } catch (error) {
        console.error('Erro ao processar mensagem WebSocket:', error)
      }
    }

    this.ws.onclose = () => {
      console.log('WebSocket OS desconectado')
      this.scheduleReconnect()
    }

    this.ws.onerror = (error) => {
      console.error('Erro no WebSocket OS:', error)
    }
  }

  private handleEvent(event: OSEvent) {
    if (!this.queryClient) return

    switch (event.type) {
      case 'os.created':
      case 'os.updated':
      case 'os.deleted':
        // Invalidar queries de lista para refletir mudanças
        this.queryClient.invalidateQueries({ queryKey: ['os', 'list'] })
        
        // Se for update/delete, invalidar também o detalhe específico
        if (event.type !== 'os.created') {
          this.queryClient.invalidateQueries({ 
            queryKey: ['os', 'detail', event.data.id] 
          })
        }
        break
    }
  }

  private scheduleReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Máximo de tentativas de reconexão atingido')
      return
    }

    this.reconnectAttempts++
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)
    
    setTimeout(() => {
      console.log(`Tentativa de reconexão ${this.reconnectAttempts}/${this.maxReconnectAttempts}`)
      this.connect()
    }, delay)
  }

  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
  }
}

export default OSSocket 