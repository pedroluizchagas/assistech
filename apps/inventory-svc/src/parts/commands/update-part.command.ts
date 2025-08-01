import { ICommand } from '@nestjs/cqrs';

export class UpdatePartCommand implements ICommand {
  constructor(
    public readonly id: string,
    public readonly updateData: {
      name?: string;
      description?: string;
      sku?: string;
      brand?: string;
      model?: string;
      category?: string;
      price?: number;
      cost?: number;
      stock?: number;
      minStock?: number;
      maxStock?: number;
      location?: string;
      supplier?: string;
      isActive?: boolean;
    }
  ) {}
} 