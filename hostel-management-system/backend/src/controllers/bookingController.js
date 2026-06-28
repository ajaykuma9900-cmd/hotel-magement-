import Booking from '../models/Booking.js';
import Room from '../models/Room.js';

export async function getBookings(req, res) {
  const bookings = await Booking.find().populate('customer room').sort('-createdAt');
  res.json(bookings);
}
export async function checkIn(req, res) {
  const booking = await Booking.findByIdAndUpdate(req.body.bookingId, { status: 'checked-in' }, { new: true });
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  res.json(booking);
}
export async function checkOut(req, res) {
  const booking = await Booking.findByIdAndUpdate(req.body.bookingId, { status: 'checked-out' }, { new: true });
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  await Room.findByIdAndUpdate(booking.room, { status: 'available' });
  res.json(booking);
}
