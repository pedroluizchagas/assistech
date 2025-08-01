import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';
import { CreatePartCommand } from './commands/create-part.command';
import { UpdatePartCommand } from './commands/update-part.command';
import { DeletePartCommand } from './commands/delete-part.command';
import { GetPartQuery } from './queries/get-part.query';
import { ListPartsQuery } from './queries/list-parts.query';
import { GetStockLowQuery } from '../stock/queries/get-stock-low.query';

@Controller('parts')
export class PartsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  async create(@Body() createPartDto: CreatePartDto) {
    const command = new CreatePartCommand(createPartDto);
    return this.commandBus.execute(command);
  }

  @Get()
  async findAll(@Query() query: any) {
    const listQuery = new ListPartsQuery(query);
    return this.queryBus.execute(listQuery);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const query = new GetPartQuery(id);
    return this.queryBus.execute(query);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePartDto: UpdatePartDto) {
    const command = new UpdatePartCommand(id, updatePartDto);
    return this.commandBus.execute(command);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const command = new DeletePartCommand(id);
    return this.commandBus.execute(command);
  }

  @Get('stock/low')
  async getStockLow() {
    const query = new GetStockLowQuery();
    return this.queryBus.execute(query);
  }
} 