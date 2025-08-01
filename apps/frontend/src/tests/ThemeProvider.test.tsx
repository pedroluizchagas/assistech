import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { ThemeProvider, useTheme } from '@/components/providers/ThemeProvider'

// Test component that uses the theme
function TestComponent() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme} data-testid="toggle">
        Toggle Theme
      </button>
    </div>
  )
}

describe('ThemeProvider', () => {
  it('should provide theme context', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )

    expect(screen.getByTestId('theme')).toHaveTextContent('light')
  })

  it('should toggle theme when button is clicked', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    )

    const toggleButton = screen.getByTestId('toggle')
    const themeDisplay = screen.getByTestId('theme')

    expect(themeDisplay).toHaveTextContent('light')
    
    fireEvent.click(toggleButton)
    
    expect(themeDisplay).toHaveTextContent('dark')
  })
}) 