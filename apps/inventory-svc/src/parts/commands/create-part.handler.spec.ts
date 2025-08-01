import { Test, TestingModule } from '@nestjs/testing';
import { EventBus } from '@nestjs/cqrs';
import { CreatePartHandler } from './create-part.handler';
import { CreatePartCommand } from './create-part.command';
import { PrismaService } from '../../prisma/prisma.service';
import { PartCreatedEvent } from '../events/part-created.event';

describe('CreatePartHandler', () => {
  let handler: CreatePartHandler;
  let prismaService: PrismaService;
  let eventBus: EventBus;

  const mockPrismaService = {
    part: {
      create: jest.fn(),
    },
  };

  const mockEventBus = {
    publish: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreatePartHandler,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
        {
          provide: EventBus,
          useValue: mockEventBus,
        },
      ],
    }).compile();

    handler = module.get<CreatePartHandler>(CreatePartHandler);
    prismaService = module.get<PrismaService>(PrismaService);
    eventBus = module.get<EventBus>(EventBus);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(handler).toBeDefined();
  });

  it('should create a part successfully', async () => {
    const createPartDto = {
      name: 'Test Part',
      sku: 'TEST001',
      category: 'Electronics',
      price: 100.0,
      cost: 80.0,
      stock: 10,
      minStock: 5,
    };

    const expectedPart = {
      id: 'test-id',
      tenantId: 'default',
      ...createPartDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    mockPrismaService.part.create.mockResolvedValue(expectedPart);

    const command = new CreatePartCommand(createPartDto);
    const result = await handler.execute(command);

    expect(result).toEqual(expectedPart);
    expect(mockPrismaService.part.create).toHaveBeenCalledWith({
      data: {
        ...createPartDto,
        tenantId: 'default',
      },
    });
    expect(mockEventBus.publish).toHaveBeenCalledWith(
      expect.any(PartCreatedEvent)
    );
  });

  it('should handle database errors', async () => {
    const createPartDto = {
      name: 'Test Part',
      sku: 'TEST001',
      category: 'Electronics',
      price: 100.0,
      cost: 80.0,
      stock: 10,
      minStock: 5,
    };

    const dbError = new Error('Database connection failed');
    mockPrismaService.part.create.mockRejectedValue(dbError);

    const command = new CreatePartCommand(createPartDto);

    await expect(handler.execute(command)).rejects.toThrow(dbError);
    expect(mockEventBus.publish).not.toHaveBeenCalled();
  });
}); 