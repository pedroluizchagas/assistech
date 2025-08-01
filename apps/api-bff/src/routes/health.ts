import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';

export async function healthCheck(
  request: FastifyRequest,
  reply: FastifyReply
) {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'api-bff',
    version: process.env.npm_package_version || '1.0.0',
  };
} 