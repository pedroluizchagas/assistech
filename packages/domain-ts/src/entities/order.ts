import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

// Value Objects
export const CustomerNameSchema = z.string().min(2).max(100);
export const CustomerPhoneSchema = z.string().regex(/^\+?[\d\s\-\(\)]+$/);
export const CustomerEmailSchema = z.string().email();
export const DeviceModelSchema = z.string().min(1).max(50);
export const DeviceBrandSchema = z.string().min(1).max(30);
export const DeviceIMEISchema = z.string().regex(/^\d{15}$/);
export const ProblemDescriptionSchema = z.string().min(10).max(1000);
export const CostSchema = z.string().regex(/^\d+(\.\d{1,2})?$/);

export type CustomerName = z.infer<typeof CustomerNameSchema>;
export type CustomerPhone = z.infer<typeof CustomerPhoneSchema>;
export type CustomerEmail = z.infer<typeof CustomerEmailSchema>;
export type DeviceModel = z.infer<typeof DeviceModelSchema>;
export type DeviceBrand = z.infer<typeof DeviceBrandSchema>;
export type DeviceIMEI = z.infer<typeof DeviceIMEISchema>;
export type ProblemDescription = z.infer<typeof ProblemDescriptionSchema>;
export type Cost = z.infer<typeof CostSchema>;

// Enums
export enum OrderStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  WAITING_PARTS = 'WAITING_PARTS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export enum OrderPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

// Schema de validação para Order
export const OrderSchema = z.object({
  id: z.string().uuid(),
  tenantId: z.string().uuid(),
  customerName: CustomerNameSchema,
  customerPhone: CustomerPhoneSchema,
  customerEmail: CustomerEmailSchema,
  deviceModel: DeviceModelSchema,
  deviceBrand: DeviceBrandSchema,
  deviceIMEI: DeviceIMEISchema,
  problemDescription: ProblemDescriptionSchema,
  status: z.nativeEnum(OrderStatus),
  priority: z.nativeEnum(OrderPriority),
  technicianId: z.string().uuid().optional(),
  estimatedCost: CostSchema,
  finalCost: CostSchema.optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  completedAt: z.date().optional()
});

export type Order = z.infer<typeof OrderSchema>;

// Interface para repositório
export interface OrderRepository {
  create(order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order>;
  findById(id: string, tenantId: string): Promise<Order | null>;
  findByTenantId(tenantId: string, status?: OrderStatus, page?: number, limit?: number): Promise<{ orders: Order[]; total: number }>;
  update(id: string, tenantId: string, data: Partial<Omit<Order, 'id' | 'tenantId' | 'createdAt'>>): Promise<Order>;
  delete(id: string, tenantId: string): Promise<boolean>;
  findByStatus(tenantId: string, status: OrderStatus): Promise<Order[]>;
  findByTechnician(tenantId: string, technicianId: string): Promise<Order[]>;
}

// Factory para criar Order
export class OrderFactory {
  static create(data: {
    tenantId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    deviceModel: string;
    deviceBrand: string;
    deviceIMEI: string;
    problemDescription: string;
    priority: OrderPriority;
    estimatedCost: string;
  }): Order {
    const now = new Date();
    
    return {
      id: uuidv4(),
      tenantId: z.string().uuid().parse(data.tenantId),
      customerName: CustomerNameSchema.parse(data.customerName),
      customerPhone: CustomerPhoneSchema.parse(data.customerPhone),
      customerEmail: CustomerEmailSchema.parse(data.customerEmail),
      deviceModel: DeviceModelSchema.parse(data.deviceModel),
      deviceBrand: DeviceBrandSchema.parse(data.deviceBrand),
      deviceIMEI: DeviceIMEISchema.parse(data.deviceIMEI),
      problemDescription: ProblemDescriptionSchema.parse(data.problemDescription),
      status: OrderStatus.PENDING,
      priority: data.priority,
      estimatedCost: CostSchema.parse(data.estimatedCost),
      createdAt: now,
      updatedAt: now
    };
  }

