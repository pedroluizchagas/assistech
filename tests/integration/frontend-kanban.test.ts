import { test, expect } from '@playwright/test';

test.describe('Frontend Kanban - E2E', () => {
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

  test('should load Kanban board with orders', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for the page to load
    await page.waitForSelector('[data-testid="kanban-board"]');
    
    // Check if columns are rendered
    const columns = await page.locator('[data-testid="kanban-column"]').count();
    expect(columns).toBe(4); // Criada, Em reparo, Pronta, Entregue
    
    // Check column titles
    await expect(page.locator('text=Criada')).toBeVisible();
    await expect(page.locator('text=Em reparo')).toBeVisible();
    await expect(page.locator('text=Pronta')).toBeVisible();
    await expect(page.locator('text=Entregue')).toBeVisible();
  });

  test('should display order cards with correct information', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for orders to load
    await page.waitForSelector('[data-testid="order-card"]');
    
    // Check if order cards are displayed
    const orderCards = await page.locator('[data-testid="order-card"]').count();
    expect(orderCards).toBeGreaterThan(0);
    
    // Check order card content
    const firstCard = page.locator('[data-testid="order-card"]').first();
    await expect(firstCard.locator('[data-testid="customer-name"]')).toBeVisible();
    await expect(firstCard.locator('[data-testid="device-model"]')).toBeVisible();
    await expect(firstCard.locator('[data-testid="priority-badge"]')).toBeVisible();
  });

  test('should handle drag and drop between columns', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for orders to load
    await page.waitForSelector('[data-testid="order-card"]');
    
    // Find an order in the first column
    const orderCard = page.locator('[data-testid="order-card"]').first();
    const targetColumn = page.locator('[data-testid="kanban-column"]').nth(1); // Em reparo
    
    // Perform drag and drop
    await orderCard.dragTo(targetColumn);
    
    // Wait for the status update
    await page.waitForTimeout(1000);
    
    // Verify the order moved to the target column
    const movedOrder = targetColumn.locator('[data-testid="order-card"]');
    await expect(movedOrder).toBeVisible();
  });

  test('should show priority colors correctly', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for orders to load
    await page.waitForSelector('[data-testid="order-card"]');
    
    // Check priority colors
    const urgentCard = page.locator('[data-testid="order-card"]').filter({ hasText: 'URGENT' });
    const highCard = page.locator('[data-testid="order-card"]').filter({ hasText: 'HIGH' });
    const mediumCard = page.locator('[data-testid="order-card"]').filter({ hasText: 'MEDIUM' });
    const lowCard = page.locator('[data-testid="order-card"]').filter({ hasText: 'LOW' });
    
    // Check if priority badges are visible
    if (await urgentCard.count() > 0) {
      await expect(urgentCard.locator('[data-testid="priority-badge"]')).toHaveClass(/bg-red-100/);
    }
    
    if (await highCard.count() > 0) {
      await expect(highCard.locator('[data-testid="priority-badge"]')).toHaveClass(/bg-orange-100/);
    }
    
    if (await mediumCard.count() > 0) {
      await expect(mediumCard.locator('[data-testid="priority-badge"]')).toHaveClass(/bg-yellow-100/);
    }
    
    if (await lowCard.count() > 0) {
      await expect(lowCard.locator('[data-testid="priority-badge"]')).toHaveClass(/bg-green-100/);
    }
  });

  test('should handle empty columns gracefully', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for the board to load
    await page.waitForSelector('[data-testid="kanban-board"]');
    
    // Check if empty state messages are displayed
    const emptyMessages = page.locator('text=Nenhuma ordem de serviço');
    const emptyCount = await emptyMessages.count();
    
    // At least one column should be empty
    expect(emptyCount).toBeGreaterThan(0);
  });

  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for the board to load
    await page.waitForSelector('[data-testid="kanban-board"]');
    
    // Check if the layout adapts to mobile
    const board = page.locator('[data-testid="kanban-board"]');
    await expect(board).toBeVisible();
    
    // On mobile, columns should stack vertically
    const columns = page.locator('[data-testid="kanban-column"]');
    await expect(columns.first()).toBeVisible();
  });

  test('should handle loading states', async ({ page }) => {
    // Mock slow network
    await page.route('**/api/orders', route => 
      route.fulfill({ 
        status: 200, 
        body: JSON.stringify([]),
        delay: 2000 
      })
    );
    
    await page.goto(`${frontendUrl}/kanban`);
    
    // Check if loading state is shown
    const loadingIndicator = page.locator('[data-testid="loading-indicator"]');
    await expect(loadingIndicator).toBeVisible();
    
    // Wait for loading to complete
    await page.waitForSelector('[data-testid="kanban-board"]');
    await expect(loadingIndicator).not.toBeVisible();
  });

  test('should handle error states', async ({ page }) => {
    // Mock API error
    await page.route('**/api/orders', route => 
      route.fulfill({ 
        status: 500, 
        body: JSON.stringify({ error: 'Internal Server Error' })
      })
    );
    
    await page.goto(`${frontendUrl}/kanban`);
    
    // Check if error state is shown
    const errorMessage = page.locator('[data-testid="error-message"]');
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Erro ao carregar');
  });

  test('should update order status via API', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for orders to load
    await page.waitForSelector('[data-testid="order-card"]');
    
    // Mock API call for status update
    let apiCallCount = 0;
    await page.route('**/api/orders/*/status', route => {
      apiCallCount++;
      route.fulfill({ 
        status: 200, 
        body: JSON.stringify({ success: true })
      });
    });
    
    // Perform drag and drop
    const orderCard = page.locator('[data-testid="order-card"]').first();
    const targetColumn = page.locator('[data-testid="kanban-column"]').nth(1);
    
    await orderCard.dragTo(targetColumn);
    
    // Wait for API call
    await page.waitForTimeout(1000);
    
    // Verify API was called
    expect(apiCallCount).toBe(1);
  });

  test('should show optimistic updates', async ({ page }) => {
    await page.goto(`${frontendUrl}/kanban`);
    
    // Wait for orders to load
    await page.waitForSelector('[data-testid="order-card"]');
    
    // Mock slow API response
    await page.route('**/api/orders/*/status', route => 
      route.fulfill({ 
        status: 200, 
        body: JSON.stringify({ success: true }),
        delay: 1000 
      })
    );
    
    // Perform drag and drop
    const orderCard = page.locator('[data-testid="order-card"]').first();
    const targetColumn = page.locator('[data-testid="kanban-column"]').nth(1);
    
    await orderCard.dragTo(targetColumn);
    
    // Check if order appears in target column immediately (optimistic update)
    const movedOrder = targetColumn.locator('[data-testid="order-card"]');
    await expect(movedOrder).toBeVisible();
  });
}); 