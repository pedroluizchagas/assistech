import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { CqrsModule } from '@nestjs/cqrs';
import { PrismaModule } from './prisma/prisma.module';
import { PartsModule } from './parts/parts.module';
import { StockModule } from './stock/stock.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    EventEmitterModule.forRoot(),
    CqrsModule,
    PrismaModule,
    PartsModule,
    StockModule,
    HealthModule,
  ],
})
export class AppModule {} 