  static fromExisting(data: Order): Order {
    return OrderSchema.parse(data);
  }
}

// Use Cases
export class CreateOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(data: {
    tenantId: string;
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    deviceModel: string;
    deviceBrand: string;
    deviceIMEI: string;
    problemDescription: string;
    priority: OrderPriority;
    estimatedCost: string;
  }): Promise<Order> {
    const order = OrderFactory.create(data);
    return await this.orderRepository.create(order);
  }
}

export class GetOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(id: string, tenantId: string): Promise<Order> {
    const order = await this.orderRepository.findById(id, tenantId);
    if (!order) {
      throw new Error('Ordem de serviço não encontrada');
    }
    return order;
  }
}

export class ListOrdersUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(tenantId: string, status?: OrderStatus, page: number = 1, limit: number = 10): Promise<{
    orders: Order[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const result = await this.orderRepository.findByTenantId(tenantId, status, page, limit);
    
    return {
      ...result,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit)
    };
  }
}

export class UpdateOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(id: string, tenantId: string, data: Partial<{
    status: OrderStatus;
    technicianId: string;
    finalCost: string;
    problemDescription: string;
  }>): Promise<Order> {
    const order = await this.orderRepository.findById(id, tenantId);
    if (!order) {
      throw new Error('Ordem de serviço não encontrada');
    }

    const updateData: Partial<Omit<Order, 'id' | 'tenantId' | 'createdAt'>> = {
      ...data,
      updatedAt: new Date()
    };

    // Se o status for COMPLETED, definir completedAt
    if (data.status === OrderStatus.COMPLETED) {
      updateData.completedAt = new Date();
    }

    return await this.orderRepository.update(id, tenantId, updateData);
  }
}

export class DeleteOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(id: string, tenantId: string): Promise<boolean> {
    const order = await this.orderRepository.findById(id, tenantId);
    if (!order) {
      throw new Error('Ordem de serviço não encontrada');
    }

    return await this.orderRepository.delete(id, tenantId);
  }
}

export class AssignTechnicianUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(orderId: string, tenantId: string, technicianId: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId, tenantId);
    if (!order) {
      throw new Error('Ordem de serviço não encontrada');
    }

    if (order.status === OrderStatus.COMPLETED || order.status === OrderStatus.CANCELLED) {
      throw new Error('Não é possível atribuir técnico a uma ordem finalizada');
    }

    return await this.orderRepository.update(orderId, tenantId, {
      technicianId,
      status: OrderStatus.IN_PROGRESS,
      updatedAt: new Date()
    });
  }
}

export class CompleteOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(orderId: string, tenantId: string, finalCost: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId, tenantId);
    if (!order) {
      throw new Error('Ordem de serviço não encontrada');
    }

    if (order.status === OrderStatus.COMPLETED) {
      throw new Error('Ordem já foi finalizada');
    }

    if (order.status === OrderStatus.CANCELLED) {
      throw new Error('Não é possível finalizar uma ordem cancelada');
    }

    return await this.orderRepository.update(orderId, tenantId, {
      status: OrderStatus.COMPLETED,
      finalCost: CostSchema.parse(finalCost),
      completedAt: new Date(),
      updatedAt: new Date()
    });
  }
}

export class CancelOrderUseCase {
  constructor(private orderRepository: OrderRepository) {}

  async execute(orderId: string, tenantId: string): Promise<Order> {
    const order = await this.orderRepository.findById(orderId, tenantId);
    if (!order) {
      throw new Error('Ordem de serviço não encontrada');
    }

    if (order.status === OrderStatus.COMPLETED) {
      throw new Error('Não é possível cancelar uma ordem finalizada');
    }

    if (order.status === OrderStatus.CANCELLED) {
      throw new Error('Ordem já foi cancelada');
    }

    return await this.orderRepository.update(orderId, tenantId, {
      status: OrderStatus.CANCELLED,
      updatedAt: new Date()
    });
  }
} 