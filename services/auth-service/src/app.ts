import express, { Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import { authRouter } from './routes/auth.routes'

export const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(cookieParser())
app.use(express.json())

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'))
}

// Health check endpoint
app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'UP',
    service: 'Venuvia Auth Service',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

// Auth routes (can be mounted at /auth or root for direct/proxied access)
app.use('/auth', authRouter)
app.use('/', authRouter)

// Error Handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const statusCode = err.statusCode || (err.status >= 400 && err.status < 600 ? err.status : 500)
  const code = err.code || (statusCode === 400 ? 'VALIDATION_ERROR' : 'INTERNAL_SERVER_ERROR')
  
  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message: err.message || 'Auth Service error',
      details: err.errors || err.details,
      timestamp: new Date().toISOString()
    }
  })
})
