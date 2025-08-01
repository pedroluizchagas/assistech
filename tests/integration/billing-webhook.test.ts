import { test, expect } from '@playwright/test'
import * as crypto from 'node:crypto'

test.describe('Billing Service - Webhook E2E', () => {
  const baseUrl = process.env.BILLING_SERVICE_URL || 'http://localhost:3002'
  const webhookSecret = process.env.ASAAS_WEBHOOK_SECRET || 'test-secret'

  function generateSignature(payload: any, secret: string): string {
    return crypto
      .createHmac('sha256', secret)
      .update(JSON.stringify(payload))
      .digest('hex')
  }

  test('should process PAYMENT_RECEIVED webhook successfully', async ({
    request,
  }) => {
    const payload = {
      event: 'PAYMENT_RECEIVED',
      payment: {
        id: 'pay_123456789',
        status: 'RECEIVED',
        customer: 'cus_123456789',
        value: 299.9,
        dueDate: '2024-01-20',
      },
      customer: {
        id: 'cus_123456789',
        name: 'João Silva',
        email: 'joao@tenant-1.com',
      },
    }

    const signature = generateSignature(payload, webhookSecret)

    const response = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': signature,
        'idempotency-key': 'test-payment-123',
      },
      data: payload,
    })

    expect(response.status()).toBe(200)
    const result = await response.json()
    expect(result.success).toBe(true)
    expect(result.tenantId).toBe('joao') // Extracted from email
    expect(result.event).toBe('TenantBillingPaid')
  })

  test('should process PAYMENT_OVERDUE webhook successfully', async ({
    request,
  }) => {
    const payload = {
      event: 'PAYMENT_OVERDUE',
      payment: {
        id: 'pay_987654321',
        status: 'OVERDUE',
        customer: 'cus_987654321',
        value: 299.9,
        dueDate: '2024-01-15',
      },
      customer: {
        id: 'cus_987654321',
        name: 'Maria Santos',
        email: 'maria@tenant-2.com',
      },
    }

    const signature = generateSignature(payload, webhookSecret)

    const response = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': signature,
        'idempotency-key': 'test-overdue-456',
      },
      data: payload,
    })

    expect(response.status()).toBe(200)
    const result = await response.json()
    expect(result.success).toBe(true)
    expect(result.tenantId).toBe('maria')
    expect(result.event).toBe('TenantBillingFailed')
  })

  test('should handle invalid signature', async ({ request }) => {
    const payload = {
      event: 'PAYMENT_RECEIVED',
      payment: {
        id: 'pay_invalid',
        status: 'RECEIVED',
        customer: 'cus_invalid',
        value: 100.0,
        dueDate: '2024-01-20',
      },
    }

    const invalidSignature = 'invalid-signature'

    const response = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': invalidSignature,
        'idempotency-key': 'test-invalid-789',
      },
      data: payload,
    })

    expect(response.status()).toBe(401)
    const result = await response.json()
    expect(result.success).toBe(false)
    expect(result.error).toBe('Invalid signature')
  })

  test('should handle idempotency', async ({ request }) => {
    const payload = {
      event: 'SUBSCRIPTION_ACTIVATED',
      subscription: {
        id: 'sub_123456789',
        status: 'ACTIVE',
        customer: 'cus_123456789',
        value: 299.9,
      },
      customer: {
        id: 'cus_123456789',
        name: 'Pedro Costa',
        email: 'pedro@tenant-3.com',
      },
    }

    const signature = generateSignature(payload, webhookSecret)
    const idempotencyKey = 'test-idempotency-123'

    // First request
    const response1 = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': signature,
        'idempotency-key': idempotencyKey,
      },
      data: payload,
    })

    expect(response1.status()).toBe(200)
    const result1 = await response1.json()
    expect(result1.success).toBe(true)

    // Duplicate request with same idempotency key
    const response2 = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': signature,
        'idempotency-key': idempotencyKey,
      },
      data: payload,
    })

    expect(response2.status()).toBe(200)
    const result2 = await response2.json()
    expect(result2.success).toBe(true)
    // Should return same result without processing again
  })

  test('should handle unknown events gracefully', async ({ request }) => {
    const payload = {
      event: 'UNKNOWN_EVENT',
      payment: {
        id: 'pay_unknown',
        status: 'UNKNOWN',
        customer: 'cus_unknown',
        value: 100.0,
      },
    }

    const signature = generateSignature(payload, webhookSecret)

    const response = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': signature,
        'idempotency-key': 'test-unknown-123',
      },
      data: payload,
    })

    expect(response.status()).toBe(200)
    const result = await response.json()
    expect(result.success).toBe(true)
    expect(result.event).toBe('UNKNOWN_EVENT')
  })

  test('should handle malformed payload', async ({ request }) => {
    const malformedPayload = {
      event: 'PAYMENT_RECEIVED',
      // Missing required fields
    }

    const signature = generateSignature(malformedPayload, webhookSecret)

    const response = await request.post(`${baseUrl}/api/v1/webhooks/asaas`, {
      headers: {
        'Content-Type': 'application/json',
        'asaas-access-token': signature,
        'idempotency-key': 'test-malformed-123',
      },
      data: malformedPayload,
    })

    expect(response.status()).toBe(200)
    const result = await response.json()
    expect(result.success).toBe(true)
    // Should handle gracefully even with missing fields
  })
})
