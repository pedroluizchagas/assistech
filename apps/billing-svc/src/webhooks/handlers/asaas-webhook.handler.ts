import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'node:crypto';

export interface AsaasWebhookPayload {
  event: string;
  payment?: {
    id: string;
    status: string;
    customer: string;
    value: number;
    dueDate: string;
  };
  subscription?: {
    id: string;
    status: string;
    customer: string;
    value: number;
  };
  customer?: {
    id: string;
    name: string;
    email: string;
  };
}

@Injectable()
export class AsaasWebhookHandler {
  private readonly logger = new Logger(AsaasWebhookHandler.name);

  constructor(private readonly configService: ConfigService) {}

  async validateSignature(payload: any, signature: string): Promise<boolean> {
    try {
      const secret = this.configService.get<string>('ASAAS_WEBHOOK_SECRET');
      if (!secret) {
        this.logger.error('ASAAS_WEBHOOK_SECRET not configured');
        return false;
      }

      const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(JSON.stringify(payload))
        .digest('hex');

      return crypto.timingSafeEqual(
        Buffer.from(signature, 'hex'),
        Buffer.from(expectedSignature, 'hex')
      );
    } catch (error) {
      this.logger.error('Error validating signature:', error);
      return false;
    }
  }

  async processWebhook(payload: AsaasWebhookPayload): Promise<{
    success: boolean;
    tenantId?: string;
    event?: string;
    error?: string;
  }> {
    try {
      this.logger.log(`Processing Asaas webhook: ${payload.event}`);

      switch (payload.event) {
        case 'PAYMENT_RECEIVED':
          return this.handlePaymentReceived(payload);
        case 'PAYMENT_OVERDUE':
          return this.handlePaymentOverdue(payload);
        case 'SUBSCRIPTION_ACTIVATED':
          return this.handleSubscriptionActivated(payload);
        case 'SUBSCRIPTION_CANCELLED':
          return this.handleSubscriptionCancelled(payload);
        default:
          this.logger.warn(`Unhandled event: ${payload.event}`);
          return { success: true, event: payload.event };
      }
    } catch (error) {
      this.logger.error('Error processing webhook:', error);
      return { success: false, error: error.message };
    }
  }

  private async handlePaymentReceived(payload: AsaasWebhookPayload) {
    const tenantId = this.extractTenantId(payload);
    return {
      success: true,
      tenantId,
      event: 'TenantBillingPaid',
    };
  }

  private async handlePaymentOverdue(payload: AsaasWebhookPayload) {
    const tenantId = this.extractTenantId(payload);
    return {
      success: true,
      tenantId,
      event: 'TenantBillingFailed',
    };
  }

  private async handleSubscriptionActivated(payload: AsaasWebhookPayload) {
    const tenantId = this.extractTenantId(payload);
    return {
      success: true,
      tenantId,
      event: 'TenantBillingPaid',
    };
  }

  private async handleSubscriptionCancelled(payload: AsaasWebhookPayload) {
    const tenantId = this.extractTenantId(payload);
    return {
      success: true,
      tenantId,
      event: 'TenantBillingFailed',
    };
  }

  private extractTenantId(payload: AsaasWebhookPayload): string {
    // Extract tenant ID from customer email or custom field
    const customerEmail = payload.customer?.email || '';
    const tenantId = customerEmail.split('@')[0]; // Simple extraction
    return tenantId || 'default';
  }
} 