import { Module } from '@nestjs/common';
import { WebhooksController } from './webhooks.controller';
import { WebhooksService } from './webhooks.service';
import { AsaasWebhookHandler } from './handlers/asaas-webhook.handler';

@Module({
  controllers: [WebhooksController],
  providers: [WebhooksService, AsaasWebhookHandler],
})
export class WebhooksModule {} 