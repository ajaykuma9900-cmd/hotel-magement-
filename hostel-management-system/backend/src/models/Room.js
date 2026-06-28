import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, enum: ['single', 'double', 'deluxe', 'dormitory'], default: 'single' },
  pricePerNight: { type: Number, required: true, min: 0 },
  capacity: { type: Number, default: 1 },
  status: { type: String, enum: ['available', 'booked', 'maintenance'], default: 'available' }
}, { timestamps: true });

export default mongoose.model('Room', roomSchema);
