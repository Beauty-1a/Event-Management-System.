import { Router } from 'express';
import { listEvents, createEvent, updateEvent, deleteEvent } from '../controllers/eventController.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
router.get('/', protect, listEvents);
router.post('/', protect, allow('SUPER_ADMIN', 'ORGANISER'), createEvent);
router.put('/:id', protect, allow('SUPER_ADMIN', 'ORGANISER'), updateEvent);
router.delete('/:id', protect, allow('SUPER_ADMIN', 'ORGANISER'), deleteEvent);
export default router;
