import Redis from 'ioredis'
import { EventEmitter } from 'events'
import { config } from './config'

class NotificationEventBus {
  private redisSub: Redis | null = null
  private emitter = new EventEmitter()
  private subscribedTopics = new Set<string>()

  constructor() {
    this.initRedis()
  }

  private initRedis() {
    try {
      this.redisSub = new Redis(config.redisUrl, {
        maxRetriesPerRequest: null,
        retryStrategy: (times) => Math.min(times * 200, 3000)
      })

      this.redisSub.on('ready', () => {
        console.log('[Notification Service EventBus] Connected to Redis.')
        for (const topic of this.subscribedTopics) {
          this.redisSub?.subscribe(topic)
        }
      })

      this.redisSub.on('message', (channel, message) => {
        try {
          const parsed = JSON.parse(message)
          this.emitter.emit(channel, parsed.payload ?? parsed)
        } catch {
          this.emitter.emit(channel, message)
        }
      })

      this.redisSub.on('error', (_err) => {
        // Handled silently
      })
    } catch {}
  }

  subscribe(topic: string, handler: (payload: any) => void) {
    this.subscribedTopics.add(topic)
    this.emitter.on(topic, handler)
    if (this.redisSub && this.redisSub.status === 'ready') {
      this.redisSub.subscribe(topic)
    }
  }
}

export const eventBus = new NotificationEventBus()
