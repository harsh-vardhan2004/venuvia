import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.AUTH_PORT || '5002', 10),
  databaseUrl: process.env.DATABASE_URL_AUTH || (process.env.DATABASE_URL?.startsWith('postgresql') ? process.env.DATABASE_URL : 'postgresql://postgres:postgrespassword@localhost:5432/venuvia_auth'),
  jwtSecret: process.env.JWT_SECRET || 'venuvia_development_jwt_secret_key_super_secure_32_chars_long',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  userServiceUrl: process.env.USER_SERVICE_URL || 'http://localhost:5003',
  notificationServiceUrl: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5007'
}
