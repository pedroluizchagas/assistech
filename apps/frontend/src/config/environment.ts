// Configuração de Ambiente - Princípios SOLID
// Single Responsibility: Cada configuração tem uma responsabilidade específica
// Open/Closed: Fácil de estender sem modificar código existente
// Interface Segregation: Interfaces específicas para cada tipo de configuração

export interface ApiConfig {
  baseURL: string
  timeout: number
  retries: number
}

export interface WebSocketConfig {
  host: string
  reconnectAttempts: number
  reconnectInterval: number
}

export interface AppConfig {
  name: string
  version: string
  environment: 'development' | 'staging' | 'production'
}

export interface FeatureFlags {
  enableMocks: boolean
  enableAnalytics: boolean
  enableSentry: boolean
}

export interface MonitoringConfig {
  sentryDsn?: string
  analyticsId?: string
  logLevel: 'debug' | 'info' | 'warn' | 'error'
}

// Factory para criar configurações baseadas no ambiente
class EnvironmentConfigFactory {
  private static instance: EnvironmentConfigFactory
  private config: {
    api: ApiConfig
    websocket: WebSocketConfig
    app: AppConfig
    features: FeatureFlags
    monitoring: MonitoringConfig
  }

  private constructor() {
    this.config = this.createConfig()
  }

  public static getInstance(): EnvironmentConfigFactory {
    if (!EnvironmentConfigFactory.instance) {
      EnvironmentConfigFactory.instance = new EnvironmentConfigFactory()
    }
    return EnvironmentConfigFactory.instance
  }

  private createConfig() {
    const env = import.meta.env.MODE
    const isDev = env === 'development'
    const isProd = env === 'production'

    return {
      api: this.createApiConfig(isDev, isProd),
      websocket: this.createWebSocketConfig(isDev, isProd),
      app: this.createAppConfig(env),
      features: this.createFeatureFlags(isDev),
      monitoring: this.createMonitoringConfig(isDev),
    }
  }

  private createApiConfig(isDev: boolean, isProd: boolean): ApiConfig {
    return {
      baseURL: isDev 
        ? (import.meta.env.VITE_API_URL || 'http://localhost:3001')
        : (import.meta.env.VITE_API_URL || 'https://api.assistencia-tecnica.com'),
      timeout: isDev ? 10000 : 15000,
      retries: isDev ? 1 : 3,
    }
  }

  private createWebSocketConfig(isDev: boolean, isProd: boolean): WebSocketConfig {
    return {
      host: isDev 
        ? (import.meta.env.VITE_WS_HOST || 'ws://localhost:3002')
        : (import.meta.env.VITE_WS_HOST || 'wss://ws.assistencia-tecnica.com'),
      reconnectAttempts: isDev ? 3 : 5,
      reconnectInterval: isDev ? 1000 : 2000,
    }
  }

  private createAppConfig(env: string): AppConfig {
    return {
      name: import.meta.env.VITE_APP_NAME || 'Assistência Técnica',
      version: import.meta.env.VITE_APP_VERSION || '1.0.0',
      environment: env as 'development' | 'staging' | 'production',
    }
  }

  private createFeatureFlags(isDev: boolean): FeatureFlags {
    return {
      enableMocks: isDev && import.meta.env.VITE_ENABLE_MOCKS === 'true',
      enableAnalytics: !isDev && import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
      enableSentry: !isDev && !!import.meta.env.VITE_SENTRY_DSN,
    }
  }

  private createMonitoringConfig(isDev: boolean): MonitoringConfig {
    return {
      sentryDsn: import.meta.env.VITE_SENTRY_DSN,
      analyticsId: import.meta.env.VITE_ANALYTICS_ID,
      logLevel: (import.meta.env.VITE_LOG_LEVEL as any) || (isDev ? 'debug' : 'info'),
    }
  }

  public getConfig() {
    return this.config
  }

  public getApiConfig(): ApiConfig {
    return this.config.api
  }

  public getWebSocketConfig(): WebSocketConfig {
    return this.config.websocket
  }

  public getAppConfig(): AppConfig {
    return this.config.app
  }

  public getFeatureFlags(): FeatureFlags {
    return this.config.features
  }

  public getMonitoringConfig(): MonitoringConfig {
    return this.config.monitoring
  }
}

// Export singleton instance
export const environmentConfig = EnvironmentConfigFactory.getInstance()

// Helper functions para facilitar o uso
export const getApiConfig = () => environmentConfig.getApiConfig()
export const getWebSocketConfig = () => environmentConfig.getWebSocketConfig()
export const getAppConfig = () => environmentConfig.getAppConfig()
export const getFeatureFlags = () => environmentConfig.getFeatureFlags()
export const getMonitoringConfig = () => environmentConfig.getMonitoringConfig() 