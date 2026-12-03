import Booking from '../models/Booking.js';
import Event from '../models/Event.js';

export async function createBooking(req, res) {
  const eventId = req.params.eventId;
  const event = await Event.findOne({ _id: eventId, status: 'PUBLISHED' });
  if (!event) return res.status(404).json({ message: 'Published event not found' });
  try {
    const seatUpdate = await Event.updateOne(
      { _id: eventId, status: 'PUBLISHED', $expr: { $lt: ['$bookedSeats', '$capacity'] } },
      { $inc: { bookedSeats: 1 } }
    );
    if (seatUpdate.modifiedCount !== 1) return res.status(409).json({ message: 'No seats available' });
    try {
      const booking = await Booking.create({ event: eventId, participant: req.user._id });
      return res.status(201).json({ booking });
    } catch (err) {
      await Event.updateOne({ _id: eventId }, { $inc: { bookedSeats: -1 } });
      if (err.code === 11000) return res.status(409).json({ message: 'You have already booked this event' });
      throw err;
    }
  } catch (err) { return res.status(500).json({ message: 'Booking could not be completed' }); }
}
export async function myBookings(req, res) {
  const bookings = await Booking.find({ participant: req.user._id }).populate('event').sort({ createdAt: -1 });
  res.json({ bookings });
}
export async function cancelBooking(req, res) {
  const booking = await Booking.findOne({ _id: req.params.id, participant: req.user._id });
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  if (booking.status === 'CANCELLED') return res.status(400).json({ message: 'Booking is already cancelled' });
  booking.status = 'CANCELLED';
  await booking.save();
  await Event.updateOne({ _id: booking.event }, { $inc: { bookedSeats: -1 } });
  res.json({ message: 'Booking cancelled' });
}
