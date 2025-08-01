import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '../lib/utils'
import { Order } from './KanbanBoard'
import { OrderCard } from './OrderCard'

interface KanbanColumnProps {
  id: string
  title: string
  orders: Order[]
  className?: string
}

export function KanbanColumn({
  id,
  title,
  orders,
  className,
}: KanbanColumnProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        'bg-gray-50 rounded-lg p-4 min-h-[200px]',
        isDragging && 'opacity-50',
        className
      )}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <span className="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
          {orders.length}
        </span>
      </div>

      <div className="space-y-3">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}

        {orders.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            Nenhuma ordem de serviço
          </div>
        )}
      </div>
    </div>
  )
}
