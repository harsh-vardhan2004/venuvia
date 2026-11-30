import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { userRouter } from './routes/user.routes'
import { eventBus } from './eventBus'
import { UserService } from './services/user.service'
import { SystemEventTopic } from '@venuvia/shared'

export const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// Subscribe to User Registered event
eventBus.subscribe(SystemEventTopic.USER_REGISTERED, async (payload: any) => {
  try {
    await UserService.createOrUpdateProfile({
      id: payload.userId,
      email: payload.email,
      name: payload.name
    })
    console.log(`[User Service] Profile created for user ${payload.email} via EventBus.`)
  } catch (err: any) {
    console.error(`[User Service] Error handling user.registered event:`, err.message)
  }
})

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'UP',
    service: 'Venuvia User Service',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

app.use('/users', userRouter)
app.use('/', userRouter)

// Error Handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || (err.status >= 400 && err.status < 600 ? err.status : 500)
  const code = err.code || (statusCode === 400 ? 'VALIDATION_ERROR' : 'INTERNAL_SERVER_ERROR')
  
  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: err.message || 'User Service error',
      details: err.errors || err.details,
      timestamp: new Date().toISOString()
    }
  })
})
