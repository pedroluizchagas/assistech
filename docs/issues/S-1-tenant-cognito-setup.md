# S-1: tenant Cognito setup

## Sprint 1 - AWS Cognito Authentication Setup

### Objetivo
Criar AuthStack com UserPool, AppClient, grupos de usuários e output de variáveis de ambiente.

### Tarefas
- [ ] **AuthStack Implementation**
  - [ ] Criar `infra/sst/stacks/AuthStack.ts`
  - [ ] Configurar Cognito User Pool
  - [ ] Configurar App Client
  - [ ] Definir IAM roles para grupos

- [ ] **User Pool Configuration**
  - [ ] Login via email
  - [ ] Password policy forte
  - [ ] MFA opcional
  - [ ] Account recovery via email
  - [ ] Triggers para pre/post authentication

- [ ] **App Client Setup**
  - [ ] OAuth 2.0 configuration
  - [ ] Callback URLs (localhost + produção)
  - [ ] Logout URLs
  - [ ] Scopes: openid, email, profile

- [ ] **IAM Groups & Roles**
  - [ ] `OWNER` - Acesso total ao tenant
  - [ ] `MANAGER` - Gestão de OS, inventário, relatórios
  - [ ] `TECH` - Apenas visualização e atualização de OS
  - [ ] Permissões granulares por grupo

- [ ] **Environment Variables**
  - [ ] `COGNITO_USER_POOL_ID`
  - [ ] `COGNITO_CLIENT_ID`
  - [ ] `COGNITO_REGION`
  - [ ] `COGNITO_DOMAIN`

- [ ] **Lambda Triggers**
  - [ ] Pre-authentication trigger
  - [ ] Post-authentication trigger
  - [ ] Pre-token generation trigger
  - [ ] Custom message trigger

- [ ] **JWT Configuration**
  - [ ] Custom claims para tenant ID
  - [ ] Custom claims para grupos
  - [ ] Token expiration (1h access, 30d refresh)
  - [ ] ID token configuration

### Critérios de Aceitação
- [ ] AuthStack deploya sem erros
- [ ] User Pool está configurado corretamente
- [ ] App Client funciona para login/logout
- [ ] Grupos e roles estão definidos
- [ ] Environment variables são outputadas
- [ ] Lambda triggers estão funcionando

### Arquivos a Criar/Modificar
```
infra/sst/
├── stacks/
│   └── AuthStack.ts
├── apps/
│   └── auth/
│       └── functions/
│           ├── pre-auth.handler.ts
│           ├── post-auth.handler.ts
│           └── pre-token.handler.ts
└── sst.config.ts (adicionar AuthStack)
```

### Outputs do Stack
```typescript
{
  UserPoolId: "us-east-1_xxxxxxxxx",
  UserPoolClientId: "xxxxxxxxxxxxxxxxxxxxxxxxxx",
  IdentityPoolId: "us-east-1:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  CognitoDomain: "assistencia-tecnica.auth.us-east-1.amazoncognito.com"
}
```

### Estimativa
**4 horas** - Sprint 1 completo

### Labels
`sprint-1`, `auth`, `cognito`, `iam`, `jwt` 