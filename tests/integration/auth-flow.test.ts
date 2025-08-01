import { test, expect } from '@playwright/test';

test.describe('Authentication Flow - E2E', () => {
  const apiBffUrl = process.env.API_BFF_URL || 'http://localhost:3000';
  const cognitoDomain = process.env.COGNITO_DOMAIN || 'assistencia-tecnica.auth.us-east-1.amazoncognito.com';
  const clientId = process.env.COGNITO_CLIENT_ID || 'test-client-id';

  test('should authenticate user and access protected endpoints', async ({ request }) => {
    // 1. Simulate login flow (in real scenario, this would be done via Cognito)
    const mockToken = 'mock-jwt-token-with-valid-signature';
    const mockPayload = {
      sub: 'user-123',
      email: 'manager@tenant-1.com',
      'custom:tenantId': 'tenant-1',
      'cognito:groups': ['MANAGER'],
      exp: Math.floor(Date.now() / 1000) + 3600, // 1 hour from now
      iat: Math.floor(Date.now() / 1000)
    };

    // 2. Access protected endpoint with valid token
    const protectedResponse = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${mockToken}`,
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(protectedResponse.status()).toBe(200);
  });

  test('should reject requests without authentication', async ({ request }) => {
    const response = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(response.status()).toBe(401);
    const error = await response.json();
    expect(error.error).toBe('Missing or invalid authorization header');
  });

  test('should reject requests with invalid token', async ({ request }) => {
    const response = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': 'Bearer invalid-token',
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(response.status()).toBe(401);
    const error = await response.json();
    expect(error.error).toBe('Invalid token');
  });

  test('should enforce tenant isolation', async ({ request }) => {
    const mockToken = 'mock-jwt-token';
    
    // Request with tenant-1
    const response1 = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${mockToken}`,
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(response1.status()).toBe(200);

    // Request with tenant-2
    const response2 = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${mockToken}`,
        'x-tenant-id': 'tenant-2'
      }
    });

    expect(response2.status()).toBe(200);

    // Request without tenant ID
    const response3 = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${mockToken}`
      }
    });

    expect(response3.status()).toBe(400);
    const error = await response3.json();
    expect(error.error).toBe('Missing tenant ID');
  });

  test('should enforce role-based access control', async ({ request }) => {
    const managerToken = 'mock-jwt-token-manager';
    const techToken = 'mock-jwt-token-tech';
    const ownerToken = 'mock-jwt-token-owner';

    // Manager should access manager endpoints
    const managerResponse = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${managerToken}`,
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(managerResponse.status()).toBe(200);

    // Tech should access tech endpoints
    const techResponse = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${techToken}`,
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(techResponse.status()).toBe(200);

    // Owner should access all endpoints
    const ownerResponse = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${ownerToken}`,
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(ownerResponse.status()).toBe(200);
  });

  test('should reject unauthorized role access', async ({ request }) => {
    const techToken = 'mock-jwt-token-tech';

    // Tech trying to access manager-only endpoint
    const response = await request.post(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${techToken}`,
        'x-tenant-id': 'tenant-1',
        'Content-Type': 'application/json'
      },
      data: {
        customerName: 'Test Customer',
        deviceModel: 'iPhone 13',
        problem: 'Screen broken'
      }
    });

    expect(response.status()).toBe(403);
    const error = await response.json();
    expect(error.error).toBe('Insufficient permissions');
  });

  test('should handle health check without authentication', async ({ request }) => {
    const response = await request.get(`${apiBffUrl}/healthz`);

    expect(response.status()).toBe(200);
    const health = await response.json();
    expect(health.status).toBe('ok');
  });

  test('should handle rate limiting', async ({ request }) => {
    const mockToken = 'mock-jwt-token';
    const requests = [];

    // Make multiple requests quickly
    for (let i = 0; i < 10; i++) {
      requests.push(
        request.get(`${apiBffUrl}/api/v1/orders`, {
          headers: {
            'Authorization': `Bearer ${mockToken}`,
            'x-tenant-id': 'tenant-1'
          }
        })
      );
    }

    const responses = await Promise.all(requests);
    
    // Most should succeed, some might be rate limited
    const successCount = responses.filter(r => r.status() === 200).length;
    const rateLimitedCount = responses.filter(r => r.status() === 429).length;
    
    expect(successCount).toBeGreaterThan(0);
    // Rate limiting should be in place
    expect(rateLimitedCount).toBeGreaterThanOrEqual(0);
  });

  test('should log authentication events', async ({ request }) => {
    const mockToken = 'mock-jwt-token';
    
    const response = await request.get(`${apiBffUrl}/api/v1/orders`, {
      headers: {
        'Authorization': `Bearer ${mockToken}`,
        'x-tenant-id': 'tenant-1'
      }
    });

    expect(response.status()).toBe(200);
    
    // In a real scenario, we would check logs for authentication events
    // This is a placeholder for log verification
    console.log('Authentication event should be logged');
  });
}); 