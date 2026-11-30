import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.ORGANIZER_PORT || '5006', 10),
  databaseUrl: process.env.DATABASE_URL_ORGANIZER || (process.env.DATABASE_URL?.startsWith('postgresql') ? process.env.DATABASE_URL : 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_organizer'),
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  eventServiceUrl: process.env.EVENT_SERVICE_URL || 'http://localhost:5004',
  bookingServiceUrl: process.env.BOOKING_SERVICE_URL || 'http://localhost:5005'
}
