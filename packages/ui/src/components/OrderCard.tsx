import { cn } from '../lib/utils'
import { Order } from './KanbanBoard'

interface OrderCardProps {
  order: Order
  className?: string
}

export function OrderCard({ order, className }: OrderCardProps) {
  const getPriorityColor = (priority: Order['priority']) => {
    switch (priority) {
      case 'URGENT':
        return 'border-red-500 bg-red-50'
      case 'HIGH':
        return 'border-orange-500 bg-orange-50'
      case 'MEDIUM':
        return 'border-yellow-500 bg-yellow-50'
      case 'LOW':
        return 'border-green-500 bg-green-50'
      default:
        return 'border-gray-300 bg-gray-50'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  return (
    <div
      className={cn(
        'p-4 rounded-lg border-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer',
        getPriorityColor(order.priority),
        className
      )}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-sm text-gray-900 truncate">
          {order.customerName}
        </h3>
        <span
          className={cn(
            'px-2 py-1 text-xs font-medium rounded-full',
            order.priority === 'URGENT' && 'bg-red-100 text-red-800',
            order.priority === 'HIGH' && 'bg-orange-100 text-orange-800',
            order.priority === 'MEDIUM' && 'bg-yellow-100 text-yellow-800',
            order.priority === 'LOW' && 'bg-green-100 text-green-800'
          )}
        >
          {order.priority}
        </span>
      </div>

      <div className="space-y-2">
        <div className="text-sm text-gray-600">
          <span className="font-medium">Aparelho:</span> {order.deviceModel}
        </div>

        <div className="text-sm text-gray-600">
          <span className="font-medium">Problema:</span>
          <p className="mt-1 text-gray-700 line-clamp-2">{order.problem}</p>
        </div>

        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>Criado: {formatDate(order.createdAt)}</span>
          <span>Entrega: {formatDate(order.estimatedDelivery)}</span>
        </div>
      </div>
    </div>
  )
}
