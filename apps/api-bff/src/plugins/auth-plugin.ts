import { FastifyPluginAsync } from 'fastify'
import fastifyRateLimit from '@fastify/rate-limit'
import fastifyJwt from '@fastify/jwt'
import { z } from 'zod'

// JWT Refresh schema
const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
})

// Rate limiting configuration
const rateLimitConfig = {
  global: false,
  max: 100, // requests per window
  timeWindow: '1 minute',
  errorResponseBuilder: (req, context) => ({
    code: 429,
    error: 'Too Many Requests',
    message: `Rate limit exceeded, retry in ${context.after}`,
    retryAfter: context.after,
  }),
}

// JWT Configuration
const jwtConfig = {
  secret: process.env.JWT_SECRET || 'your-secret-key',
  sign: {
    expiresIn: '5m', // Short-lived access tokens
  },
  verify: {
    maxAge: '5m',
  },
}

// Refresh token configuration
const refreshTokenConfig = {
  secret: process.env.REFRESH_TOKEN_SECRET || 'your-refresh-secret-key',
  sign: {
    expiresIn: '7d', // Long-lived refresh tokens
  },
  verify: {
    maxAge: '7d',
  },
}

export const authPlugin: FastifyPluginAsync = async (fastify) => {
  // Register rate limiting
  await fastify.register(fastifyRateLimit, rateLimitConfig)

  // Register JWT for access tokens
  await fastify.register(fastifyJwt, jwtConfig)

  // Register JWT for refresh tokens
  await fastify.register(fastifyJwt, {
    ...refreshTokenConfig,
    namespace: 'refresh',
  })

  // Decorate with auth helpers
  fastify.decorate('authenticate', async (request, reply) => {
    try {
      const token = request.headers.authorization?.replace('Bearer ', '')
      const tenantId = request.headers['x-tenant-id'] as string

      if (!token || !tenantId) {
        throw new Error('Missing token or tenant ID')
      }

      // Verify JWT token
      const decoded = await request.jwtVerify()

      // Validate tenant isolation
      if (decoded.tenantId !== tenantId) {
        throw new Error('Tenant mismatch')
      }

      // Add user info to request
      request.user = decoded
      request.tenantId = tenantId

      // Add trace ID for observability
      const traceId =
        request.headers['x-trace-id'] ||
        `trace-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      request.traceId = traceId
    } catch (err) {
      reply.code(401).send({
        error: 'Unauthorized',
        message: 'Invalid or expired token',
        code: 'AUTH_ERROR',
      })
    }
  })

  // Login endpoint with rate limiting
  fastify.post(
    '/auth/login',
    {
      config: {
        rateLimit: {
          max: 5, // 5 attempts per window
          timeWindow: '15 minutes',
        },
      },
      schema: {
        body: z.object({
          email: z.string().email(),
          password: z.string().min(8),
        }),
        response: {
          200: z.object({
            accessToken: z.string(),
            refreshToken: z.string(),
            expiresIn: z.number(),
            user: z.object({
              id: z.string(),
              email: z.string().email(),
              tenantId: z.string(),
              role: z.string(),
            }),
          }),
          401: z.object({
            error: z.string(),
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      try {
        const { email, password } = request.body as {
          email: string
          password: string
        }

        // Validate credentials (integrate with Cognito)
        const user = await validateCredentials(email, password)

        if (!user) {
          return reply.code(401).send({
            error: 'Unauthorized',
            message: 'Invalid credentials',
          })
        }

        // Generate tokens
        const accessToken = await reply.jwtSign({
          sub: user.id,
          email: user.email,
          tenantId: user.tenantId,
          role: user.role,
        })

        const refreshToken = await reply.jwtSign(
          {
            sub: user.id,
            type: 'refresh',
          },
          { namespace: 'refresh' }
        )

        return {
          accessToken,
          refreshToken,
          expiresIn: 300, // 5 minutes
          user: {
            id: user.id,
            email: user.email,
            tenantId: user.tenantId,
            role: user.role,
          },
        }
      } catch (error) {
        fastify.log.error('Login error:', error)
        return reply.code(500).send({
          error: 'Internal Server Error',
          message: 'Authentication failed',
        })
      }
    }
  )

  // Refresh token endpoint
  fastify.post(
    '/auth/refresh',
    {
      config: {
        rateLimit: {
          max: 10, // 10 refresh attempts per window
          timeWindow: '1 hour',
        },
      },
      schema: {
        body: refreshTokenSchema,
        response: {
          200: z.object({
            accessToken: z.string(),
            expiresIn: z.number(),
          }),
          401: z.object({
            error: z.string(),
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      try {
        const { refreshToken } = request.body as { refreshToken: string }

        // Verify refresh token
        const decoded = await request.jwtVerify(
          { token: refreshToken },
          { namespace: 'refresh' }
        )

        // Get user info from refresh token
        const user = await getUserById(decoded.sub)

        if (!user) {
          return reply.code(401).send({
            error: 'Unauthorized',
            message: 'Invalid refresh token',
          })
        }

        // Generate new access token
        const accessToken = await reply.jwtSign({
          sub: user.id,
          email: user.email,
          tenantId: user.tenantId,
          role: user.role,
        })

        return {
          accessToken,
          expiresIn: 300, // 5 minutes
        }
      } catch (error) {
        fastify.log.error('Token refresh error:', error)
        return reply.code(401).send({
          error: 'Unauthorized',
          message: 'Invalid refresh token',
        })
      }
    }
  )

  // Logout endpoint
  fastify.post(
    '/auth/logout',
    {
      preHandler: fastify.authenticate,
    },
    async (request, reply) => {
      try {
        // In a real implementation, you might want to blacklist the refresh token
        // For now, we'll just return success
        return { message: 'Logged out successfully' }
      } catch (error) {
        fastify.log.error('Logout error:', error)
        return reply.code(500).send({
          error: 'Internal Server Error',
          message: 'Logout failed',
        })
      }
    }
  )
}

// Helper functions (to be implemented with actual Cognito integration)
async function validateCredentials(email: string, password: string) {
  // TODO: Integrate with AWS Cognito
  // This is a mock implementation
  if (email === 'test@example.com' && password === 'password123') {
    return {
      id: 'user-123',
      email: 'test@example.com',
      tenantId: 'tenant-1',
      role: 'MANAGER',
    }
  }
  return null
}

async function getUserById(userId: string) {
  // TODO: Get user from database/Cognito
  // This is a mock implementation
  return {
    id: userId,
    email: 'test@example.com',
    tenantId: 'tenant-1',
    role: 'MANAGER',
  }
}

// Extend FastifyInstance types
declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: any, reply: any) => Promise<void>
  }

  interface FastifyRequest {
    user?: any
    tenantId?: string
    traceId?: string
  }
}
