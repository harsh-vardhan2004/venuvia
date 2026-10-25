import { app } from './app'
import { config } from './config'
import { prisma } from './prisma'

const server = app.listen(config.port, () => {
  console.log(`
  ✨ ================================================= ✨
     VENUVIA API SERVER STARTED
     Environment : ${config.env}
     Port        : ${config.port}
     URL         : ${config.apiUrl}
     Client URL  : ${config.clientUrl}
     Health Check: ${config.apiUrl}/api/health
  ✨ ================================================= ✨
  `)
})

// Graceful shutdown
async function gracefulShutdown(signal: string) {
  console.log(`Received ${signal}. Shutting down gracefully...`)
  server.close(async () => {
    await prisma.$disconnect()
    console.log('Database disconnected. Process terminated.')
    process.exit(0)
  })
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
process.on('SIGINT', () => gracefulShutdown('SIGINT'))
