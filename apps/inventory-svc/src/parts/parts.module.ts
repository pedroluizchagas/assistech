import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { PartsController } from './parts.controller';
import { PartsService } from './parts.service';
import { CreatePartHandler } from './commands/create-part.handler';
import { UpdatePartHandler } from './commands/update-part.handler';
import { DeletePartHandler } from './commands/delete-part.handler';
import { GetPartHandler } from './queries/get-part.handler';
import { ListPartsHandler } from './queries/list-parts.handler';
import { PartReservedHandler } from './events/part-reserved.handler';
import { PartConsumedHandler } from './events/part-consumed.handler';
import { StockLowHandler } from './events/stock-low.handler';

const CommandHandlers = [
  CreatePartHandler,
  UpdatePartHandler,
  DeletePartHandler,
];

const QueryHandlers = [
  GetPartHandler,
  ListPartsHandler,
];

const EventHandlers = [
  PartReservedHandler,
  PartConsumedHandler,
  StockLowHandler,
];

@Module({
  imports: [CqrsModule],
  controllers: [PartsController],
  providers: [
    PartsService,
    ...CommandHandlers,
    ...QueryHandlers,
    ...EventHandlers,
  ],
})
export class PartsModule {} 