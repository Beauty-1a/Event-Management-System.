import { Router } from 'express';
import { createBooking, myBookings, cancelBooking } from '../controllers/bookingController.js';
import { protect, allow } from '../middleware/auth.js';
const router = Router();
router.get('/mine', protect, allow('PARTICIPANT'), myBookings);
router.post('/:eventId', protect, allow('PARTICIPANT'), createBooking);
router.patch('/:id/cancel', protect, allow('PARTICIPANT'), cancelBooking);
export default router;
