import Bill from '../models/Bill.js';
import Booking from '../models/Booking.js';

export async function generateBill(req, res) {
  const { bookingId, serviceCharge = 0 } = req.body;
  const booking = await Booking.findById(bookingId).populate('room');
  if (!booking) return res.status(404).json({ message: 'Booking not found' });
  const nights = Math.max(1, Math.ceil((new Date(booking.checkOutDate) - new Date(booking.checkInDate)) / 86400000));
  const roomCharge = nights * booking.room.pricePerNight;
  const tax = Math.round((roomCharge + Number(serviceCharge)) * 0.18);
  const totalAmount = roomCharge + Number(serviceCharge) + tax;
  const bill = await Bill.create({ booking: bookingId, roomCharge, serviceCharge, tax, totalAmount });
  res.status(201).json(bill);
}
