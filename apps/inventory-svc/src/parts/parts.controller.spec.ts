import { Test, TestingModule } from '@nestjs/testing';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { PartsController } from './parts.controller';
import { CreatePartCommand } from './commands/create-part.command';
import { UpdatePartCommand } from './commands/update-part.command';
import { DeletePartCommand } from './commands/delete-part.command';
import { GetPartQuery } from './queries/get-part.query';
import { ListPartsQuery } from './queries/list-parts.query';
import { GetStockLowQuery } from '../stock/queries/get-stock-low.query';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('PartsController', () => {
  let controller: PartsController;
  let commandBus: CommandBus;
  let queryBus: QueryBus;

  const mockCommandBus = {
    execute: jest.fn(),
  };

  const mockQueryBus = {
    execute: jest.fn(),
  };

  const mockPart = {
    id: 'part-123',
    tenantId: 'tenant-1',
    name: 'Test Part',
    sku: 'TEST001',
    category: 'Electronics',
    price: 100.0,
    cost: 80.0,
    stock: 10,
    minStock: 5,
    brand: 'Test Brand',
    model: 'Test Model',
    location: 'Shelf A1',
    supplier: 'Test Supplier',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PartsController],
      providers: [
        {
          provide: CommandBus,
          useValue: mockCommandBus,
        },
        {
          provide: QueryBus,
          useValue: mockQueryBus,
        },
      ],
    }).compile();

    controller = module.get<PartsController>(PartsController);
    commandBus = module.get<CommandBus>(CommandBus);
    queryBus = module.get<QueryBus>(QueryBus);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    const createPartDto: CreatePartDto = {
      name: 'Test Part',
      sku: 'TEST001',
      category: 'Electronics',
      price: 100.0,
      cost: 80.0,
      stock: 10,
      minStock: 5,
      brand: 'Test Brand',
      model: 'Test Model',
      location: 'Shelf A1',
      supplier: 'Test Supplier',
    };

    it('should create a part successfully', async () => {
      mockCommandBus.execute.mockResolvedValue(mockPart);

      const result = await controller.create(createPartDto);

      expect(commandBus.execute).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Test Part',
          sku: 'TEST001',
        })
      );
      expect(result).toEqual(mockPart);
    });

    it('should throw BadRequestException when validation fails', async () => {
      const invalidDto = { ...createPartDto, name: '' };
      mockCommandBus.execute.mockRejectedValue(new BadRequestException('Validation failed'));

      await expect(controller.create(invalidDto)).rejects.toThrow(BadRequestException);
    });

    it('should handle duplicate SKU error', async () => {
      mockCommandBus.execute.mockRejectedValue(new BadRequestException('SKU already exists'));

      await expect(controller.create(createPartDto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('findAll', () => {
    const mockQuery = { page: 1, limit: 10, category: 'Electronics' };
    const mockResponse = {
      parts: [mockPart],
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    };

    it('should return list of parts with pagination', async () => {
      mockQueryBus.execute.mockResolvedValue(mockResponse);

      const result = await controller.findAll(mockQuery);

      expect(queryBus.execute).toHaveBeenCalledWith(
        expect.objectContaining({
          page: 1,
          limit: 10,
          category: 'Electronics',
        })
      );
      expect(result).toEqual(mockResponse);
    });

    it('should handle empty results', async () => {
      const emptyResponse = { parts: [], total: 0, page: 1, limit: 10, totalPages: 0 };
      mockQueryBus.execute.mockResolvedValue(emptyResponse);

      const result = await controller.findAll(mockQuery);

      expect(result).toEqual(emptyResponse);
    });

    it('should handle query errors', async () => {
      mockQueryBus.execute.mockRejectedValue(new Error('Database error'));

      await expect(controller.findAll(mockQuery)).rejects.toThrow('Database error');
    });
  });

  describe('findOne', () => {
    const partId = 'part-123';

    it('should return a specific part', async () => {
      mockQueryBus.execute.mockResolvedValue(mockPart);

      const result = await controller.findOne(partId);

      expect(queryBus.execute).toHaveBeenCalledWith(
        expect.objectContaining({ id: partId })
      );
      expect(result).toEqual(mockPart);
    });

    it('should throw NotFoundException when part not found', async () => {
      mockQueryBus.execute.mockRejectedValue(new NotFoundException('Part not found'));

      await expect(controller.findOne('non-existent')).rejects.toThrow(NotFoundException);
    });

    it('should handle invalid UUID format', async () => {
      mockQueryBus.execute.mockRejectedValue(new BadRequestException('Invalid UUID'));

      await expect(controller.findOne('invalid-uuid')).rejects.toThrow(BadRequestException);
    });
  });

  describe('update', () => {
    const partId = 'part-123';
    const updatePartDto: UpdatePartDto = {
      name: 'Updated Test Part',
      stock: 15,
      price: 120.0,
    };

    it('should update a part successfully', async () => {
      const updatedPart = { ...mockPart, ...updatePartDto };
      mockCommandBus.execute.mockResolvedValue(updatedPart);

      const result = await controller.update(partId, updatePartDto);

      expect(commandBus.execute).toHaveBeenCalledWith(
        expect.objectContaining({
          id: partId,
          name: 'Updated Test Part',
          stock: 15,
          price: 120.0,
        })
      );
      expect(result).toEqual(updatedPart);
    });

    it('should throw NotFoundException when part not found', async () => {
      mockCommandBus.execute.mockRejectedValue(new NotFoundException('Part not found'));

      await expect(controller.update('non-existent', updatePartDto)).rejects.toThrow(NotFoundException);
    });

    it('should handle validation errors during update', async () => {
      const invalidDto = { ...updatePartDto, price: -10 };
      mockCommandBus.execute.mockRejectedValue(new BadRequestException('Invalid price'));

      await expect(controller.update(partId, invalidDto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('remove', () => {
    const partId = 'part-123';

    it('should delete a part successfully', async () => {
      mockCommandBus.execute.mockResolvedValue(undefined);

      const result = await controller.remove(partId);

      expect(commandBus.execute).toHaveBeenCalledWith(
        expect.objectContaining({ id: partId })
      );
      expect(result).toBeUndefined();
    });

    it('should throw NotFoundException when part not found', async () => {
      mockCommandBus.execute.mockRejectedValue(new NotFoundException('Part not found'));

      await expect(controller.remove('non-existent')).rejects.toThrow(NotFoundException);
    });

    it('should handle deletion of part with active stock', async () => {
      mockCommandBus.execute.mockRejectedValue(new BadRequestException('Cannot delete part with active stock'));

      await expect(controller.remove(partId)).rejects.toThrow(BadRequestException);
    });
  });

  describe('getStockLow', () => {
    const mockAlerts = [
      {
        id: 'alert-1',
        partId: 'part-123',
        type: 'LOW_STOCK',
        message: 'Stock below minimum',
        isResolved: false,
        createdAt: new Date(),
      },
    ];

    it('should return stock low alerts', async () => {
      mockQueryBus.execute.mockResolvedValue(mockAlerts);

      const result = await controller.getStockLow();

      expect(queryBus.execute).toHaveBeenCalledWith(
        expect.any(GetStockLowQuery)
      );
      expect(result).toEqual(mockAlerts);
    });

    it('should return empty array when no alerts', async () => {
      mockQueryBus.execute.mockResolvedValue([]);

      const result = await controller.getStockLow();

      expect(result).toEqual([]);
    });

    it('should handle database errors', async () => {
      mockQueryBus.execute.mockRejectedValue(new Error('Database connection failed'));

      await expect(controller.getStockLow()).rejects.toThrow('Database connection failed');
    });
  });
}); 