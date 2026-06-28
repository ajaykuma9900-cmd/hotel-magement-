import express from 'express';
import { body } from 'express-validator';
import { sendCustomEmail } from '../controllers/emailController.js';
import { authorize, protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
const router = express.Router();
router.post('/send', protect, authorize('admin'), [body('to').isEmail(), body('subject').trim().notEmpty(), body('message').trim().notEmpty()], validate, sendCustomEmail);
export default router;
