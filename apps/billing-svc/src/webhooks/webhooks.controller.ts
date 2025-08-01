import { Controller, Post, Body, Headers, HttpCode, HttpStatus } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';

@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post('asaas')
  @HttpCode(HttpStatus.OK)
  async handleAsaasWebhook(
    @Body() payload: any,
    @Headers('asaas-access-token') accessToken: string,
  ) {
    return this.webhooksService.processAsaasWebhook(payload, accessToken);
  }
} 