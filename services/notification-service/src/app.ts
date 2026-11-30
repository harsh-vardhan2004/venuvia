import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { notificationRouter } from './routes/notification.routes'
import { eventBus } from './eventBus'
import { NotificationService } from './services/notification.service'
import { SystemEventTopic } from '@venuvia/shared'

export const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// Subscribe to Cross-Service Events via EventBus
eventBus.subscribe(SystemEventTopic.USER_REGISTERED, (payload: any) => {
  NotificationService.handleUserRegistered(payload).catch((err) => {
    console.error('[Notification Service] Error handling user.registered:', err.message)
  })
})

eventBus.subscribe(SystemEventTopic.ORDER_COMPLETED, (payload: any) => {
  NotificationService.handleOrderCompleted(payload).catch((err) => {
    console.error('[Notification Service] Error handling order.completed:', err.message)
  })
})

eventBus.subscribe(SystemEventTopic.TICKET_CHECKED_IN, (payload: any) => {
  NotificationService.handleTicketCheckedIn(payload).catch((err) => {
    console.error('[Notification Service] Error handling ticket.checked_in:', err.message)
  })
})

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'UP',
    service: 'Venuvia Notification Service',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

app.use('/notifications', notificationRouter)
app.use('/', notificationRouter)

// Error Handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || (err.status >= 400 && err.status < 600 ? err.status : 500)
  const code = err.code || (statusCode === 400 ? 'VALIDATION_ERROR' : 'INTERNAL_SERVER_ERROR')
  
  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: err.message || 'Notification Service error',
      details: err.errors || err.details,
      timestamp: new Date().toISOString()
    }
  })
})
