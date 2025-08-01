import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { AsaasWebhookHandler } from './handlers/asaas-webhook.handler';

@Injectable()
export class WebhooksService {
  private readonly logger = new Logger(WebhooksService.name);

  constructor(
    private readonly asaasHandler: AsaasWebhookHandler,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async processAsaasWebhook(payload: any, accessToken: string) {
    try {
      this.logger.log(`Processing Asaas webhook: ${payload.event}`);

      // Validate webhook signature
      const isValid = await this.asaasHandler.validateSignature(payload, accessToken);
      if (!isValid) {
        this.logger.error('Invalid webhook signature');
        return { success: false, error: 'Invalid signature' };
      }

      // Process based on event type
      const result = await this.asaasHandler.processWebhook(payload);

      // Emit events for successful processing
      if (result.success) {
        this.eventEmitter.emit('billing.webhook.processed', {
          tenantId: result.tenantId,
          event: payload.event,
          data: payload,
        });
      }

      return result;
    } catch (error) {
      this.logger.error(`Error processing webhook: ${error.message}`);
      throw error;
    }
  }
} 