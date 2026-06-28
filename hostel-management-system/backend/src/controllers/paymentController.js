import crypto from 'crypto';
import Bill from '../models/Bill.js';
import Payment from '../models/Payment.js';
import { razorpay } from '../config/razorpay.js';

export async function createOrder(req, res) {
  const bill = await Bill.findById(req.body.billId);
  if (!bill) return res.status(404).json({ message: 'Bill not found' });
  const order = await razorpay.orders.create({ amount: bill.totalAmount * 100, currency: 'INR', receipt: `bill_${bill._id}` });
  const payment = await Payment.create({ bill: bill._id, razorpayOrderId: order.id, amount: bill.totalAmount, status: 'created' });
  res.status(201).json({ order, payment });
}
export async function verifyPayment(req, res) {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expected = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex');
  if (expected !== razorpay_signature) return res.status(400).json({ message: 'Payment verification failed' });
  const payment = await Payment.findOneAndUpdate({ razorpayOrderId: razorpay_order_id }, { razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature, status: 'verified' }, { new: true });
  if (payment) await Bill.findByIdAndUpdate(payment.bill, { status: 'paid' });
  res.json({ message: 'Payment verified', payment });
}
