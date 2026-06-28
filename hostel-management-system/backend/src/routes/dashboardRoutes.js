import express from 'express';
import { dashboardStats } from '../controllers/dashboardController.js';
import { authorize, protect } from '../middleware/auth.js';
const router = express.Router();
router.get('/stats', protect, authorize('admin'), dashboardStats);
export default router;
