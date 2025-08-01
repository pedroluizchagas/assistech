import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { GetPartQuery } from './get-part.query';

@Injectable()
@QueryHandler(GetPartQuery)
export class GetPartHandler implements IQueryHandler<GetPartQuery> {
  constructor(private readonly prisma: PrismaService) {}

  async execute(query: GetPartQuery) {
    const part = await this.prisma.part.findUnique({
      where: { id: query.id },
    });

    if (!part) {
      throw new NotFoundException(`Part with ID ${query.id} not found`);
    }

    return part;
  }
} 