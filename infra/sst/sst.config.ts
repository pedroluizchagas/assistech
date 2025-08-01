import { SSTConfig } from "sst";
import { ApiStack } from "./stacks/ApiStack";
import { ChatStack } from "./stacks/ChatStack";
import { WorkerStack } from "./stacks/WorkerStack";
import { DataStack } from "./stacks/DataStack";
import { ObservabilityStack } from "./stacks/ObservabilityStack";
import { AuthStack } from "./stacks/AuthStack";

export default {
  config(_input) {
    return {
      name: "assistencia-tecnica",
      region: "us-east-1",
    };
  },
  stacks(app) {
    // Data Stack (banco de dados, cache, etc.)
    app.stack(DataStack);

    // Observability Stack (logs, métricas, traces)
    app.stack(ObservabilityStack);

    // Auth Stack (Cognito, IAM roles)
    app.stack(AuthStack);

    // Chat Stack (WebSocket service)
    app.stack(ChatStack);

    // Worker Stack (processamento assíncrono)
    app.stack(WorkerStack);

    // API Stack (BFF e microserviços)
    app.stack(ApiStack);
  },
} satisfies SSTConfig; 