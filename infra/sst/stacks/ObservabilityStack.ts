import { StackContext, Container, Service } from "sst/constructs";

export function ObservabilityStack({ stack }: StackContext) {
  // Grafana Agent Flow container
  const agent = new Container(stack, "GrafanaAgent", {
    image: "grafana/agent:latest",
    port: 4318, // OTLP HTTP port
    environment: {
      AGENT_MODE: "flow",
      PROM_REMOTE_WRITE_URL: process.env.PROM_REMOTE_WRITE_URL || "",
      PROM_REMOTE_WRITE_USERNAME: process.env.PROM_REMOTE_WRITE_USERNAME || "",
      PROM_REMOTE_WRITE_PASSWORD: process.env.PROM_REMOTE_WRITE_PASSWORD || "",
      TEMPO_ENDPOINT: process.env.TEMPO_ENDPOINT || "",
      LOKI_ENDPOINT: process.env.LOKI_ENDPOINT || "",
      LOKI_USERNAME: process.env.LOKI_USERNAME || "",
      LOKI_PASSWORD: process.env.LOKI_PASSWORD || "",
    },
    files: {
      "/etc/agent/agent.river": "infra/observability/agent.river",
    },
    command: [
      "run",
      "--server.http.listen-addr=0.0.0.0:4318",
      "/etc/agent/agent.river",
    ],
  });

  // Service para o Grafana Agent
  const agentService = new Service(stack, "AgentService", {
    container: agent,
    port: 4318,
    environment: {
      GRAFANA_CLOUD_URL: process.env.GRAFANA_CLOUD_URL || "",
      GRAFANA_CLOUD_API_KEY: process.env.GRAFANA_CLOUD_API_KEY || "",
    },
  });

  // Outputs
  stack.addOutputs({
    AgentServiceUrl: agentService.url,
  });

  return {
    agentService,
  };
} 