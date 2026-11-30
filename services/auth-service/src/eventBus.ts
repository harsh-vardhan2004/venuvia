import Redis from 'ioredis'
import { EventEmitter } from 'events'
import { config } from './config'

class EventBusService {
  private redisPub: Redis | null = null
  private redisSub: Redis | null = null
  private emitter = new EventEmitter()
  private isConnected = false

  constructor() {
    this.initRedis()
  }

  private initRedis() {
    try {
      this.redisPub = new Redis(config.redisUrl, {
        maxRetriesPerRequest: 1,
        retryStrategy: () => null,
        lazyConnect: true
      })
      this.redisSub = new Redis(config.redisUrl, {
        maxRetriesPerRequest: 1,
        retryStrategy: () => null,
        lazyConnect: true
      })

      this.redisPub.connect().then(() => {
        this.isConnected = true
        console.log('[Auth Service EventBus] Connected to Redis.')
      }).catch(() => {
        console.log('[Auth Service EventBus] Redis unavailable, using in-memory event bus.')
      })

      this.redisPub.on('error', () => {
        this.isConnected = false
      })
    } catch {
      this.isConnected = false
    }
  }

  async publish(topic: string, payload: any): Promise<void> {
    const message = JSON.stringify({
      topic,
      payload,
      timestamp: new Date().toISOString()
    })

    if (this.isConnected && this.redisPub) {
      try {
        await this.redisPub.publish(topic, message)
        return
      } catch {
        // Fall back to in-memory
      }
    }

    this.emitter.emit(topic, payload)
  }

  subscribe(topic: string, handler: (payload: any) => void) {
    if (this.isConnected && this.redisSub) {
      this.redisSub.subscribe(topic)
      this.redisSub.on('message', (channel, message) => {
        if (channel === topic) {
          try {
            const parsed = JSON.parse(message)
            handler(parsed.payload)
          } catch {}
        }
      })
    } else {
      this.emitter.on(topic, handler)
    }
  }
}

export const eventBus = new EventBusService()
