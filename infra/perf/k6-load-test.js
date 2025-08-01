import http from 'k6/http'
import { check, sleep } from 'k6'
import { Rate } from 'k6/metrics'

// Custom metrics
const errorRate = new Rate('errors')
const successRate = new Rate('success')

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 10 }, // Ramp up
    { duration: '5m', target: 50 }, // Steady load
    { duration: '2m', target: 100 }, // Spike test
    { duration: '5m', target: 100 }, // Sustained peak
    { duration: '2m', target: 0 }, // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
    http_req_failed: ['rate<0.05'], // Error rate under 5%
    errors: ['rate<0.05'],
    success: ['rate>0.95'],
  },
}

// Test data
const testTenants = ['tenant_test_1', 'tenant_test_2', 'tenant_test_3']

const testParts = [
  {
    name: 'iPhone 14 Screen',
    sku: 'IPH14-SCR-001',
    price: '299.99',
    stock: 10,
  },
  {
    name: 'Samsung Battery',
    sku: 'SAMS-BAT-001',
    price: '89.99',
    stock: 5,
  },
]

// Main test function
export default function () {
  const baseUrl = __ENV.API_BASE_URL || 'http://localhost:3000'
  const inventoryUrl = __ENV.INVENTORY_SVC_URL || 'http://localhost:3001'
  const tenantId = testTenants[Math.floor(Math.random() * testTenants.length)]

  // Test 1: Health check
  const healthCheck = http.get(`${baseUrl}/healthz`)
  check(healthCheck, {
    'health check status is 200': (r) => r.status === 200,
    'health check response time < 100ms': (r) => r.timings.duration < 100,
  })

  // Test 2: Create part
  const partData = testParts[Math.floor(Math.random() * testParts.length)]
  const createPartPayload = {
    tenantId,
    name: partData.name,
    description: `Test part for load testing`,
    sku: `${partData.sku}-${Date.now()}`,
    brand: 'Test Brand',
    model: 'Test Model',
    category: 'Test Category',
    price: partData.price,
    cost: '50.00',
    stock: partData.stock,
    minStock: 5,
    location: 'Test Location',
    supplier: 'Test Supplier',
  }

  const createPartResponse = http.post(
    `${inventoryUrl}/parts`,
    JSON.stringify(createPartPayload),
    {
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-id': tenantId,
      },
    }
  )

  const createPartSuccess = check(createPartResponse, {
    'create part status is 201': (r) => r.status === 201,
    'create part response time < 200ms': (r) => r.timings.duration < 200,
  })

  if (createPartSuccess) {
    const createdPart = JSON.parse(createPartResponse.body)

    // Test 3: Get part
    const getPartResponse = http.get(
      `${inventoryUrl}/parts/${createdPart.id}`,
      {
        headers: {
          'x-tenant-id': tenantId,
        },
      }
    )

    check(getPartResponse, {
      'get part status is 200': (r) => r.status === 200,
      'get part response time < 150ms': (r) => r.timings.duration < 150,
    })

    // Test 4: Update part
    const updatePartPayload = {
      stock: partData.stock + 5,
      price: (parseFloat(partData.price) + 10).toString(),
    }

    const updatePartResponse = http.patch(
      `${inventoryUrl}/parts/${createdPart.id}`,
      JSON.stringify(updatePartPayload),
      {
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': tenantId,
        },
      }
    )

    check(updatePartResponse, {
      'update part status is 200': (r) => r.status === 200,
      'update part response time < 200ms': (r) => r.timings.duration < 200,
    })

    // Test 5: List parts
    const listPartsResponse = http.get(`${inventoryUrl}/parts`, {
      headers: {
        'x-tenant-id': tenantId,
      },
    })

    check(listPartsResponse, {
      'list parts status is 200': (r) => r.status === 200,
      'list parts response time < 300ms': (r) => r.timings.duration < 300,
    })

    // Test 6: Delete part
    const deletePartResponse = http.delete(
      `${inventoryUrl}/parts/${createdPart.id}`,
      {
        headers: {
          'x-tenant-id': tenantId,
        },
      }
    )

    check(deletePartResponse, {
      'delete part status is 200': (r) => r.status === 200,
      'delete part response time < 150ms': (r) => r.timings.duration < 150,
    })
  }

  // Test 7: Billing webhook simulation
  const webhookPayload = {
    event: 'PAYMENT_RECEIVED',
    payment: {
      id: `pay_${Date.now()}`,
      status: 'RECEIVED',
      customer: `customer_${tenantId}`,
      value: 299.99,
      dueDate: new Date().toISOString(),
    },
    customer: {
      id: `customer_${tenantId}`,
      name: 'Test Customer',
      email: `${tenantId}@test.com`,
    },
  }

  const webhookResponse = http.post(
    `${baseUrl}/webhooks/asaas`,
    JSON.stringify(webhookPayload),
    {
      headers: {
        'Content-Type': 'application/json',
        'x-asaas-signature': generateSignature(webhookPayload),
      },
    }
  )

  check(webhookResponse, {
    'webhook status is 200': (r) => r.status === 200,
    'webhook response time < 500ms': (r) => r.timings.duration < 500,
  })

  // Update metrics
  errorRate.add(webhookResponse.status >= 400)
  successRate.add(webhookResponse.status < 400)

  // Think time between requests
  sleep(1)
}

// Helper function to generate webhook signature
function generateSignature(payload) {
  // In a real scenario, this would use the actual webhook secret
  const secret = 'test_webhook_secret'
  const crypto = require('crypto')
  return crypto
    .createHmac('sha256', secret)
    .update(JSON.stringify(payload))
    .digest('hex')
}

// Handle test setup and teardown
export function setup() {
  console.log('🚀 Starting performance test...')
  return {
    startTime: new Date().toISOString(),
  }
}

export function teardown(data) {
  console.log('✅ Performance test completed')
  console.log(`Test duration: ${new Date() - new Date(data.startTime)}ms`)
}
