// Design System - Theme Configuration
// Assistência Técnica SaaS

export type Theme = 'light' | 'dark'
export type BrandColor = string // hex color

export interface ThemeConfig {
  theme: Theme
  brandColor: BrandColor
}

// Default brand color (blue)
const DEFAULT_BRAND_COLOR = '#0ea5e9'

// CSS Variables for light theme
const lightTheme = {
  '--background': '0 0% 100%',
  '--foreground': '222.2 84% 4.9%',
  '--card': '0 0% 100%',
  '--card-foreground': '222.2 84% 4.9%',
  '--popover': '0 0% 100%',
  '--popover-foreground': '222.2 84% 4.9%',
  '--primary': '199 89% 48%',
  '--primary-foreground': '210 40% 98%',
  '--secondary': '210 40% 96%',
  '--secondary-foreground': '222.2 84% 4.9%',
  '--muted': '210 40% 96%',
  '--muted-foreground': '215.4 16.3% 46.9%',
  '--accent': '210 40% 96%',
  '--accent-foreground': '222.2 84% 4.9%',
  '--destructive': '0 84.2% 60.2%',
  '--destructive-foreground': '210 40% 98%',
  '--border': '214.3 31.8% 91.4%',
  '--input': '214.3 31.8% 91.4%',
  '--ring': '199 89% 48%',
  '--radius': '8px',
  // Success colors
  '--success': '142 76% 36%',
  '--success-foreground': '210 40% 98%',
  '--success-50': '138 76% 97%',
  '--success-100': '141 84% 93%',
  '--success-200': '141 79% 85%',
  '--success-300': '142 77% 73%',
  '--success-400': '142 69% 58%',
  '--success-500': '142 76% 36%',
  '--success-600': '142 72% 29%',
  '--success-700': '142 69% 24%',
  '--success-800': '143 64% 24%',
  '--success-900': '144 61% 20%',
  // Warning colors
  '--warning': '38 92% 50%',
  '--warning-foreground': '222.2 84% 4.9%',
  '--warning-50': '54 100% 95%',
  '--warning-100': '48 96% 89%',
  '--warning-200': '48 96% 77%',
  '--warning-300': '45 93% 65%',
  '--warning-400': '42 90% 55%',
  '--warning-500': '38 92% 50%',
  '--warning-600': '32 95% 44%',
  '--warning-700': '26 96% 37%',
  '--warning-800': '23 95% 30%',
  '--warning-900': '22 92% 25%',
  // Error colors
  '--error': '0 84% 60%',
  '--error-foreground': '210 40% 98%',
  '--error-50': '0 86% 97%',
  '--error-100': '0 93% 94%',
  '--error-200': '0 96% 89%',
  '--error-300': '0 93% 81%',
  '--error-400': '0 90% 71%',
  '--error-500': '0 84% 60%',
  '--error-600': '0 72% 51%',
  '--error-700': '0 74% 42%',
  '--error-800': '0 70% 35%',
  '--error-900': '0 62% 30%',
} as const

// CSS Variables for dark theme
const darkTheme = {
  '--background': '222.2 84% 4.9%',
  '--foreground': '210 40% 98%',
  '--card': '222.2 84% 4.9%',
  '--card-foreground': '210 40% 98%',
  '--popover': '222.2 84% 4.9%',
  '--popover-foreground': '210 40% 98%',
  '--primary': '199 89% 48%',
  '--primary-foreground': '222.2 84% 4.9%',
  '--secondary': '217.2 32.6% 17.5%',
  '--secondary-foreground': '210 40% 98%',
  '--muted': '217.2 32.6% 17.5%',
  '--muted-foreground': '215 20.2% 65.1%',
  '--accent': '217.2 32.6% 17.5%',
  '--accent-foreground': '210 40% 98%',
  '--destructive': '0 62.8% 30.6%',
  '--destructive-foreground': '210 40% 98%',
  '--border': '217.2 32.6% 17.5%',
  '--input': '217.2 32.6% 17.5%',
  '--ring': '199 89% 48%',
  '--radius': '8px',
  // Success colors (dark)
  '--success': '142 76% 36%',
  '--success-foreground': '222.2 84% 4.9%',
  '--success-50': '144 61% 20%',
  '--success-100': '143 64% 24%',
  '--success-200': '142 69% 24%',
  '--success-300': '142 72% 29%',
  '--success-400': '142 76% 36%',
  '--success-500': '142 69% 58%',
  '--success-600': '142 77% 73%',
  '--success-700': '141 79% 85%',
  '--success-800': '141 84% 93%',
  '--success-900': '138 76% 97%',
  // Warning colors (dark)
  '--warning': '38 92% 50%',
  '--warning-foreground': '222.2 84% 4.9%',
  '--warning-50': '22 92% 25%',
  '--warning-100': '23 95% 30%',
  '--warning-200': '26 96% 37%',
  '--warning-300': '32 95% 44%',
  '--warning-400': '38 92% 50%',
  '--warning-500': '42 90% 55%',
  '--warning-600': '45 93% 65%',
  '--warning-700': '48 96% 77%',
  '--warning-800': '48 96% 89%',
  '--warning-900': '54 100% 95%',
  // Error colors (dark)
  '--error': '0 84% 60%',
  '--error-foreground': '222.2 84% 4.9%',
  '--error-50': '0 62% 30%',
  '--error-100': '0 70% 35%',
  '--error-200': '0 74% 42%',
  '--error-300': '0 72% 51%',
  '--error-400': '0 84% 60%',
  '--error-500': '0 90% 71%',
  '--error-600': '0 93% 81%',
  '--error-700': '0 96% 89%',
  '--error-800': '0 93% 94%',
  '--error-900': '0 86% 97%',
} as const

