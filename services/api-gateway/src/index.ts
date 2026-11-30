import { app } from './app'
import { config } from './config'

const server = app.listen(config.port, () => {
  console.log(`
  🌐 ================================================= 🌐
     VENUVIA API GATEWAY STARTED
     Port             : ${config.port}
     Environment      : ${config.env}
     Client URL       : ${config.clientUrl}
     Health Check     : http://localhost:${config.port}/api/health
     Downstream Routes:
       - Auth         : ${config.services.auth}
       - User         : ${config.services.user}
       - Event        : ${config.services.event}
       - Booking      : ${config.services.booking}
       - Organizer    : ${config.services.organizer}
       - Notification : ${config.services.notification}
  🌐 ================================================= 🌐
  `)
})

function gracefulShutdown(signal: string) {
  console.log(`[API Gateway] Received ${signal}. Shutting down cleanly...`)
  server.close(() => {
    console.log('[API Gateway] HTTP server closed.')
    process.exit(0)
  })
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
process.on('SIGINT', () => gracefulShutdown('SIGINT'))
