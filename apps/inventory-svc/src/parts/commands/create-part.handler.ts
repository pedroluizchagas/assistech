import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreatePartCommand } from './create-part.command';
import { PartCreatedEvent } from '../events/part-created.event';

@Injectable()
@CommandHandler(CreatePartCommand)
export class CreatePartHandler implements ICommandHandler<CreatePartCommand> {
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreatePartCommand) {
    const { createPartDto } = command;

    const part = await this.prisma.part.create({
      data: {
        ...createPartDto,
        tenantId: 'default', // TODO: Get from context
      },
    });

    this.eventBus.publish(new PartCreatedEvent(part));

    return part;
  }
} 