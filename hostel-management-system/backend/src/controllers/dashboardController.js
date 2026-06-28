import Customer from '../models/Customer.js';
import Room from '../models/Room.js';
import Booking from '../models/Booking.js';
import Bill from '../models/Bill.js';
import ServiceRequest from '../models/ServiceRequest.js';

export async function dashboardStats(req, res) {
  const start = new Date(); start.setHours(0,0,0,0);
  const end = new Date(); end.setHours(23,59,59,999);
  const [totalCustomers,totalRooms,availableRooms,bookedRooms,todayCheckIns,todayCheckOuts,revenueAgg,pendingServiceRequests] = await Promise.all([
    Customer.countDocuments(), Room.countDocuments(), Room.countDocuments({status:'available'}), Room.countDocuments({status:'booked'}),
    Booking.countDocuments({status:'checked-in', updatedAt: {$gte:start,$lte:end}}), Booking.countDocuments({status:'checked-out', updatedAt: {$gte:start,$lte:end}}),
    Bill.aggregate([{ $match:{ status:'paid'} }, { $group:{ _id:null, total:{ $sum:'$totalAmount'} }}]), ServiceRequest.countDocuments({status:'pending'})
  ]);
  res.json({ totalCustomers,totalRooms,availableRooms,bookedRooms,todayCheckIns,todayCheckOuts,totalRevenue: revenueAgg[0]?.total || 0,pendingServiceRequests });
}
