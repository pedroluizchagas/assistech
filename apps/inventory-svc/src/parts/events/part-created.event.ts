import { IEvent } from '@nestjs/cqrs';

export class PartCreatedEvent implements IEvent {
  constructor(public readonly part: any) {}
} 