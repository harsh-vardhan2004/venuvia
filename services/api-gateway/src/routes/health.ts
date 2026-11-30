import { Router, Request, Response } from 'express'
import { config } from '../config'

export const healthRouter = Router()

interface ServiceStatus {
  service: string
  url: string
  status: 'UP' | 'DOWN'
  latencyMs?: number
  error?: string
}

async function pingService(name: string, url: string): Promise<ServiceStatus> {
  const start = Date.now()
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 2000)

    const res = await fetch(`${url}/health`, {
      signal: controller.signal
    })
    clearTimeout(timeout)

    return {
      service: name,
      url,
      status: res.ok ? 'UP' : 'DOWN',
      latencyMs: Date.now() - start
    }
  } catch (err: any) {
    return {
      service: name,
      url,
      status: 'DOWN',
      latencyMs: Date.now() - start,
      error: err.message || 'Connection refused'
    }
  }
}

healthRouter.get('/', async (_req: Request, res: Response) => {
  const servicesToCheck = [
    { name: 'Auth Service', url: config.services.auth },
    { name: 'User Service', url: config.services.user },
    { name: 'Event Service', url: config.services.event },
    { name: 'Booking Service', url: config.services.booking },
    { name: 'Organizer Service', url: config.services.organizer },
    { name: 'Notification Service', url: config.services.notification }
  ]

  const results = await Promise.all(
    servicesToCheck.map((s) => pingService(s.name, s.url))
  )

  const allUp = results.every((r) => r.status === 'UP')

  res.status(allUp ? 200 : 207).json({
    status: allUp ? 'healthy' : 'degraded',
    gateway: {
      service: 'Venuvia API Gateway',
      version: '1.0.0',
      uptime: process.uptime(),
      port: config.port,
      environment: config.env
    },
    microservices: results,
    timestamp: new Date().toISOString()
  })
})
