// Serviço de Autenticação - Princípios SOLID
// Single Responsibility: Gerencia apenas autenticação
// Open/Closed: Fácil de estender sem modificar
// Interface Segregation: Interfaces específicas
// Dependency Inversion: Depende de abstrações

import api from '@/lib/api'

export interface User {
  id: string
  email: string
  name: string
  role: 'OWNER' | 'MANAGER' | 'TECH'
  tenantId: string
  createdAt: string
  updatedAt: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface RefreshTokenResponse {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

// Interface para o serviço de autenticação
export interface IAuthService {
  login(credentials: LoginCredentials): Promise<LoginResponse>
  logout(): Promise<void>
  refreshToken(): Promise<RefreshTokenResponse>
  getCurrentUser(): Promise<User>
  isAuthenticated(): boolean
  getStoredToken(): string | null
  setStoredToken(token: string): void
  removeStoredToken(): void
}

// Implementação do serviço de autenticação
export class AuthService implements IAuthService {
  private static instance: AuthService
  private readonly TOKEN_KEY = 'auth_token'
  private readonly REFRESH_TOKEN_KEY = 'refresh_token'
  private readonly USER_KEY = 'user_data'
  private readonly TENANT_KEY = 'tenant_id'

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService()
    }
    return AuthService.instance
  }

  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    try {
      const response = await api.post('/auth/login', credentials)
      const data: LoginResponse = response.data

      // Armazenar tokens e dados do usuário
      this.setStoredToken(data.accessToken)
      this.setRefreshToken(data.refreshToken)
      this.setUserData(data.user)
      this.setTenantId(data.user.tenantId)

      return data
    } catch (error) {
      console.error('Erro no login:', error)
      throw new Error('Falha na autenticação')
    }
  }

  async logout(): Promise<void> {
    try {
      // Chamar endpoint de logout se disponível
      const token = this.getStoredToken()
      if (token) {
        await api.post('/auth/logout', {}, {
          headers: { Authorization: `Bearer ${token}` }
        })
      }
    } catch (error) {
      console.error('Erro no logout:', error)
    } finally {
      // Limpar dados locais
      this.removeStoredToken()
      this.removeRefreshToken()
      this.removeUserData()
      this.removeTenantId()
    }
  }

  async refreshToken(): Promise<RefreshTokenResponse> {
    try {
      const refreshToken = this.getRefreshToken()
      if (!refreshToken) {
        throw new Error('Refresh token não encontrado')
      }

      const response = await api.post('/auth/refresh', {
        refreshToken
      })
      const data: RefreshTokenResponse = response.data

      // Atualizar tokens
      this.setStoredToken(data.accessToken)
      this.setRefreshToken(data.refreshToken)

      return data
    } catch (error) {
      console.error('Erro ao renovar token:', error)
      // Se falhar, fazer logout
      await this.logout()
      throw new Error('Sessão expirada')
    }
  }

  async getCurrentUser(): Promise<User> {
    try {
      const response = await api.get('/auth/me')
      const user: User = response.data
      
      // Atualizar dados do usuário em cache
      this.setUserData(user)
      this.setTenantId(user.tenantId)
      
      return user
    } catch (error) {
      console.error('Erro ao buscar usuário atual:', error)
      throw new Error('Falha ao buscar dados do usuário')
    }
  }

  isAuthenticated(): boolean {
    const token = this.getStoredToken()
    if (!token) return false

    // Verificar se o token não expirou
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      const expirationTime = payload.exp * 1000 // Converter para milissegundos
      return Date.now() < expirationTime
    } catch (error) {
      console.error('Erro ao verificar token:', error)
      return false
    }
  }

  getStoredToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY)
  }

  setStoredToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token)
  }

  removeStoredToken(): void {
    localStorage.removeItem(this.TOKEN_KEY)
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY)
  }

  private setRefreshToken(token: string): void {
    localStorage.setItem(this.REFRESH_TOKEN_KEY, token)
  }

  private removeRefreshToken(): void {
    localStorage.removeItem(this.REFRESH_TOKEN_KEY)
  }

  private setUserData(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user))
  }

  private removeUserData(): void {
    localStorage.removeItem(this.USER_KEY)
  }

  private setTenantId(tenantId: string): void {
    localStorage.setItem(this.TENANT_KEY, tenantId)
  }

  private removeTenantId(): void {
    localStorage.removeItem(this.TENANT_KEY)
  }

  // Método para obter dados do usuário em cache
  getCachedUser(): User | null {
    try {
      const userData = localStorage.getItem(this.USER_KEY)
      return userData ? JSON.parse(userData) : null
    } catch (error) {
      console.error('Erro ao obter usuário em cache:', error)
      return null
    }
  }
}

// Export singleton instance
export const authService = AuthService.getInstance() 