# S-2: CI/CD hardening

## Sprint 2 - CI/CD Pipeline Hardening

### Objetivo
Melhorar pipeline CI/CD com Codecov badge, Trivy fail on HIGH severity e deploy manual para produção.

### Tarefas
- [ ] **Code Coverage**
  - [ ] Configurar Codecov integration
  - [ ] Adicionar badge no README
  - [ ] Setup coverage thresholds (≥80% overall)
  - [ ] Coverage reports por serviço
  - [ ] Fail pipeline se coverage < threshold

- [ ] **Security Scanning**
  - [ ] Trivy fail on HIGH severity
  - [ ] Trivy fail on CRITICAL severity
  - [ ] SBOM generation com Syft
  - [ ] Vulnerability reports
  - [ ] Auto-fix suggestions

- [ ] **Multi-arch Docker Builds**
  - [ ] Buildx para linux/amd64
  - [ ] Buildx para linux/arm64
  - [ ] Parallel builds
  - [ ] Cache optimization
  - [ ] Push para ECR

- [ ] **Deploy Strategy**
  - [ ] Auto-deploy dev on every push
  - [ ] Manual approval para produção
  - [ ] Rollback strategy
  - [ ] Blue-green deployment
  - [ ] Health checks post-deploy

- [ ] **Pipeline Optimization**
  - [ ] Cache dependencies
  - [ ] Parallel jobs
  - [ ] Conditional steps
  - [ ] Timeout configurations
  - [ ] Resource limits

- [ ] **Monitoring & Alerts**
  - [ ] Pipeline success/failure alerts
  - [ ] Security vulnerability alerts
  - [ ] Coverage drop alerts
  - [ ] Build time monitoring
  - [ ] Cost optimization

### Critérios de Aceitação
- [ ] Codecov badge está funcionando
- [ ] Trivy falha em HIGH/CRITICAL
- [ ] Multi-arch builds funcionam
- [ ] Deploy automático para dev
- [ ] Deploy manual para prod
- [ ] Pipeline é rápido (< 15min)

### Arquivos a Criar/Modificar
```
.github/
├── workflows/
│   └── ci-cd.yml
├── dependabot.yml
└── security.yml
docs/
└── dashboards/
    └── pipeline-metrics.json
```

### GitHub Actions Workflow
```yaml
name: CI/CD Pipeline
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run tests with coverage
        run: make test
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3

  security:
    runs-on: ubuntu-latest
    steps:
      - name: Run Trivy vulnerability scanner
        uses: aquasecurity/trivy-action@master
        with:
          scan-type: 'fs'
          scan-ref: '.'
          format: 'sarif'
          output: 'trivy-results.sarif'
          severity: 'CRITICAL,HIGH'

  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        platform: [linux/amd64, linux/arm64]
    steps:
      - name: Build and push Docker images
        uses: docker/build-push-action@v5
        with:
          platforms: ${{ matrix.platform }}
          push: true
          tags: ${{ steps.meta.outputs.tags }}
```

### Estimativa
**4 horas** - Sprint 2 completo

### Labels
`sprint-2`, `ci-cd`, `security`, `docker`, `coverage` 