import type { Meta, StoryObj } from '@storybook/react';
import { KanbanBoard, Order } from '../components/KanbanBoard';

const meta: Meta<typeof KanbanBoard> = {
  title: 'Components/KanbanBoard',
  component: KanbanBoard,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    onOrderStatusChange: { action: 'orderStatusChanged' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const mockOrders: Order[] = [
  {
    id: '1',
    customerName: 'João Silva',
    deviceModel: 'iPhone 13',
    problem: 'Tela quebrada, não liga',
    status: 'CREATED',
    priority: 'URGENT',
    createdAt: '2024-01-15T10:00:00Z',
    estimatedDelivery: '2024-01-20T18:00:00Z',
  },
  {
    id: '2',
    customerName: 'Maria Santos',
    deviceModel: 'Samsung Galaxy S21',
    problem: 'Bateria não carrega',
    status: 'IN_REPAIR',
    priority: 'HIGH',
    createdAt: '2024-01-14T14:30:00Z',
    estimatedDelivery: '2024-01-18T17:00:00Z',
  },
  {
    id: '3',
    customerName: 'Pedro Costa',
    deviceModel: 'iPhone 12',
    problem: 'Carregador não funciona',
    status: 'READY',
    priority: 'MEDIUM',
    createdAt: '2024-01-13T09:15:00Z',
    estimatedDelivery: '2024-01-17T16:00:00Z',
  },
  {
    id: '4',
    customerName: 'Ana Oliveira',
    deviceModel: 'Xiaomi Redmi Note 10',
    problem: 'Câmera traseira com defeito',
    status: 'DELIVERED',
    priority: 'LOW',
    createdAt: '2024-01-12T11:45:00Z',
    estimatedDelivery: '2024-01-16T15:30:00Z',
  },
  {
    id: '5',
    customerName: 'Carlos Ferreira',
    deviceModel: 'iPhone 14 Pro',
    problem: 'Botão de volume não responde',
    status: 'CREATED',
    priority: 'MEDIUM',
    createdAt: '2024-01-15T08:20:00Z',
    estimatedDelivery: '2024-01-22T19:00:00Z',
  },
];

export const Default: Story = {
  args: {
    orders: mockOrders,
  },
};

export const Empty: Story = {
  args: {
    orders: [],
  },
};

export const Loading: Story = {
  args: {
    orders: [],
  },
  parameters: {
    docs: {
      description: {
        story: 'Estado de carregamento quando não há dados',
      },
    },
  },
};

export const WithStatusChange: Story = {
  args: {
    orders: mockOrders,
    onOrderStatusChange: (orderId, newStatus) => {
      console.log(`Order ${orderId} status changed to ${newStatus}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Kanban com callback para mudança de status',
      },
    },
  },
};

export const HighPriority: Story = {
  args: {
    orders: mockOrders.filter(order => order.priority === 'HIGH' || order.priority === 'URGENT'),
  },
  parameters: {
    docs: {
      description: {
        story: 'Apenas ordens de alta prioridade',
      },
    },
  },
}; 