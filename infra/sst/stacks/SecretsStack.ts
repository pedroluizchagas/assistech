import { StackContext, Config, Secret } from 'sst/constructs'

export function SecretsStack({ stack }: StackContext) {
  // Database credentials with automatic rotation
  const databaseSecret = new Secret(stack, 'DatabaseSecret', {
    name: `${stack.stage}/database/credentials`,
    description: 'Database credentials with automatic rotation',
    rotation: {
      schedule: 'rate(30 days)',
      automaticallyAfter: '30 days',
    },
  })

  // JWT signing keys
  const jwtSecret = new Secret(stack, 'JWTSecret', {
    name: `${stack.stage}/auth/jwt-secret`,
    description: 'JWT signing secret for token generation',
    rotation: {
      schedule: 'rate(90 days)',
      automaticallyAfter: '90 days',
    },
  })

  // Asaas webhook secret
  const asaasWebhookSecret = new Secret(stack, 'AsaasWebhookSecret', {
    name: `${stack.stage}/billing/asaas-webhook-secret`,
    description: 'Asaas webhook signature verification secret',
    rotation: {
      schedule: 'rate(180 days)',
      automaticallyAfter: '180 days',
    },
  })

  // Redis credentials
  const redisSecret = new Secret(stack, 'RedisSecret', {
    name: `${stack.stage}/cache/redis-credentials`,
    description: 'Redis ElastiCache credentials',
    rotation: {
      schedule: 'rate(60 days)',
      automaticallyAfter: '60 days',
    },
  })

  // API keys for external services
  const externalApiKeys = new Secret(stack, 'ExternalApiKeys', {
    name: `${stack.stage}/external/api-keys`,
    description: 'API keys for external services (OpenAI, etc.)',
    rotation: {
      schedule: 'rate(90 days)',
      automaticallyAfter: '90 days',
    },
  })

  // Grafana Cloud credentials
  const grafanaSecret = new Secret(stack, 'GrafanaSecret', {
    name: `${stack.stage}/observability/grafana-credentials`,
    description: 'Grafana Cloud API credentials',
    rotation: {
      schedule: 'rate(90 days)',
      automaticallyAfter: '90 days',
    },
  })

  // Slack webhook for notifications
  const slackWebhookSecret = new Secret(stack, 'SlackWebhookSecret', {
    name: `${stack.stage}/notifications/slack-webhook`,
    description: 'Slack webhook URL for notifications',
    rotation: {
      schedule: 'rate(180 days)',
      automaticallyAfter: '180 days',
    },
  })

  // PagerDuty API key
  const pagerDutySecret = new Secret(stack, 'PagerDutySecret', {
    name: `${stack.stage}/notifications/pagerduty-api-key`,
    description: 'PagerDuty API key for incident management',
    rotation: {
      schedule: 'rate(90 days)',
      automaticallyAfter: '90 days',
    },
  })

  // Environment variables for services
  const secrets = {
    DATABASE_SECRET_ARN: databaseSecret.arn,
    JWT_SECRET_ARN: jwtSecret.arn,
    ASAAS_WEBHOOK_SECRET_ARN: asaasWebhookSecret.arn,
    REDIS_SECRET_ARN: redisSecret.arn,
    EXTERNAL_API_KEYS_ARN: externalApiKeys.arn,
    GRAFANA_SECRET_ARN: grafanaSecret.arn,
    SLACK_WEBHOOK_SECRET_ARN: slackWebhookSecret.arn,
    PAGERDUTY_SECRET_ARN: pagerDutySecret.arn,
  }

  // Outputs
  stack.addOutputs({
    DatabaseSecretArn: databaseSecret.arn,
    JWTSecretArn: jwtSecret.arn,
    AsaasWebhookSecretArn: asaasWebhookSecret.arn,
    RedisSecretArn: redisSecret.arn,
    ExternalApiKeysArn: externalApiKeys.arn,
    GrafanaSecretArn: grafanaSecret.arn,
    SlackWebhookSecretArn: slackWebhookSecret.arn,
    PagerDutySecretArn: pagerDutySecret.arn,
  })

  return {
    databaseSecret,
    jwtSecret,
    asaasWebhookSecret,
    redisSecret,
    externalApiKeys,
    grafanaSecret,
    slackWebhookSecret,
    pagerDutySecret,
    secrets,
  }
}
