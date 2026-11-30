import { Router } from 'express'
import { AuthController } from '../controllers/auth.controller'
import { validateBody } from '../middleware/validate'
import { authenticate } from '../middleware/auth'
import {
  RegisterSchema,
  LoginSchema,
  ForgotPasswordSchema,
  ResetPasswordSchema
} from '@venuvia/shared'

const router = Router()

router.post('/register', validateBody(RegisterSchema), AuthController.register)
router.post('/login', validateBody(LoginSchema), AuthController.login)
router.post('/google', AuthController.googleLogin)
router.post('/logout', AuthController.logout)
router.get('/me', authenticate, AuthController.me)
router.post('/forgot-password', validateBody(ForgotPasswordSchema), AuthController.forgotPassword)
router.post('/reset-password', validateBody(ResetPasswordSchema), AuthController.resetPassword)

export default router
