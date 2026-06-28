import express from 'express';
import { body } from 'express-validator';
import { generateBill } from '../controllers/billController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
const router = express.Router();
router.post('/generate', protect, authorize('admin'), [body('bookingId').isMongoId()], validate, generateBill);
export default router;
