import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { organizerRouter } from './routes/organizer.routes'

export const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'UP',
    service: 'Venuvia Organizer Service',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

app.use('/organizer', organizerRouter)
app.use('/', organizerRouter)

// Error Handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || (err.status >= 400 && err.status < 600 ? err.status : 500)
  const code = err.code || (statusCode === 400 ? 'VALIDATION_ERROR' : 'INTERNAL_SERVER_ERROR')
  
  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: err.message || 'Organizer Service error',
      details: err.errors || err.details,
      timestamp: new Date().toISOString()
    }
  })
})
