# Makefile para Assistência Técnica SaaS
# Comandos principais para desenvolvimento e deploy

.PHONY: help install dev build test test-integration test-e2e lint format clean deploy-dev deploy-prod

# Cores para output
GREEN = \033[0;32m
YELLOW = \033[1;33m
RED = \033[0;31m
NC = \033[0m # No Color

help: ## Mostra esta ajuda
	@echo "$(GREEN)Assistência Técnica SaaS - Comandos Disponíveis$(NC)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(YELLOW)%-15s$(NC) %s\n", $$1, $$2}'

install: ## Instala dependências e configura ambiente
	@echo "$(YELLOW)Instalando dependências...$(NC)"
	pnpm install
	@echo "$(YELLOW)Instalando Playwright...$(NC)"
	pnpm install:playwright
	@echo "$(YELLOW)Gerando tipos Prisma...$(NC)"
	cd apps/inventory-svc && pnpm db:generate
	@echo "$(GREEN)✅ Instalação concluída!$(NC)"

dev: ## Inicia ambiente de desenvolvimento
	@echo "$(YELLOW)Iniciando ambiente de desenvolvimento...$(NC)"
	pnpm dev

build: ## Compila todos os projetos
	@echo "$(YELLOW)Compilando projetos...$(NC)"
	pnpm build
	@echo "$(GREEN)✅ Build concluído!$(NC)"

test: ## Executa todos os testes unitários
	@echo "$(YELLOW)Executando testes unitários...$(NC)"
	pnpm test
	@echo "$(GREEN)✅ Testes unitários concluídos!$(NC)"

test-integration: ## Executa testes de integração
	@echo "$(YELLOW)Executando testes de integração...$(NC)"
	pnpm test:integration
	@echo "$(GREEN)✅ Testes de integração concluídos!$(NC)"

test-e2e: ## Executa testes end-to-end
	@echo "$(YELLOW)Executando testes E2E...$(NC)"
	pnpm test:e2e
	@echo "$(GREEN)✅ Testes E2E concluídos!$(NC)"

test-all: ## Executa todos os testes (unitários + integração + E2E)
	@echo "$(YELLOW)Executando todos os testes...$(NC)"
	pnpm test
	pnpm test:integration
	pnpm test:e2e
	@echo "$(GREEN)✅ Todos os testes concluídos!$(NC)"

lint: ## Executa linting em todos os projetos
	@echo "$(YELLOW)Executando linting...$(NC)"
	pnpm lint
	@echo "$(GREEN)✅ Linting concluído!$(NC)"

format: ## Formata código com Prettier
	@echo "$(YELLOW)Formatando código...$(NC)"
	pnpm format
	@echo "$(GREEN)✅ Formatação concluída!$(NC)"

format-check: ## Verifica formatação do código
	@echo "$(YELLOW)Verificando formatação...$(NC)"
	pnpm format:check
	@echo "$(GREEN)✅ Formatação verificada!$(NC)"

clean: ## Limpa arquivos temporários e builds
	@echo "$(YELLOW)Limpando arquivos temporários...$(NC)"
	pnpm clean
	rm -rf node_modules
	rm -rf .turbo
	rm -rf dist
	@echo "$(GREEN)✅ Limpeza concluída!$(NC)"

deploy-dev: ## Deploy para ambiente de desenvolvimento
	@echo "$(YELLOW)Deployando para desenvolvimento...$(NC)"
	pnpm deploy:dev
	@echo "$(GREEN)✅ Deploy para desenvolvimento concluído!$(NC)"

deploy-prod: ## Deploy para produção (requer confirmação)
	@echo "$(RED)⚠️  ATENÇÃO: Deploy para produção$(NC)"
	@read -p "Tem certeza que deseja fazer deploy para produção? (y/N): " confirm && [ "$$confirm" = "y" ] || exit 1
	@echo "$(YELLOW)Deployando para produção...$(NC)"
	pnpm deploy:prod
	@echo "$(GREEN)✅ Deploy para produção concluído!$(NC)"

setup: ## Configura ambiente completo
	@echo "$(YELLOW)Configurando ambiente completo...$(NC)"
	make install
	make build
	make test
	@echo "$(GREEN)✅ Ambiente configurado com sucesso!$(NC)"

ci: ## Executa pipeline CI completo
	@echo "$(YELLOW)Executando pipeline CI...$(NC)"
	make lint
	make format-check
	make test-all
	make build
	@echo "$(GREEN)✅ Pipeline CI concluído!$(NC)"

report: ## Abre relatório dos testes Playwright
	@echo "$(YELLOW)Abrindo relatório dos testes...$(NC)"
	pnpm playwright:report

health: ## Verifica saúde dos serviços
	@echo "$(YELLOW)Verificando saúde dos serviços...$(NC)"
	@echo "$(YELLOW)Inventory Service...$(NC)"
	curl -f http://localhost:3001/healthz || echo "$(RED)❌ Inventory Service não está respondendo$(NC)"
	@echo "$(YELLOW)Billing Service...$(NC)"
	curl -f http://localhost:3002/healthz || echo "$(RED)❌ Billing Service não está respondendo$(NC)"
	@echo "$(YELLOW)API BFF...$(NC)"
	curl -f http://localhost:3000/healthz || echo "$(RED)❌ API BFF não está respondendo$(NC)"
	@echo "$(GREEN)✅ Verificação de saúde concluída!$(NC)"

security-scan: ## Executa scan de segurança com Trivy
	@echo "$(YELLOW)Executando scan de segurança...$(NC)"
	@if command -v trivy >/dev/null 2>&1; then \
		trivy fs --severity HIGH,CRITICAL . || (echo "$(RED)❌ Vulnerabilidades críticas encontradas!$(NC)" && exit 1); \
		echo "$(GREEN)✅ Scan de segurança concluído!$(NC)"; \
	else \
		echo "$(RED)❌ Trivy não encontrado. Instale: https://aquasecurity.github.io/trivy/latest/getting-started/installation/$(NC)"; \
		exit 1; \
	fi

security-scan-docker: ## Executa scan de segurança em imagens Docker
	@echo "$(YELLOW)Executando scan de segurança em imagens Docker...$(NC)"
	@if command -v trivy >/dev/null 2>&1; then \
		trivy image --severity HIGH,CRITICAL --exit-code 1 --format table \
			assistencia-tecnica/frontend:latest \
			assistencia-tecnica/inventory-svc:latest \
			assistencia-tecnica/billing-svc:latest \
			assistencia-tecnica/api-bff:latest || (echo "$(RED)❌ Vulnerabilidades críticas encontradas!$(NC)" && exit 1); \
		echo "$(GREEN)✅ Scan de segurança Docker concluído!$(NC)"; \
	else \
		echo "$(RED)❌ Trivy não encontrado. Instale: https://aquasecurity.github.io/trivy/latest/getting-started/installation/$(NC)"; \
		exit 1; \
	fi 