// Generate brand color shades
export function generateBrandShades(brandColor: string): Record<string, string> {
  // Simple shade generation - in production, use a proper color library
  const hex = brandColor.replace('#', '')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)

  const shades = {
    50: `hsl(${getHue(r, g, b)}, 100%, 97%)`,
    100: `hsl(${getHue(r, g, b)}, 100%, 93%)`,
    200: `hsl(${getHue(r, g, b)}, 100%, 85%)`,
    300: `hsl(${getHue(r, g, b)}, 100%, 73%)`,
    400: `hsl(${getHue(r, g, b)}, 100%, 58%)`,
    500: `hsl(${getHue(r, g, b)}, 100%, 48%)`,
    600: `hsl(${getHue(r, g, b)}, 100%, 39%)`,
    700: `hsl(${getHue(r, g, b)}, 100%, 31%)`,
    800: `hsl(${getHue(r, g, b)}, 100%, 25%)`,
    900: `hsl(${getHue(r, g, b)}, 100%, 20%)`,
    950: `hsl(${getHue(r, g, b)}, 100%, 15%)`,
  }

  return {
    '--primary': `${getHue(r, g, b)} 100% 48%`,
    '--primary-foreground': '210 40% 98%',
    '--primary-50': shades[50],
    '--primary-100': shades[100],
    '--primary-200': shades[200],
    '--primary-300': shades[300],
    '--primary-400': shades[400],
    '--primary-500': shades[500],
    '--primary-600': shades[600],
    '--primary-700': shades[700],
    '--primary-800': shades[800],
    '--primary-900': shades[900],
    '--primary-950': shades[950],
    '--ring': `${getHue(r, g, b)} 100% 48%`,
  }
}

function getHue(r: number, g: number, b: number): number {
  r /= 255
  g /= 255
  b /= 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0

  if (max === min) {
    h = 0
  } else {
    const d = max - min
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0)
        break
      case g:
        h = (b - r) / d + 2
        break
      case b:
        h = (r - g) / d + 4
        break
    }
    h /= 6
  }

  return Math.round(h * 360)
}

// Theme management
export class ThemeManager {
  private static instance: ThemeManager
  private currentTheme: Theme = 'light'
  private currentBrandColor: BrandColor = DEFAULT_BRAND_COLOR

  private constructor() {
    this.loadFromStorage()
    this.applyTheme()
  }

  static getInstance(): ThemeManager {
    if (!ThemeManager.instance) {
      ThemeManager.instance = new ThemeManager()
    }
    return ThemeManager.instance
  }

  private loadFromStorage(): void {
    if (typeof window === 'undefined') return

    const storedTheme = localStorage.getItem('theme') as Theme
    const storedBrandColor = localStorage.getItem('brandColor') as BrandColor

    if (storedTheme && (storedTheme === 'light' || storedTheme === 'dark')) {
      this.currentTheme = storedTheme
    }

    if (storedBrandColor) {
      this.currentBrandColor = storedBrandColor
    }
  }

  private saveToStorage(): void {
    if (typeof window === 'undefined') return

    localStorage.setItem('theme', this.currentTheme)
    localStorage.setItem('brandColor', this.currentBrandColor)
  }

  private applyTheme(): void {
    if (typeof window === 'undefined') return

    const root = document.documentElement
    const themeVars = this.currentTheme === 'light' ? lightTheme : darkTheme
    const brandShades = generateBrandShades(this.currentBrandColor)

    // Apply base theme
    Object.entries(themeVars).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })

    // Apply brand colors
    Object.entries(brandShades).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })

    // Apply theme class
    root.classList.remove('light', 'dark')
    root.classList.add(this.currentTheme)
  }

  getTheme(): Theme {
    return this.currentTheme
  }

  getBrandColor(): BrandColor {
    return this.currentBrandColor
  }

  toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light'
    this.saveToStorage()
    this.applyTheme()
  }

  setTheme(theme: Theme): void {
    this.currentTheme = theme
    this.saveToStorage()
    this.applyTheme()
  }

  setBrandColor(color: BrandColor): void {
    this.currentBrandColor = color
    this.saveToStorage()
    this.applyTheme()
  }

  getConfig(): ThemeConfig {
    return {
      theme: this.currentTheme,
      brandColor: this.currentBrandColor,
    }
  }
}

// Export singleton instance
export const themeManager = ThemeManager.getInstance()

// Utility functions
export function isDarkMode(): boolean {
  return themeManager.getTheme() === 'dark'
}

export function getBrandColor(): string {
  return themeManager.getBrandColor()
}

export function toggleTheme(): void {
  themeManager.toggleTheme()
}

export function setTheme(theme: Theme): void {
  themeManager.setTheme(theme)
}

export function setBrandColor(color: BrandColor): void {
  themeManager.setBrandColor(color)
} 