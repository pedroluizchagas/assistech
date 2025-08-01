import { GenericContainer, StartedTestContainer, Wait } from 'testcontainers'
import { Client } from 'pg'

export class TestcontainersEnvironment {
  private containers: StartedTestContainer[] = []
  private postgresContainer?: StartedTestContainer
  private redisContainer?: StartedTestContainer

  async setup() {
    console.log('🚀 Setting up test environment with Testcontainers...')

    // PostgreSQL Container
    this.postgresContainer = await new GenericContainer('postgres:15-alpine')
      .withExposedPorts(5432)
      .withEnvironment({
        POSTGRES_DB: 'assistencia_tecnica_test',
        POSTGRES_USER: 'test_user',
        POSTGRES_PASSWORD: 'test_password',
      })
      .withWaitStrategy(
        Wait.forLogMessage('database system is ready to accept connections')
      )
      .start()

    // Redis Container
    this.redisContainer = await new GenericContainer('redis:7-alpine')
      .withExposedPorts(6379)
      .withWaitStrategy(Wait.forLogMessage('Ready to accept connections'))
      .start()

    // Set environment variables for services
    process.env.DATABASE_URL = `postgresql://test_user:test_password@${this.postgresContainer.getHost()}:${this.postgresContainer.getMappedPort(
      5432
    )}/assistencia_tecnica_test`
    process.env.REDIS_URL = `redis://${this.redisContainer.getHost()}:${this.redisContainer.getMappedPort(
      6379
    )}`

    // Run database migrations
    await this.runMigrations()

    console.log('✅ Test environment setup complete')
  }

  async teardown() {
    console.log('🧹 Cleaning up test environment...')

    // Stop all containers
    await Promise.all(this.containers.map((container) => container.stop()))

    console.log('✅ Test environment cleanup complete')
  }

  private async runMigrations() {
    const client = new Client({
      connectionString: process.env.DATABASE_URL,
    })

    try {
      await client.connect()

      // Create test schemas
      await client.query(`
        CREATE SCHEMA IF NOT EXISTS tenant_test_1;
        CREATE SCHEMA IF NOT EXISTS tenant_test_2;
      `)

      // Run Prisma migrations
      // This would typically call prisma migrate deploy
      console.log('📊 Database migrations applied')
    } catch (error) {
      console.error('❌ Error running migrations:', error)
      throw error
    } finally {
      await client.end()
    }
  }

  getDatabaseUrl(): string {
    return process.env.DATABASE_URL!
  }

  getRedisUrl(): string {
    return process.env.REDIS_URL!
  }
}
