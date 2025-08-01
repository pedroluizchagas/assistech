import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { OSStatusBadge } from './components/OSStatusBadge'
import type { OSStatus } from './types'

// Mock do QueryClient para testes
const createTestQueryClient = () => new QueryClient({
  defaultOptions: {
    queries: { retry: false },
    mutations: { retry: false },
  },
})

const TestWrapper = ({ children }: { children: React.ReactNode }) => {
  const queryClient = createTestQueryClient()
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}

describe('OS Module', () => {
  describe('OSStatusBadge', () => {
    const statuses: OSStatus[] = ['PENDENTE', 'EM_ANDAMENTO', 'CONCLUÍDA', 'CANCELADA']

    statuses.forEach(status => {
      it(`should render ${status} status badge`, () => {
        render(
          <TestWrapper>
            <OSStatusBadge status={status} />
          </TestWrapper>
        )

        const badge = screen.getByText(
          status === 'PENDENTE' ? 'Pendente' :
          status === 'EM_ANDAMENTO' ? 'Em Andamento' :
          status === 'CONCLUÍDA' ? 'Concluída' : 'Cancelada'
        )
        
        expect(badge).toBeInTheDocument()
      })
    })

    it('should apply custom className', () => {
      const customClass = 'custom-class'
      render(
        <TestWrapper>
          <OSStatusBadge status="PENDENTE" className={customClass} />
        </TestWrapper>
      )

      const badge = screen.getByText('Pendente')
      expect(badge).toHaveClass(customClass)
    })
  })
}) 