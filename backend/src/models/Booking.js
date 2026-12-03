import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  participant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['CONFIRMED', 'CANCELLED'], default: 'CONFIRMED' }
}, { timestamps: true });
bookingSchema.index({ event: 1, participant: 1 }, { unique: true });
export default mongoose.model('Booking', bookingSchema);
