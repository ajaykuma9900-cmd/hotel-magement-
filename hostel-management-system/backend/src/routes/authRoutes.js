import express from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/authController.js';
import { loginLimiter } from '../middleware/security.js';
import { validate } from '../middleware/validate.js';
const router = express.Router();
router.post('/register', [body('name').trim().notEmpty(), body('email').isEmail().normalizeEmail(), body('password').isLength({min:6})], validate, register);
router.post('/login', loginLimiter, [body('email').isEmail().normalizeEmail(), body('password').notEmpty()], validate, login);
export default router;
