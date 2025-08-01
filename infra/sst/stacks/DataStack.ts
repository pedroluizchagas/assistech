import { StackContext, RDS, Table, Cache } from "sst/constructs";

export function DataStack({ stack }: StackContext) {
  // Aurora Serverless v2 (PostgreSQL 15)
  const database = new RDS(stack, "Database", {
    engine: "postgresql11.13",
    migrations: "apps/inventory-svc/prisma/migrations",
    types: "apps/inventory-svc/prisma/index.ts",
    scaling: {
      minCapacity: "ACU_2",
      maxCapacity: "ACU_10",
    },
  });

  // DynamoDB para Event Store
  const eventStore = new Table(stack, "EventStore", {
    fields: {
      pk: "string", // partition key: tenant_id
      sk: "string", // sort key: event_id
      event_type: "string",
      event_data: "string", // JSON
      timestamp: "string",
      version: "number",
    },
    primaryIndex: { hashKey: "pk", rangeKey: "sk" },
    globalIndexes: {
      EventTypeIndex: {
        hashKey: "event_type",
        rangeKey: "timestamp",
      },
    },
    timeToLiveAttribute: "ttl",
  });

  // Redis ElastiCache para cache
  const cache = new Cache(stack, "Cache", {
    engine: "redis",
    nodeType: "cache.t3.micro",
    numNodes: 1,
  });

  // Outputs
  stack.addOutputs({
    DatabaseUrl: database.url,
    DatabaseSecretArn: database.secretArn,
    EventStoreName: eventStore.name,
    CacheEndpoint: cache.endpoint,
  });

  return {
    database,
    eventStore,
    cache,
  };
} 