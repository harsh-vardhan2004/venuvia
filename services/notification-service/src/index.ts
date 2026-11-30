import { app } from './app'
import { config } from './config'
import { prisma } from './prisma'

const server = app.listen(config.port, () => {
  console.log(`
  🔔 ================================================= 🔔
     VENUVIA NOTIFICATION SERVICE STARTED
     Port        : ${config.port}
     Environment : ${config.env}
     Database    : ${config.databaseUrl.includes('postgres') ? 'PostgreSQL' : 'SQLite'}
     Health Check: http://localhost:${config.port}/health
  🔔 ================================================= 🔔
  `)
})

async function gracefulShutdown(signal: string) {
  console.log(`[Notification Service] Received ${signal}. Shutting down cleanly...`)
  server.close(async () => {
    await prisma.$disconnect()
    console.log('[Notification Service] Database disconnected. Process terminated.')
    process.exit(0)
  })
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
process.on('SIGINT', () => gracefulShutdown('SIGINT'))
