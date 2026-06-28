import express from 'express';
import { body } from 'express-validator';
import { createServiceRequest } from '../controllers/serviceController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
const router = express.Router();
router.post('/', protect, [body('customer').isMongoId(), body('category').trim().notEmpty(), body('description').trim().notEmpty()], validate, createServiceRequest);
export default router;
