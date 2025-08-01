import axios, { AxiosRequestConfig, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { getApiConfig, getMonitoringConfig } from '@/config/environment'

// Configuração da API usando o factory pattern
const apiConfig = getApiConfig()
const monitoringConfig = getMonitoringConfig()

const api = axios.create({
  baseURL: apiConfig.baseURL,
  timeout: apiConfig.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para adicionar token JWT e headers de tenant
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('auth_token')
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Adicionar tenant ID se disponível
    const tenantId = localStorage.getItem('tenant_id')
    if (tenantId && config.headers) {
      config.headers['x-tenant-id'] = tenantId
    }
    
    // Log de requisições em desenvolvimento
    if (monitoringConfig.logLevel === 'debug') {
      console.log('API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        headers: config.headers,
      })
    }
    
    return config
  },
  (error: AxiosError) => {
    console.error('Request Error:', error)
    return Promise.reject(error)
  }
)

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Log de resposta em desenvolvimento
    if (monitoringConfig.logLevel === 'debug') {
      console.log('API Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data,
      })
    }
    return response
  },
  (error: AxiosError) => {
    const { response } = error
    
    // Log de erro baseado no nível de log
    if (monitoringConfig.logLevel === 'debug') {
      console.error('API Error:', {
        status: response?.status,
        statusText: response?.statusText,
        url: response?.config?.url,
        data: response?.data,
        message: error.message,
      })
    } else if (monitoringConfig.logLevel === 'error') {
      console.error('API Error:', {
        status: response?.status,
        url: response?.config?.url,
        message: error.message,
      })
    }
    
    // Tratamento específico por status
    switch (response?.status) {
      case 401:
        // Token expirado ou inválido
        localStorage.removeItem('auth_token')
        localStorage.removeItem('tenant_id')
        window.location.href = '/login'
        break
      case 403:
        // Acesso negado
        console.error('Acesso negado:', response?.data)
        break
      case 404:
        // Recurso não encontrado
        console.error('Recurso não encontrado:', response?.config?.url)
        break
      case 500:
        // Erro interno do servidor
        console.error('Erro interno do servidor')
        break
      case 502:
      case 503:
      case 504:
        // Erros de servidor
        console.error('Serviço indisponível:', response?.status)
        break
      default:
        // Outros erros
        if (response?.status) {
          console.error('Erro na requisição:', response.status, response.statusText)
        } else {
          console.error('Erro de rede:', error.message)
        }
    }
    
    return Promise.reject(error)
  }
)

export default api 