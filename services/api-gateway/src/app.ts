import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import { config } from './config'
import { extractIdentity } from './middleware/auth'
import { errorHandler, notFoundHandler } from './middleware/error'
import { healthRouter } from './routes/health'
import { proxyRouter } from './routes/proxy'

export const app = express()

// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}))

// CORS configuration
app.use(cors({
  origin: [
    config.clientUrl,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:3000',
    'http://127.0.0.1:3000'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'x-user-id', 'x-user-role']
}))

// Rate Limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1500,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests processed by API Gateway. Please try again shortly.'
    }
  }
})

if (process.env.NODE_ENV !== 'test') {
  app.use(limiter)
  app.use(morgan('dev'))
}

app.use(cookieParser())

// Extract identity and attach headers before routing to downstream proxies
app.use(extractIdentity)

// Health check endpoint
app.use('/api/health', healthRouter)
app.use('/health', healthRouter)

// Forward microservice routes through proxyRouter
// Note: We do NOT use express.json() before http-proxy-middleware because the proxy streams raw request bodies!
app.use('/api', proxyRouter)

// 404 and Error handling
app.use(notFoundHandler)
app.use(errorHandler)
