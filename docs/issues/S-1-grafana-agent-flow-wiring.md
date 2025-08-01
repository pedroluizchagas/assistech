# S-1: Grafana Agent Flow wiring

## Sprint 1 - Observability Setup with Grafana Agent Flow

### Objetivo
Configurar Grafana Agent Flow para coleta de telemetria e injeção de credenciais via SST environment variables.

### Tarefas
- [ ] **Grafana Agent Flow Configuration**
  - [ ] Configurar OTLP receivers (HTTP/GRPC)
  - [ ] Setup batch processors
  - [ ] Configurar custom `tenantprocessor`
  - [ ] Setup exporters para Tempo, Loki, Prometheus

- [ ] **Environment Variables**
  - [ ] `PROM_REMOTE_WRITE_URL`
  - [ ] `PROM_REMOTE_WRITE_USERNAME`
  - [ ] `PROM_REMOTE_WRITE_PASSWORD`
  - [ ] `TEMPO_ENDPOINT`
  - [ ] `LOKI_ENDPOINT`
  - [ ] `LOKI_USERNAME`
  - [ ] `LOKI_PASSWORD`

- [ ] **Custom Tenant Processor**
  - [ ] Extrair `x-tenant-id` de headers
  - [ ] Injetar tenant ID em traces
  - [ ] Injetar tenant ID em logs
  - [ ] Injetar tenant ID em métricas
  - [ ] Fallback para tenant default

- [ ] **ObservabilityStack Updates**
  - [ ] Adicionar environment variables
  - [ ] Configurar secrets via Parameter Store
  - [ ] Setup IAM roles para Grafana Cloud
  - [ ] Configurar health checks

- [ ] **Dashboard Configuration**
  - [ ] Commit dashboard JSON (ID 17323)
  - [ ] Configurar datasources
  - [ ] Setup alerting rules
  - [ ] Configurar templating variables

- [ ] **Service Integration**
  - [ ] Configurar todos os serviços para enviar OTLP
  - [ ] Setup correlation IDs
  - [ ] Configurar sampling
  - [ ] Setup error tracking

### Critérios de Aceitação
- [ ] Grafana Agent Flow está coletando dados
- [ ] Environment variables estão configuradas
- [ ] Tenant processor está funcionando
- [ ] Dashboard está importado e funcionando
- [ ] Todos os serviços estão enviando telemetria
- [ ] Logs, traces e métricas estão correlacionados

### Arquivos a Criar/Modificar
```
infra/
├── observability/
│   ├── agent.river
│   └── tenantprocessor/
│       └── tenantprocessor.go
├── sst/
│   └── stacks/
│       └── ObservabilityStack.ts
└── docs/
    └── dashboards/
        └── ecs-otel.json
```

### Configuração do Agent
```river
// Grafana Agent Flow configuration
otelcol.receiver.otlp "default" {
  grpc {
    endpoint = "0.0.0.0:4317"
  }
  http {
    endpoint = "0.0.0.0:4318"
  }
}

otelcol.processor.tenantprocessor "default" {
  tenant_header = "x-tenant-id"
  default_tenant = "default"
}

otelcol.exporter.otlp "tempo" {
  client {
    endpoint = env("TEMPO_ENDPOINT")
  }
}

prometheus.exporter.prometheusremotewrite "default" {
  endpoint = env("PROM_REMOTE_WRITE_URL")
  basic_auth {
    username = env("PROM_REMOTE_WRITE_USERNAME")
    password = env("PROM_REMOTE_WRITE_PASSWORD")
  }
}
```

### Estimativa
**6 horas** - Sprint 1 completo

### Labels
`sprint-1`, `observability`, `grafana`, `otel`, `monitoring` 