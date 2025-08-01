import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

// Value Objects
export const TenantNameSchema = z.string().min(2).max(100);
export const TenantCNPJSchema = z.string().regex(/^\d{14}$/);
export const TenantEmailSchema = z.string().email();
export const TenantPhoneSchema = z.string().regex(/^\+?[\d\s\-\(\)]+$/);

export type TenantName = z.infer<typeof TenantNameSchema>;
export type TenantCNPJ = z.infer<typeof TenantCNPJSchema>;
export type TenantEmail = z.infer<typeof TenantEmailSchema>;
export type TenantPhone = z.infer<typeof TenantPhoneSchema>;

// Enums
export enum TenantStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED'
}

// Schema de validação para Tenant
export const TenantSchema = z.object({
  id: z.string().uuid(),
  name: TenantNameSchema,
  cnpj: TenantCNPJSchema,
  email: TenantEmailSchema,
  phone: TenantPhoneSchema,
  address: z.string().min(10).max(200),
  status: z.nativeEnum(TenantStatus),
  createdAt: z.date(),
  updatedAt: z.date()
});

export type Tenant = z.infer<typeof TenantSchema>;

// Interface para repositório
export interface TenantRepository {
  create(tenant: Omit<Tenant, 'id' | 'createdAt' | 'updatedAt'>): Promise<Tenant>;
  findById(id: string): Promise<Tenant | null>;
  findByCNPJ(cnpj: string): Promise<Tenant | null>;
  findByEmail(email: string): Promise<Tenant | null>;
  update(id: string, data: Partial<Omit<Tenant, 'id' | 'createdAt'>>): Promise<Tenant>;
  delete(id: string): Promise<boolean>;
  list(page: number, limit: number): Promise<{ tenants: Tenant[]; total: number }>;
}

// Factory para criar Tenant
export class TenantFactory {
  static create(data: {
    name: string;
    cnpj: string;
    email: string;
    phone: string;
    address: string;
  }): Tenant {
    const now = new Date();
    
    return {
      id: uuidv4(),
      name: TenantNameSchema.parse(data.name),
      cnpj: TenantCNPJSchema.parse(data.cnpj),
      email: TenantEmailSchema.parse(data.email),
      phone: TenantPhoneSchema.parse(data.phone),
      address: z.string().min(10).max(200).parse(data.address),
      status: TenantStatus.ACTIVE,
      createdAt: now,
      updatedAt: now
    };
  }

  static fromExisting(data: Tenant): Tenant {
    return TenantSchema.parse(data);
  }
}

// Use Cases
export class CreateTenantUseCase {
  constructor(private tenantRepository: TenantRepository) {}

  async execute(data: {
    name: string;
    cnpj: string;
    email: string;
    phone: string;
    address: string;
  }): Promise<Tenant> {
    // Verificar se CNPJ já existe
    const existingByCNPJ = await this.tenantRepository.findByCNPJ(data.cnpj);
    if (existingByCNPJ) {
      throw new Error('CNPJ já cadastrado');
    }

    // Verificar se email já existe
    const existingByEmail = await this.tenantRepository.findByEmail(data.email);
    if (existingByEmail) {
      throw new Error('Email já cadastrado');
    }

    const tenant = TenantFactory.create(data);
    return await this.tenantRepository.create(tenant);
  }
}

export class GetTenantUseCase {
  constructor(private tenantRepository: TenantRepository) {}

  async execute(id: string): Promise<Tenant> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) {
      throw new Error('Tenant não encontrado');
    }
    return tenant;
  }
}

export class UpdateTenantUseCase {
  constructor(private tenantRepository: TenantRepository) {}

  async execute(id: string, data: Partial<{
    name: string;
    cnpj: string;
    email: string;
    phone: string;
    address: string;
    status: TenantStatus;
  }>): Promise<Tenant> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) {
      throw new Error('Tenant não encontrado');
    }

    // Se estiver atualizando CNPJ, verificar se já existe
    if (data.cnpj && data.cnpj !== tenant.cnpj) {
      const existingByCNPJ = await this.tenantRepository.findByCNPJ(data.cnpj);
      if (existingByCNPJ) {
        throw new Error('CNPJ já cadastrado');
      }
    }

    // Se estiver atualizando email, verificar se já existe
    if (data.email && data.email !== tenant.email) {
      const existingByEmail = await this.tenantRepository.findByEmail(data.email);
      if (existingByEmail) {
        throw new Error('Email já cadastrado');
      }
    }

    return await this.tenantRepository.update(id, {
      ...data,
      updatedAt: new Date()
    });
  }
}

export class DeleteTenantUseCase {
  constructor(private tenantRepository: TenantRepository) {}

  async execute(id: string): Promise<boolean> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) {
      throw new Error('Tenant não encontrado');
    }

    return await this.tenantRepository.delete(id);
  }
}

export class ListTenantsUseCase {
  constructor(private tenantRepository: TenantRepository) {}

  async execute(page: number = 1, limit: number = 10): Promise<{
    tenants: Tenant[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const result = await this.tenantRepository.list(page, limit);
    
    return {
      ...result,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit)
    };
  }
} 