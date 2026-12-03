import Event from '../models/Event.js';
import Booking from '../models/Booking.js';

export async function listEvents(req, res) {
  const filter = req.user?.role === 'SUPER_ADMIN' ? {} :
    req.user?.role === 'ORGANISER' ? { organiser: req.user._id } : { status: 'PUBLISHED' };
  const events = await Event.find(filter).populate('organiser', 'name').sort({ date: 1 });
  res.json({ events });
}
export async function createEvent(req, res) {
  const { title, description, venue, date, capacity, status } = req.body;
  if (!title || !description || !venue || !date || !Number.isInteger(Number(capacity)) || Number(capacity) < 1)
    return res.status(400).json({ message: 'Please provide valid event details and capacity' });
  const event = await Event.create({ title, description, venue, date, capacity: Number(capacity),
    status: status === 'PUBLISHED' ? 'PUBLISHED' : 'DRAFT', organiser: req.user._id });
  res.status(201).json({ event });
}
export async function updateEvent(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (req.user.role !== 'SUPER_ADMIN' && String(event.organiser) !== String(req.user._id))
    return res.status(403).json({ message: 'Not your event' });
  const { title, description, venue, date, capacity, status } = req.body;
  if (capacity !== undefined && Number(capacity) < event.bookedSeats)
    return res.status(400).json({ message: 'Capacity cannot be lower than confirmed bookings' });
  const updates = { title, description, venue, date };
  for (const key of Object.keys(updates)) {
    if (updates[key] === undefined) delete updates[key];
  }
  if (capacity !== undefined) updates.capacity = Number(capacity);
  if (status !== undefined) updates.status = status;
  Object.assign(event, updates);
  await event.save();
  res.json({ event });
}
export async function deleteEvent(req, res) {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (req.user.role !== 'SUPER_ADMIN' && String(event.organiser) !== String(req.user._id))
    return res.status(403).json({ message: 'Not your event' });
  if (event.bookedSeats > 0) return res.status(400).json({ message: 'Cancel confirmed bookings before deleting this event' });
  await event.deleteOne();
  res.json({ message: 'Event deleted' });
}
