import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  bill: { type: mongoose.Schema.Types.ObjectId, ref: 'Bill', required: true },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  amount: { type: Number, required: true },
  status: { type: String, enum: ['created', 'verified', 'failed'], default: 'created' }
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);
