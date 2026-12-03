import { Router } from 'express';
import { dashboard } from '../controllers/reportController.js';
import { protect } from '../middleware/auth.js';
const router = Router();
router.get('/dashboard', protect, dashboard);
export default router;
