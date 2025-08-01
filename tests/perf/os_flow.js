import http from 'k6/http'
import { check, sleep } from 'k6'
import { Rate } from 'k6/metrics'

// Custom metrics
const errorRate = new Rate('errors')

// Test configuration
export const options = {
  stages: [
    { duration: '2m', target: 100 }, // Ramp up to 100 VUs
    { duration: '5m', target: 500 }, // Ramp up to 500 VUs
    { duration: '5m', target: 500 }, // Stay at 500 VUs
    { duration: '2m', target: 0 }, // Ramp down to 0 VUs
  ],
  thresholds: {
    http_req_duration: ['p(95)<=300'], // 95% of requests must complete below 300ms
    http_req_failed: ['rate<0.01'], // Error rate must be less than 1%
    errors: ['rate<0.01'], // Custom error rate
  },
}

// Test data
const BASE_URL = __ENV.API_URL || 'http://localhost:3000'
const AUTH_TOKEN = __ENV.AUTH_TOKEN || 'test-token'
const TENANT_ID = __ENV.TENANT_ID || 'test-tenant'

// Headers
const headers = {
  'Content-Type': 'application/json',
  Authorization: `Bearer ${AUTH_TOKEN}`,
  'x-tenant-id': TENANT_ID,
  'x-trace-id': '', // Will be set dynamically
}

// Helper function to generate trace ID
function generateTraceId() {
  return 'trace-' + Math.random().toString(36).substr(2, 9)
}

// Helper function to create OS data
function createOSData() {
  return {
    customerName: `Customer ${Math.floor(Math.random() * 1000)}`,
    customerPhone: `+55 11 99999-${Math.floor(Math.random() * 9999)}`,
    deviceModel: 'iPhone 13',
    deviceBrand: 'Apple',
    problem: 'Tela quebrada',
    priority: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'][
      Math.floor(Math.random() * 4)
    ],
    estimatedPrice: Math.floor(Math.random() * 500) + 100,
  }
}

// Main test function
export default function () {
  const traceId = generateTraceId()
  headers['x-trace-id'] = traceId

  // Test 1: GET /api/os - List OS
  const listResponse = http.get(`${BASE_URL}/api/os`, { headers })

  check(listResponse, {
    'list OS status is 200': (r) => r.status === 200,
    'list OS response time < 300ms': (r) => r.timings.duration < 300,
    'list OS has data': (r) => r.json('data') !== undefined,
  })

  if (listResponse.status !== 200) {
    errorRate.add(1)
  }

  sleep(1)

  // Test 2: POST /api/os - Create OS
  const osData = createOSData()
  const createResponse = http.post(
    `${BASE_URL}/api/os`,
    JSON.stringify(osData),
    { headers }
  )

  check(createResponse, {
    'create OS status is 201': (r) => r.status === 201,
    'create OS response time < 300ms': (r) => r.timings.duration < 300,
    'create OS returns ID': (r) => r.json('id') !== undefined,
  })

  if (createResponse.status !== 201) {
    errorRate.add(1)
  }

  sleep(1)

  // Test 3: GET /api/os/{id} - Get specific OS
  if (createResponse.status === 201) {
    const osId = createResponse.json('id')
    const getResponse = http.get(`${BASE_URL}/api/os/${osId}`, { headers })

    check(getResponse, {
      'get OS status is 200': (r) => r.status === 200,
      'get OS response time < 300ms': (r) => r.timings.duration < 300,
      'get OS returns correct ID': (r) => r.json('id') === osId,
    })

    if (getResponse.status !== 200) {
      errorRate.add(1)
    }

    sleep(1)

    // Test 4: PATCH /api/os/{id} - Update OS
    const updateData = {
      status: 'EM_ANDAMENTO',
      technicianNotes: 'Iniciando reparo',
    }

    const updateResponse = http.patch(
      `${BASE_URL}/api/os/${osId}`,
      JSON.stringify(updateData),
      { headers }
    )

    check(updateResponse, {
      'update OS status is 200': (r) => r.status === 200,
      'update OS response time < 300ms': (r) => r.timings.duration < 300,
      'update OS returns updated data': (r) =>
        r.json('status') === 'EM_ANDAMENTO',
    })

    if (updateResponse.status !== 200) {
      errorRate.add(1)
    }

    sleep(1)

    // Test 5: DELETE /api/os/{id} - Delete OS (cleanup)
    const deleteResponse = http.del(`${BASE_URL}/api/os/${osId}`, null, {
      headers,
    })

    check(deleteResponse, {
      'delete OS status is 204': (r) => r.status === 204,
      'delete OS response time < 300ms': (r) => r.timings.duration < 300,
    })

    if (deleteResponse.status !== 204) {
      errorRate.add(1)
    }
  }

  sleep(2)
}

// Setup function (runs once before the test)
export function setup() {
  console.log('Starting OS flow performance test')
  console.log(`Base URL: ${BASE_URL}`)
  console.log(`Target: 500 VUs for 5 minutes`)
  console.log(`Threshold: p95 <= 300ms`)
}

// Teardown function (runs once after the test)
export function teardown(data) {
  console.log('OS flow performance test completed')
}
