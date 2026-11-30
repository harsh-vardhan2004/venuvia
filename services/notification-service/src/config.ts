import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.NOTIFICATION_PORT || '5007', 10),
  databaseUrl: process.env.DATABASE_URL_NOTIFICATION || (process.env.DATABASE_URL?.startsWith('postgresql') ? process.env.DATABASE_URL : 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_notification'),
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379'
}
