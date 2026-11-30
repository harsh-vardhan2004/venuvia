import { Router } from 'express'
import { NotificationController } from '../controllers/notification.controller'

export const notificationRouter = Router()

notificationRouter.get('/my-notifications', NotificationController.getMyNotifications)
notificationRouter.get('/history', NotificationController.getHistory)
notificationRouter.post('/trigger', NotificationController.triggerNotification)
