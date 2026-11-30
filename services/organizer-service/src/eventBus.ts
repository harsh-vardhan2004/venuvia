import Redis from 'ioredis'
import { EventEmitter } from 'events'
import { config } from './config'

class OrganizerEventBus {
  private redisPub: Redis | null = null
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

      this.redisPub.connect().then(() => {
        this.isConnected = true
        console.log('[Organizer Service EventBus] Connected to Redis.')
      }).catch(() => {
        console.log('[Organizer Service EventBus] Redis unavailable, using in-memory event bus.')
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
      } catch {}
    }

    this.emitter.emit(topic, payload)
  }
}

export const eventBus = new OrganizerEventBus()
