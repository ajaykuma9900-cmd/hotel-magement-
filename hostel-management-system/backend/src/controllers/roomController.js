import QRCode from 'qrcode';
import Booking from '../models/Booking.js';
import Room from '../models/Room.js';

export async function seedRooms(req, res) {
  const count = await Room.countDocuments();
  if (count) return res.json({ message: 'Rooms already exist' });
  const rooms = await Room.insertMany(Array.from({ length: 20 }).map((_, i) => ({
    roomNumber: String(101 + i), type: i % 4 === 0 ? 'deluxe' : i % 3 === 0 ? 'double' : 'single', pricePerNight: i % 4 === 0 ? 2200 : 1200, capacity: i % 3 === 0 ? 2 : 1
  })));
  res.status(201).json(rooms);
}
export async function availability(req, res) {
  const rooms = await Room.find({ status: 'available' }).sort('roomNumber');
  res.json(rooms);
}
export async function bookRoom(req, res) {
  const { customer, room, checkInDate, checkOutDate } = req.body;
  const roomDoc = await Room.findById(room);
  if (!roomDoc || roomDoc.status !== 'available') return res.status(400).json({ message: 'Room not available' });
  const booking = await Booking.create({ customer, room, checkInDate, checkOutDate });
  booking.qrCode = await QRCode.toDataURL(`booking:${booking._id}`);
  await booking.save();
  roomDoc.status = 'booked';
  await roomDoc.save();
  res.status(201).json(booking);
}
