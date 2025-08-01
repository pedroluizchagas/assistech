import { ICommand } from '@nestjs/cqrs';
import { CreatePartDto } from '../dto/create-part.dto';

export class CreatePartCommand implements ICommand {
  constructor(public readonly createPartDto: CreatePartDto) {}
} 