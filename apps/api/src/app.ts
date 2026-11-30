import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'
import rateLimit from 'express-rate-limit'
import path from 'path'
import fs from 'fs'
import { config } from './config'
import apiRoutes from './routes'
import { errorHandler, notFoundHandler } from './middleware/error'

export const app = express()

// Security headers
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  crossOriginOpenerPolicy: false,
  contentSecurityPolicy: false
}))

// CORS configuration
app.use(cors({
  origin: (origin, callback) => {
    // Allow server-to-server or curl requests with no origin
    if (!origin) return callback(null, true)
    
    // Allow configured client URL
    if (origin === config.clientUrl) return callback(null, true)
    
    // Allow any localhost / 127.0.0.1 port (e.g. 5173, 5174, 5175, 3000)
    if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return callback(null, true)
    }

    // Allow local LAN network addresses (e.g. 192.168.x.x, 172.x.x.x, 10.x.x.x)
    if (/^https?:\/\/(192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+|10\.\d+\.\d+\.\d+)(:\d+)?$/.test(origin)) {
      return callback(null, true)
    }

    // Fallback: in non-production, be permissive for local testing
    if (process.env.NODE_ENV !== 'production') {
      return callback(null, true)
    }

    return callback(new Error(`Origin ${origin} not allowed by CORS`))
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}))

// Request rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests from this IP. Please try again after a few minutes.'
    }
  }
})

if (process.env.NODE_ENV !== 'test') {
  app.use(limiter)
  app.use(morgan('dev'))
}

// Body parsers & cookie parser
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(cookieParser(config.cookie.secret))

// Mount primary API route tree
app.use('/api', apiRoutes)

// Serve production static web build if present
const webDistPath = path.resolve(__dirname, '../../web/dist')
if (fs.existsSync(webDistPath)) {
  app.use(express.static(webDistPath, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate')
      }
    }
  }))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next()
    }
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate')
    res.sendFile(path.join(webDistPath, 'index.html'))
  })
}

// 404 Not Found handler for remaining unhandled routes (e.g. invalid /api/*)
app.use(notFoundHandler)

// Centralized error handling
app.use(errorHandler)
