import { IQuery } from '@nestjs/cqrs';

export class GetPartQuery implements IQuery {
  constructor(public readonly id: string) {}
} 