# Configuração de Variáveis de Ambiente - MVP v0.2-beta

## 📋 **Instruções de Configuração**

### 1. **Criar arquivo .env**

Copie o arquivo `env.example` para `.env`:

```bash
cp env.example .env
```

### 2. **Configurar Variáveis por Ambiente**

#### **Desenvolvimento Local**

```bash
# Ambiente
NODE_ENV=development
STAGE=dev
REGION=us-east-1

# Banco de Dados Local
DATABASE_URL=postgresql://postgres:password@localhost:5432/assistencia_tecnica
REDIS_URL=redis://localhost:6379

# AWS Local (usar credenciais locais)
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_local_access_key
AWS_SECRET_ACCESS_KEY=your_local_secret_key
```

#### **Staging/Produção**

```bash
# Ambiente
NODE_ENV=production
STAGE=prod
REGION=us-east-1

# Banco de Dados AWS
DATABASE_URL=postgresql://username:password@your-aurora-cluster.cluster-xxxxx.us-east-1.rds.amazonaws.com:5432/assistencia_tecnica
REDIS_URL=redis://your-elasticache-cluster.xxxxx.us-east-1.cache.amazonaws.com:6379

# AWS Production
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_production_access_key
AWS_SECRET_ACCESS_KEY=your_production_secret_key
```

## 🔧 **Configurações por Serviço**

### **1. Database (PostgreSQL)**

```bash
# Local Development
DATABASE_URL=postgresql://postgres:password@localhost:5432/assistencia_tecnica
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=assistencia_tecnica
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_secure_password

# AWS Aurora
DATABASE_URL=postgresql://username:password@your-aurora-cluster.cluster-xxxxx.us-east-1.rds.amazonaws.com:5432/assistencia_tecnica
```

### **2. AWS Cognito Authentication**

```bash
# Obter do AWS Console > Cognito > User Pools
COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
COGNITO_CLIENT_ID=your_client_id
COGNITO_DOMAIN=assistencia-tecnica.auth.us-east-1.amazoncognito.com
COGNITO_IDENTITY_POOL_ID=us-east-1:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```

### **3. Inventory Service**

```bash
INVENTORY_SERVICE_URL=http://localhost:3001
INVENTORY_SERVICE_PORT=3001
INVENTORY_DATABASE_URL=postgresql://username:password@localhost:5432/inventory_db
```

### **4. Billing Service (Asaas)**

```bash
BILLING_SERVICE_URL=http://localhost:3002
BILLING_SERVICE_PORT=3002
ASAAS_WEBHOOK_SECRET=your_asaas_webhook_secret
ASAAS_API_KEY=your_asaas_api_key
ASAAS_ENVIRONMENT=sandbox # sandbox ou production
```

### **5. API BFF**

```bash
API_BFF_URL=http://localhost:3000
API_BFF_PORT=3000
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=1h
```

### **6. Frontend**

```bash
FRONTEND_URL=http://localhost:3000
FRONTEND_PORT=3000
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_COGNITO_USER_POOL_ID=us-east-1_xxxxxxxxx
NEXT_PUBLIC_COGNITO_CLIENT_ID=your_client_id
NEXT_PUBLIC_COGNITO_DOMAIN=assistencia-tecnica.auth.us-east-1.amazoncognito.com
```

### **7. Observabilidade (Grafana Cloud)**

```bash
# Prometheus Remote Write
PROM_REMOTE_WRITE_URL=https://prometheus-prod-XX-XXX.grafana.net/api/prom/push
PROM_REMOTE_WRITE_USERNAME=your_grafana_username
PROM_REMOTE_WRITE_PASSWORD=your_grafana_api_key

# Tempo (Tracing)
TEMPO_ENDPOINT=https://tempo-prod-XX-XXX.grafana.net:443
TEMPO_USERNAME=your_grafana_username
TEMPO_PASSWORD=your_grafana_api_key

# Loki (Logs)
LOKI_ENDPOINT=https://logs-prod-XX-XXX.grafana.net
LOKI_USERNAME=your_grafana_username
LOKI_PASSWORD=your_grafana_api_key
```

## 🔐 **Segurança**

### **Variáveis Sensíveis**

```bash
# NUNCA commitar no Git
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
JWT_SECRET=your_jwt_secret_key_here
ASAAS_WEBHOOK_SECRET=your_asaas_webhook_secret
DATABASE_PASSWORD=your_secure_password
```

### **CORS Configuration**

```bash
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001,http://localhost:3002
CORS_CREDENTIALS=true
```

### **Rate Limiting**

```bash
RATE_LIMIT_WINDOW_MS=900000 # 15 minutes
RATE_LIMIT_MAX_REQUESTS=100
```

## 🧪 **Testing**

### **Test Database**

```bash
TEST_DATABASE_URL=postgresql://test_user:test_password@localhost:5432/test_db
TEST_REDIS_URL=redis://localhost:6379/1
TEST_AUTH_TOKEN=test_jwt_token_here
TEST_TENANT_ID=test-tenant-123
```

### **Playwright Testing**

```bash
PLAYWRIGHT_BASE_URL=http://localhost:3000
PLAYWRIGHT_HEADLESS=true
```

## 🚀 **Deployment**

### **CI/CD Variables**

```bash
CI=false
GITHUB_TOKEN=your_github_token
CODECOV_TOKEN=your_codecov_token
```

### **Feature Flags**

```bash
ENABLE_BILLING_WEBHOOK=true
ENABLE_INVENTORY_EVENTS=true
ENABLE_AUTH_MIDDLEWARE=true
ENABLE_OBSERVABILITY=true
ENABLE_RATE_LIMITING=true
```

## 📝 **Checklist de Configuração**

### **✅ Desenvolvimento Local**

- [ ] Copiar `env.example` para `.env`
- [ ] Configurar PostgreSQL local
- [ ] Configurar Redis local
- [ ] Configurar AWS credentials
- [ ] Configurar Cognito (se necessário)
- [ ] Configurar Asaas (sandbox)
- [ ] Configurar Grafana Cloud (opcional)

### **✅ Staging**

- [ ] Configurar Aurora PostgreSQL
- [ ] Configurar ElastiCache Redis
- [ ] Configurar Cognito User Pool
- [ ] Configurar Asaas (sandbox)
- [ ] Configurar Grafana Cloud
- [ ] Configurar SNS/SQS

### **✅ Produção**

- [ ] Configurar Aurora PostgreSQL (production)
- [ ] Configurar ElastiCache Redis (production)
- [ ] Configurar Cognito User Pool (production)
- [ ] Configurar Asaas (production)
- [ ] Configurar Grafana Cloud (production)
- [ ] Configurar SNS/SQS (production)
- [ ] Configurar WAF e Security Groups

## 🔍 **Validação**

### **Testar Configuração**

```bash
# Verificar variáveis carregadas
npm run validate-env

# Testar conexão com banco
npm run test:db-connection

# Testar serviços
npm run test:services

# Testar autenticação
npm run test:auth
```

### **Comandos Úteis**

```bash
# Instalar dependências
make install

# Iniciar desenvolvimento
make dev

# Executar testes
make test-all

# Deploy
make deploy-dev
make deploy-prod
```

## ⚠️ **Importante**

1. **NUNCA commitar arquivos `.env`** no Git
2. **Usar `.env.local`** para configurações locais
3. **Rotacionar secrets** regularmente
4. **Usar AWS Secrets Manager** em produção
5. **Validar configurações** antes do deploy

## 📞 **Suporte**

Para dúvidas sobre configuração:

- Verificar logs: `make logs`
- Validar ambiente: `make validate`
- Testar conectividade: `make test:connectivity`
