describe('Production Smoke Tests', () => {
  beforeEach(() => {
    // Visit the production site
    cy.visit('/')
  })

  it('should load the homepage successfully', () => {
    // Check if page loads
    cy.get('body').should('be.visible')

    // Check for main navigation
    cy.get('[data-testid="sidebar"]').should('be.visible')

    // Check for logo
    cy.get('[data-testid="logo"]').should('be.visible')

    // Check for main content area
    cy.get('main').should('be.visible')
  })

  it('should have working navigation', () => {
    // Test navigation to OS page
    cy.get('[data-testid="nav-os"]').click()
    cy.url().should('include', '/os')
    cy.get('[data-testid="os-list"]').should('be.visible')

    // Test navigation to Inventory page
    cy.get('[data-testid="nav-inventory"]').click()
    cy.url().should('include', '/inventory')
    cy.get('[data-testid="inventory-list"]').should('be.visible')

    // Test navigation to Dashboard
    cy.get('[data-testid="nav-dashboard"]').click()
    cy.url().should('include', '/dashboard')
    cy.get('[data-testid="dashboard-stats"]').should('be.visible')
  })

  it('should handle authentication flow', () => {
    // Test login page accessibility
    cy.visit('/login')
    cy.get('[data-testid="login-form"]').should('be.visible')

    // Test form validation
    cy.get('[data-testid="login-submit"]').click()
    cy.get('[data-testid="email-error"]').should('be.visible')

    // Test with valid credentials (mock)
    cy.get('[data-testid="email-input"]').type('test@example.com')
    cy.get('[data-testid="password-input"]').type('password123')
    cy.get('[data-testid="login-submit"]').click()

    // Should redirect to dashboard after login
    cy.url().should('include', '/dashboard')
  })

  it('should display OS list correctly', () => {
    cy.visit('/os')

    // Check if OS list loads
    cy.get('[data-testid="os-list"]').should('be.visible')

    // Check for OS table
    cy.get('[data-testid="os-table"]').should('be.visible')

    // Check for pagination
    cy.get('[data-testid="pagination"]').should('be.visible')

    // Test OS creation button
    cy.get('[data-testid="create-os-btn"]')
      .should('be.visible')
      .and('be.enabled')
  })

  it('should display inventory correctly', () => {
    cy.visit('/inventory')

    // Check if inventory list loads
    cy.get('[data-testid="inventory-list"]').should('be.visible')

    // Check for inventory table
    cy.get('[data-testid="inventory-table"]').should('be.visible')

    // Check for stock alerts
    cy.get('[data-testid="stock-alerts"]').should('be.visible')

    // Test inventory creation button
    cy.get('[data-testid="create-inventory-btn"]')
      .should('be.visible')
      .and('be.enabled')
  })

  it('should display dashboard correctly', () => {
    cy.visit('/dashboard')

    // Check if dashboard loads
    cy.get('[data-testid="dashboard-stats"]').should('be.visible')

    // Check for key metrics
    cy.get('[data-testid="total-os"]').should('be.visible')
    cy.get('[data-testid="pending-os"]').should('be.visible')
    cy.get('[data-testid="completed-os"]').should('be.visible')
    cy.get('[data-testid="revenue"]').should('be.visible')

    // Check for charts
    cy.get('[data-testid="os-chart"]').should('be.visible')
    cy.get('[data-testid="revenue-chart"]').should('be.visible')
  })

  it('should handle error states gracefully', () => {
    // Test 404 page
    cy.visit('/non-existent-page')
    cy.get('[data-testid="error-404"]').should('be.visible')

    // Test error boundary
    cy.visit('/error-test')
    cy.get('[data-testid="error-boundary"]').should('be.visible')
  })

  it('should be responsive on mobile', () => {
    // Test mobile viewport
    cy.viewport('iphone-x')

    // Check if sidebar collapses
    cy.get('[data-testid="sidebar"]').should('not.be.visible')

    // Check if mobile menu works
    cy.get('[data-testid="mobile-menu-btn"]').click()
    cy.get('[data-testid="mobile-menu"]').should('be.visible')

    // Test navigation in mobile
    cy.get('[data-testid="mobile-nav-os"]').click()
    cy.url().should('include', '/os')
  })

  it('should have proper loading states', () => {
    // Test loading states
    cy.visit('/os')

    // Check for loading skeleton
    cy.get('[data-testid="loading-skeleton"]').should('be.visible')

    // Wait for content to load
    cy.get('[data-testid="os-list"]').should('be.visible')
    cy.get('[data-testid="loading-skeleton"]').should('not.exist')
  })

  it('should handle API errors gracefully', () => {
    // Intercept API calls and return errors
    cy.intercept('GET', '/api/os', { statusCode: 500 }).as('osError')

    cy.visit('/os')
    cy.wait('@osError')

    // Check for error message
    cy.get('[data-testid="error-message"]').should('be.visible')

    // Check for retry button
    cy.get('[data-testid="retry-btn"]').should('be.visible').and('be.enabled')
  })

  it('should have proper accessibility', () => {
    // Test keyboard navigation
    cy.get('body').tab()
    cy.focused().should('exist')

    // Test ARIA labels
    cy.get('[aria-label]').should('exist')

    // Test focus management
    cy.get('[data-testid="create-os-btn"]').focus()
    cy.focused().should('have.attr', 'data-testid', 'create-os-btn')
  })

  it('should have proper performance', () => {
    // Test page load performance
    cy.visit('/', {
      onBeforeLoad: (win) => {
        win.performance.mark('start-loading')
      },
    })

    cy.window().then((win) => {
      win.performance.mark('end-loading')
      win.performance.measure('page-load', 'start-loading', 'end-loading')

      const measure = win.performance.getEntriesByName('page-load')[0]
      expect(measure.duration).to.be.lessThan(3000) // 3 seconds max
    })
  })

  it('should handle offline state', () => {
    // Simulate offline state
    cy.window().then((win) => {
      cy.stub(win.navigator, 'onLine').value(false)
    })

    cy.visit('/')

    // Check for offline indicator
    cy.get('[data-testid="offline-indicator"]').should('be.visible')
  })

  it('should have proper SEO meta tags', () => {
    cy.visit('/')

    // Check for essential meta tags
    cy.get('head').within(() => {
      cy.get('meta[name="description"]').should('exist')
      cy.get('meta[name="viewport"]').should('exist')
      cy.get('title').should('exist')
    })
  })

  it('should handle browser back/forward', () => {
    // Navigate to different pages
    cy.visit('/os')
    cy.visit('/inventory')
    cy.visit('/dashboard')

    // Test browser back
    cy.go('back')
    cy.url().should('include', '/inventory')

    // Test browser forward
    cy.go('forward')
    cy.url().should('include', '/dashboard')
  })

  it('should handle form submissions correctly', () => {
    cy.visit('/os/new')

    // Fill out OS form
    cy.get('[data-testid="customer-name"]').type('João Silva')
    cy.get('[data-testid="customer-phone"]').type('11999999999')
    cy.get('[data-testid="device-model"]').type('iPhone 13')
    cy.get('[data-testid="problem-description"]').type('Tela quebrada')

    // Submit form
    cy.get('[data-testid="submit-os"]').click()

    // Should redirect to OS list
    cy.url().should('include', '/os')

    // Should show success message
    cy.get('[data-testid="success-message"]').should('be.visible')
  })

  it('should handle data filtering and search', () => {
    cy.visit('/os')

    // Test search functionality
    cy.get('[data-testid="search-input"]').type('iPhone')
    cy.get('[data-testid="search-btn"]').click()

    // Should filter results
    cy.get('[data-testid="os-table"]').should('contain', 'iPhone')

    // Test filter by status
    cy.get('[data-testid="status-filter"]').select('PENDENTE')
    cy.get('[data-testid="apply-filter"]').click()

    // Should show filtered results
    cy.get('[data-testid="os-table"]').should('contain', 'PENDENTE')
  })

  it('should handle real-time updates', () => {
    cy.visit('/os')

    // Mock WebSocket connection
    cy.window().then((win) => {
      cy.stub(win, 'WebSocket').returns({
        send: cy.stub(),
        close: cy.stub(),
        readyState: 1,
      })
    })

    // Check for real-time indicators
    cy.get('[data-testid="realtime-indicator"]').should('be.visible')
  })

  it('should handle print functionality', () => {
    cy.visit('/os/1')

    // Test print button
    cy.get('[data-testid="print-os"]').click()

    // Should open print dialog (mocked)
    cy.window().then((win) => {
      cy.stub(win, 'print').as('printStub')
    })

    cy.get('@printStub').should('have.been.called')
  })

  it('should handle export functionality', () => {
    cy.visit('/os')

    // Test export to PDF
    cy.get('[data-testid="export-pdf"]').click()

    // Should trigger download
    cy.window().then((win) => {
      cy.stub(win, 'open').as('downloadStub')
    })

    cy.get('@downloadStub').should('have.been.called')
  })

  it('should handle notifications', () => {
    cy.visit('/')

    // Mock notification permission
    cy.window().then((win) => {
      cy.stub(win.Notification, 'requestPermission').resolves('granted')
    })

    // Test notification settings
    cy.get('[data-testid="notification-settings"]').click()
    cy.get('[data-testid="enable-notifications"]').click()

    // Should show success message
    cy.get('[data-testid="notification-success"]').should('be.visible')
  })

  it('should handle theme switching', () => {
    cy.visit('/')

    // Test theme toggle
    cy.get('[data-testid="theme-toggle"]').click()

    // Should change theme
    cy.get('html').should('have.class', 'dark')

    // Toggle back
    cy.get('[data-testid="theme-toggle"]').click()
    cy.get('html').should('not.have.class', 'dark')
  })

  it('should handle language switching', () => {
    cy.visit('/')

    // Test language selector
    cy.get('[data-testid="language-selector"]').click()
    cy.get('[data-testid="language-en"]').click()

    // Should change language
    cy.get('[data-testid="nav-os"]').should('contain', 'Orders')
  })

  it('should handle data refresh', () => {
    cy.visit('/os')

    // Test refresh button
    cy.get('[data-testid="refresh-btn"]').click()

    // Should reload data
    cy.get('[data-testid="loading-skeleton"]').should('be.visible')
    cy.get('[data-testid="os-list"]').should('be.visible')
  })

  it('should handle bulk operations', () => {
    cy.visit('/os')

    // Select multiple OS
    cy.get('[data-testid="os-checkbox"]').first().click()
    cy.get('[data-testid="os-checkbox"]').eq(1).click()

    // Test bulk actions
    cy.get('[data-testid="bulk-actions"]').should('be.visible')
    cy.get('[data-testid="bulk-delete"]').click()

    // Should show confirmation dialog
    cy.get('[data-testid="confirm-dialog"]').should('be.visible')
  })

  it('should handle keyboard shortcuts', () => {
    cy.visit('/')

    // Test keyboard shortcuts
    cy.get('body').type('{ctrl}n') // New OS
    cy.url().should('include', '/os/new')

    cy.get('body').type('{ctrl}s') // Search
    cy.get('[data-testid="search-input"]').should('be.focused')
  })

  it('should handle data validation', () => {
    cy.visit('/os/new')

    // Test form validation
    cy.get('[data-testid="submit-os"]').click()

    // Should show validation errors
    cy.get('[data-testid="validation-error"]').should('be.visible')

    // Fill required fields
    cy.get('[data-testid="customer-name"]').type('Test Customer')
    cy.get('[data-testid="customer-phone"]').type('11999999999')

    // Should clear validation errors
    cy.get('[data-testid="validation-error"]').should('not.exist')
  })

  it('should handle concurrent user sessions', () => {
    // Test multiple tabs
    cy.visit('/os')
    cy.window().then((win) => {
      win.open('/os', '_blank')
    })

    // Both tabs should work independently
    cy.get('[data-testid="os-list"]').should('be.visible')
  })

  it('should handle session timeout', () => {
    // Mock session timeout
    cy.window().then((win) => {
      cy.stub(win, 'setTimeout').callsFake((fn) => {
        fn()
        return 1
      })
    })

    cy.visit('/')

    // Should show session timeout dialog
    cy.get('[data-testid="session-timeout"]').should('be.visible')
  })

  it('should handle data synchronization', () => {
    cy.visit('/os')

    // Mock network interruption
    cy.intercept('GET', '/api/os', { forceNetworkError: true }).as(
      'networkError'
    )

    // Should show offline indicator
    cy.get('[data-testid="offline-indicator"]').should('be.visible')

    // Restore network
    cy.intercept('GET', '/api/os', { fixture: 'os-list.json' }).as('osList')

    // Should sync data when back online
    cy.get('[data-testid="sync-btn"]').click()
    cy.get('[data-testid="os-list"]').should('be.visible')
  })
})
