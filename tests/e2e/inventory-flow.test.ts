import { test, expect } from '@playwright/test'
import { TestcontainersEnvironment } from './testcontainers-environment'

test.describe('Inventory Service E2E', () => {
  let testEnv: TestcontainersEnvironment

  test.beforeAll(async () => {
    testEnv = new TestcontainersEnvironment()
    await testEnv.setup()
  })

  test.afterAll(async () => {
    await testEnv.teardown()
  })

  test('should create, update and delete parts with tenant isolation', async ({
    request,
  }) => {
    const tenantId = 'test_tenant_1'
    const baseUrl = process.env.INVENTORY_SVC_URL || 'http://localhost:3001'

    // 1. Create a new part
    const createPartResponse = await request.post(`${baseUrl}/parts`, {
      data: {
        tenantId,
        name: 'iPhone 14 Screen',
        description: 'Original Apple screen replacement',
        sku: 'IPH14-SCR-001',
        brand: 'Apple',
        model: 'iPhone 14',
        category: 'Screens',
        price: '299.99',
        cost: '150.00',
        stock: 10,
        minStock: 5,
        location: 'Shelf A1',
        supplier: 'Apple Supplier',
      },
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-id': tenantId,
      },
    })

    expect(createPartResponse.status()).toBe(201)
    const createdPart = await createPartResponse.json()
    expect(createdPart.name).toBe('iPhone 14 Screen')
    expect(createdPart.tenantId).toBe(tenantId)

    // 2. Get the created part
    const getPartResponse = await request.get(
      `${baseUrl}/parts/${createdPart.id}`,
      {
        headers: {
          'x-tenant-id': tenantId,
        },
      }
    )

    expect(getPartResponse.status()).toBe(200)
    const retrievedPart = await getPartResponse.json()
    expect(retrievedPart.id).toBe(createdPart.id)

    // 3. Update the part
    const updatePartResponse = await request.patch(
      `${baseUrl}/parts/${createdPart.id}`,
      {
        data: {
          stock: 15,
          price: '349.99',
        },
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': tenantId,
        },
      }
    )

    expect(updatePartResponse.status()).toBe(200)
    const updatedPart = await updatePartResponse.json()
    expect(updatedPart.stock).toBe(15)
    expect(updatedPart.price).toBe('349.99')

    // 4. Test tenant isolation - try to access from different tenant
    const crossTenantResponse = await request.get(
      `${baseUrl}/parts/${createdPart.id}`,
      {
        headers: {
          'x-tenant-id': 'different_tenant',
        },
      }
    )

    expect(crossTenantResponse.status()).toBe(404)

    // 5. List parts for tenant
    const listPartsResponse = await request.get(`${baseUrl}/parts`, {
      headers: {
        'x-tenant-id': tenantId,
      },
    })

    expect(listPartsResponse.status()).toBe(200)
    const partsList = await listPartsResponse.json()
    expect(partsList).toHaveLength(1)

    // 6. Delete the part
    const deletePartResponse = await request.delete(
      `${baseUrl}/parts/${createdPart.id}`,
      {
        headers: {
          'x-tenant-id': tenantId,
        },
      }
    )

    expect(deletePartResponse.status()).toBe(200)

    // 7. Verify part is deleted
    const getDeletedPartResponse = await request.get(
      `${baseUrl}/parts/${createdPart.id}`,
      {
        headers: {
          'x-tenant-id': tenantId,
        },
      }
    )

    expect(getDeletedPartResponse.status()).toBe(404)
  })

  test('should handle stock movements and alerts', async ({ request }) => {
    const tenantId = 'test_tenant_2'
    const baseUrl = process.env.INVENTORY_SVC_URL || 'http://localhost:3001'

    // 1. Create a part with low stock
    const createPartResponse = await request.post(`${baseUrl}/parts`, {
      data: {
        tenantId,
        name: 'Samsung Battery',
        description: 'Original Samsung battery',
        sku: 'SAMS-BAT-001',
        brand: 'Samsung',
        model: 'Galaxy S21',
        category: 'Batteries',
        price: '89.99',
        cost: '45.00',
        stock: 3, // Below minStock
        minStock: 5,
        location: 'Shelf B2',
        supplier: 'Samsung Supplier',
      },
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-id': tenantId,
      },
    })

    expect(createPartResponse.status()).toBe(201)
    const part = await createPartResponse.json()

    // 2. Check for low stock alerts
    const alertsResponse = await request.get(`${baseUrl}/stock/alerts`, {
      headers: {
        'x-tenant-id': tenantId,
      },
    })

    expect(alertsResponse.status()).toBe(200)
    const alerts = await alertsResponse.json()
    expect(alerts.some((alert: any) => alert.partId === part.id)).toBe(true)

    // 3. Add stock movement
    const stockMovementResponse = await request.post(
      `${baseUrl}/stock/movements`,
      {
        data: {
          tenantId,
          partId: part.id,
          type: 'IN',
          quantity: 10,
          reason: 'Restock from supplier',
        },
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': tenantId,
        },
      }
    )

    expect(stockMovementResponse.status()).toBe(201)

    // 4. Verify stock updated
    const updatedPartResponse = await request.get(
      `${baseUrl}/parts/${part.id}`,
      {
        headers: {
          'x-tenant-id': tenantId,
        },
      }
    )

    expect(updatedPartResponse.status()).toBe(200)
    const updatedPart = await updatedPartResponse.json()
    expect(updatedPart.stock).toBe(13) // 3 + 10
  })
})
