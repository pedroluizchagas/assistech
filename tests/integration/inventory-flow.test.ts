import { test, expect } from '@playwright/test';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

test.describe('Inventory Service - E2E Flow', () => {
  const baseUrl = process.env.INVENTORY_SERVICE_URL || 'http://localhost:3001';
  const authToken = process.env.TEST_AUTH_TOKEN;

  test.beforeAll(async () => {
    // Setup test database
    await prisma.part.deleteMany({
      where: { tenantId: 'test-tenant' }
    });
  });

  test.afterAll(async () => {
    // Cleanup test data
    await prisma.part.deleteMany({
      where: { tenantId: 'test-tenant' }
    });
    await prisma.$disconnect();
  });

  test('should create, read, update, and delete a part', async ({ request }) => {
    // 1. Create part
    const createResponse = await request.post(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant',
        'Content-Type': 'application/json'
      },
      data: {
        name: 'Test Part',
        sku: 'TEST001',
        category: 'Electronics',
        price: 100.0,
        cost: 80.0,
        stock: 10,
        minStock: 5,
        brand: 'Test Brand',
        model: 'Test Model',
        location: 'Shelf A1',
        supplier: 'Test Supplier'
      }
    });

    expect(createResponse.status()).toBe(201);
    const createdPart = await createResponse.json();
    expect(createdPart.name).toBe('Test Part');
    expect(createdPart.tenantId).toBe('test-tenant');

    const partId = createdPart.id;

    // 2. Read part
    const getResponse = await request.get(`${baseUrl}/api/v1/parts/${partId}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant'
      }
    });

    expect(getResponse.status()).toBe(200);
    const retrievedPart = await getResponse.json();
    expect(retrievedPart.id).toBe(partId);
    expect(retrievedPart.name).toBe('Test Part');

    // 3. Update part
    const updateResponse = await request.patch(`${baseUrl}/api/v1/parts/${partId}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant',
        'Content-Type': 'application/json'
      },
      data: {
        name: 'Updated Test Part',
        stock: 15,
        price: 120.0
      }
    });

    expect(updateResponse.status()).toBe(200);
    const updatedPart = await updateResponse.json();
    expect(updatedPart.name).toBe('Updated Test Part');
    expect(updatedPart.stock).toBe(15);
    expect(updatedPart.price).toBe(120.0);

    // 4. List parts
    const listResponse = await request.get(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant'
      }
    });

    expect(listResponse.status()).toBe(200);
    const parts = await listResponse.json();
    expect(Array.isArray(parts)).toBe(true);
    expect(parts.length).toBeGreaterThan(0);
    expect(parts.find(p => p.id === partId)).toBeDefined();

    // 5. Check stock low alerts
    const stockLowResponse = await request.get(`${baseUrl}/api/v1/parts/stock/low`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant'
      }
    });

    expect(stockLowResponse.status()).toBe(200);
    const stockLowAlerts = await stockLowResponse.json();
    expect(Array.isArray(stockLowAlerts)).toBe(true);

    // 6. Delete part
    const deleteResponse = await request.delete(`${baseUrl}/api/v1/parts/${partId}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant'
      }
    });

    expect(deleteResponse.status()).toBe(204);

    // 7. Verify deletion
    const getDeletedResponse = await request.get(`${baseUrl}/api/v1/parts/${partId}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant'
      }
    });

    expect(getDeletedResponse.status()).toBe(404);
  });

  test('should handle multi-tenant isolation', async ({ request }) => {
    const tenant1 = 'tenant-1';
    const tenant2 = 'tenant-2';

    // Create part for tenant 1
    const create1Response = await request.post(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': tenant1,
        'Content-Type': 'application/json'
      },
      data: {
        name: 'Tenant 1 Part',
        sku: 'T1P001',
        category: 'Electronics',
        price: 100.0,
        stock: 10
      }
    });

    expect(create1Response.status()).toBe(201);
    const part1 = await create1Response.json();

    // Create part for tenant 2
    const create2Response = await request.post(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': tenant2,
        'Content-Type': 'application/json'
      },
      data: {
        name: 'Tenant 2 Part',
        sku: 'T2P001',
        category: 'Electronics',
        price: 200.0,
        stock: 20
      }
    });

    expect(create2Response.status()).toBe(201);
    const part2 = await create2Response.json();

    // List parts for tenant 1
    const list1Response = await request.get(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': tenant1
      }
    });

    expect(list1Response.status()).toBe(200);
    const parts1 = await list1Response.json();
    expect(parts1.find(p => p.id === part1.id)).toBeDefined();
    expect(parts1.find(p => p.id === part2.id)).toBeUndefined();

    // List parts for tenant 2
    const list2Response = await request.get(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': tenant2
      }
    });

    expect(list2Response.status()).toBe(200);
    const parts2 = await list2Response.json();
    expect(parts2.find(p => p.id === part2.id)).toBeDefined();
    expect(parts2.find(p => p.id === part1.id)).toBeUndefined();

    // Cleanup
    await request.delete(`${baseUrl}/api/v1/parts/${part1.id}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': tenant1
      }
    });

    await request.delete(`${baseUrl}/api/v1/parts/${part2.id}`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': tenant2
      }
    });
  });

  test('should validate required fields', async ({ request }) => {
    const invalidPart = {
      name: '', // Invalid: empty name
      sku: 'TEST002',
      price: -10, // Invalid: negative price
      stock: 10
    };

    const response = await request.post(`${baseUrl}/api/v1/parts`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'x-tenant-id': 'test-tenant',
        'Content-Type': 'application/json'
      },
      data: invalidPart
    });

    expect(response.status()).toBe(400);
    const error = await response.json();
    expect(error.message).toContain('validation');
  });
}); 