import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.BOOKING_PORT || '5005', 10),
  databaseUrl: process.env.DATABASE_URL_BOOKING || (process.env.DATABASE_URL?.startsWith('postgresql') ? process.env.DATABASE_URL : 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_booking'),
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  eventServiceUrl: process.env.EVENT_SERVICE_URL || 'http://localhost:5004'
}
