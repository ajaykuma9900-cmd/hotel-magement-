import express from 'express';
import { body } from 'express-validator';
import { createOrder, verifyPayment } from '../controllers/paymentController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
const router = express.Router();
router.post('/create-order', protect, [body('billId').isMongoId()], validate, createOrder);
router.post('/verify', protect, verifyPayment);
export default router;
