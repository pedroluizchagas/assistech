import { CommandHandler, ICommandHandler, EventBus } from '@nestjs/cqrs';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdatePartCommand } from './update-part.command';
import { PartUpdatedEvent } from '../events/part-updated.event';

@Injectable()
@CommandHandler(UpdatePartCommand)
export class UpdatePartHandler implements ICommandHandler<UpdatePartCommand> {
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: UpdatePartCommand) {
    const { id, updateData } = command;

    const existingPart = await this.prisma.part.findUnique({
      where: { id },
    });

    if (!existingPart) {
      throw new NotFoundException(`Part with ID ${id} not found`);
    }

    const updatedPart = await this.prisma.part.update({
      where: { id },
      data: updateData,
    });

    this.eventBus.publish(new PartUpdatedEvent(updatedPart));

    return updatedPart;
  }
} 