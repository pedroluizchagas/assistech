import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { cn } from '../lib/utils'

export interface Order {
  id: string
  customerName: string
  deviceModel: string
  problem: string
  status: 'CREATED' | 'IN_REPAIR' | 'READY' | 'DELIVERED'
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
  createdAt: string
  estimatedDelivery: string
}

interface KanbanColumn {
  id: string
  title: string
  status: Order['status']
  orders: Order[]
}

interface KanbanBoardProps {
  orders: Order[]
  onOrderStatusChange?: (orderId: string, newStatus: Order['status']) => void
  className?: string
}

import { OrderCard } from './OrderCard'

export function KanbanBoard({
  orders,
  onOrderStatusChange,
  className,
}: KanbanBoardProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const columns: KanbanColumn[] = [
    {
      id: 'created',
      title: 'Criada',
      status: 'CREATED',
      orders: orders.filter((order) => order.status === 'CREATED'),
    },
    {
      id: 'in-repair',
      title: 'Em reparo',
      status: 'IN_REPAIR',
      orders: orders.filter((order) => order.status === 'IN_REPAIR'),
    },
    {
      id: 'ready',
      title: 'Pronta',
      status: 'READY',
      orders: orders.filter((order) => order.status === 'READY'),
    },
    {
      id: 'delivered',
      title: 'Entregue',
      status: 'DELIVERED',
      orders: orders.filter((order) => order.status === 'DELIVERED'),
    },
  ]

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (active.id !== over?.id) {
      const activeOrder = orders.find((order) => order.id === active.id)
      const targetColumn = columns.find((column) => column.id === over?.id)

      if (activeOrder && targetColumn && onOrderStatusChange) {
        onOrderStatusChange(activeOrder.id, targetColumn.status)
      }
    }
  }

  return (
    <div className={cn('w-full', className)}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {columns.map((column) => (
            <div key={column.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-700">{column.title}</h3>
                <span className="bg-gray-200 text-gray-600 px-2 py-1 rounded-full text-xs">
                  {column.orders.length}
                </span>
              </div>
              <SortableContext
                items={column.orders.map((order) => order.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="min-h-[200px]">
                  {column.orders.map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>
      </DndContext>
    </div>
  )
}
