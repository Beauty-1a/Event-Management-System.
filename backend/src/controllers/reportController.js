import Event from '../models/Event.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';

export async function dashboard(req, res) {
  const eventFilter = req.user.role === 'ORGANISER' ? { organiser: req.user._id } : {};
  const events = await Event.find(eventFilter);
  const eventIds = events.map(e => e._id);
  const bookingFilter = req.user.role === 'PARTICIPANT' ? { participant: req.user._id } :
    req.user.role === 'ORGANISER' ? { event: { $in: eventIds } } : {};
  const [totalBookings, confirmedBookings, totalParticipants] = await Promise.all([
    Booking.countDocuments(bookingFilter),
    Booking.countDocuments({ ...bookingFilter, status: 'CONFIRMED' }),
    User.countDocuments({ role: 'PARTICIPANT' })
  ]);
  res.json({ totalEvents: req.user.role === 'PARTICIPANT' ? 0 : events.length,
    totalBookings, confirmedBookings, totalParticipants,
    availableSeats: events.reduce((sum, e) => sum + e.capacity - e.bookedSeats, 0) });
}
