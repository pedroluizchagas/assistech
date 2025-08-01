import { IEvent } from '@nestjs/cqrs';

export class PartUpdatedEvent implements IEvent {
  constructor(public readonly part: any) {}
} 