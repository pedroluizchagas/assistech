import Fastify from 'fastify'
import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import rateLimit from '@fastify/rate-limit'
import jwt from '@fastify/jwt'
import websocket from '@fastify/websocket'

const fastify = Fastify({
  logger: {
    level: process.env.LOG_LEVEL || 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
      },
    },
  },
})

// Plugins de segurança
fastify.register(helmet)
fastify.register(cors, {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
  credentials: true,
})

// Rate limiting
fastify.register(rateLimit, {
  max: 100,
  timeWindow: '1 minute',
})

// JWT
fastify.register(jwt, {
  secret: process.env.JWT_SECRET || 'your-secret-key',
})

// WebSocket para chat
fastify.register(websocket)

// Health check
fastify.get('/healthz', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

// Rotas básicas
fastify.get('/', async () => {
  return { message: 'API BFF - Assistência Técnica' }
})

fastify.get('/api/v1/status', async () => {
  return {
    status: 'running',
    services: ['auth', 'billing', 'inventory', 'ai-pipeline'],
    timestamp: new Date().toISOString(),
  }
})

// Middleware de autenticação
fastify.addHook('onRequest', async (request, reply) => {
  // Skip auth for health check and GraphQL introspection
  if (request.url === '/healthz' || request.url === '/graphql') {
    return
  }

  try {
    await request.jwtVerify()
  } catch (err) {
    reply.code(401).send({ error: 'Unauthorized' })
  }
})

// Middleware de tenant isolation
fastify.addHook('onRequest', async (request, reply) => {
  const tenantId = request.headers['x-tenant-id'] as string
  if (!tenantId && !request.url.startsWith('/healthz')) {
    reply.code(400).send({ error: 'Tenant ID required' })
    return
  }

  // Adiciona tenantId ao request para uso posterior
  ;(request as any).tenantId = tenantId
})

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3001')
    await fastify.listen({ port, host: '0.0.0.0' })
    fastify.log.info(`Server listening on port ${port}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
