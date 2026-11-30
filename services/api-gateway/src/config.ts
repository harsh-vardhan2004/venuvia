import path from 'path'
import dotenv from 'dotenv'

dotenv.config({ path: path.resolve(process.cwd(), '.env') })
dotenv.config({ path: path.resolve(process.cwd(), '../../.env') })

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.GATEWAY_PORT || process.env.PORT || '5001', 10),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET || 'venuvia_development_jwt_secret_key_super_secure_32_chars_long',
  
  services: {
    auth: process.env.AUTH_SERVICE_URL || 'http://localhost:5002',
    user: process.env.USER_SERVICE_URL || 'http://localhost:5003',
    event: process.env.EVENT_SERVICE_URL || 'http://localhost:5004',
    booking: process.env.BOOKING_SERVICE_URL || 'http://localhost:5005',
    organizer: process.env.ORGANIZER_SERVICE_URL || 'http://localhost:5006',
    notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5007'
  }
}
