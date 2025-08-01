import { FastifyPluginAsync } from 'fastify'
import { NodeSDK } from '@opentelemetry/sdk-node'
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node'
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http'
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http'
import { Resource } from '@opentelemetry/resources'
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions'
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-base'
import { PeriodicExportingMetricReader } from '@opentelemetry/sdk-metrics'

// OpenTelemetry Configuration
const otelConfig = {
  serviceName: 'api-bff',
  serviceVersion: '1.0.0',
  environment: process.env.NODE_ENV || 'development',
  otlpEndpoint: process.env.OTLP_ENDPOINT || 'http://localhost:4318',
}

// Initialize OpenTelemetry SDK
const sdk = new NodeSDK({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: otelConfig.serviceName,
    [SemanticResourceAttributes.SERVICE_VERSION]: otelConfig.serviceVersion,
    [SemanticResourceAttributes.DEPLOYMENT_ENVIRONMENT]: otelConfig.environment,
  }),
  traceExporter: new OTLPTraceExporter({
    url: `${otelConfig.otlpEndpoint}/v1/traces`,
  }),
  metricReader: new PeriodicExportingMetricReader({
    exporter: new OTLPMetricExporter({
      url: `${otelConfig.otlpEndpoint}/v1/metrics`,
    }),
    exportIntervalMillis: 1000,
  }),
  instrumentations: [getNodeAutoInstrumentations()],
})

// Start OpenTelemetry
sdk.start()

export const otelPlugin: FastifyPluginAsync = async (fastify) => {
  // Add trace ID to request context
  fastify.addHook('preHandler', async (request, reply) => {
    const traceId = request.headers['x-trace-id'] || generateTraceId()
    request.traceId = traceId

    // Add trace ID to response headers
    reply.header('x-trace-id', traceId)

    // Log request with trace context
    fastify.log.info({
      message: 'API Request',
      method: request.method,
      url: request.url,
      traceId,
      tenantId: request.headers['x-tenant-id'],
      userAgent: request.headers['user-agent'],
    })
  })

  // Add response logging with trace context
  fastify.addHook('onResponse', async (request, reply) => {
    const responseTime = reply.getResponseTime()

    fastify.log.info({
      message: 'API Response',
      method: request.method,
      url: request.url,
      statusCode: reply.statusCode,
      responseTime: `${responseTime.toFixed(2)}ms`,
      traceId: request.traceId,
      tenantId: request.headers['x-tenant-id'],
    })
  })

  // Add error logging with trace context
  fastify.setErrorHandler(async (error, request, reply) => {
    fastify.log.error({
      message: 'API Error',
      error: error.message,
      stack: error.stack,
      method: request.method,
      url: request.url,
      statusCode: reply.statusCode,
      traceId: request.traceId,
      tenantId: request.headers['x-tenant-id'],
    })

    // Don't forget to call the default error handler
    reply.send(error)
  })

  // Graceful shutdown
  process.on('SIGTERM', () => {
    sdk
      .shutdown()
      .then(() => console.log('OpenTelemetry SDK terminated'))
      .catch((error) =>
        console.log('Error terminating OpenTelemetry SDK', error)
      )
      .finally(() => process.exit(0))
  })
}

// Helper function to generate trace ID
function generateTraceId(): string {
  return `trace-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

// Extend FastifyRequest types
declare module 'fastify' {
  interface FastifyRequest {
    traceId?: string
  }
}
