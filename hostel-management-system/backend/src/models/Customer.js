import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  address: { type: String, trim: true },
  idProofType: { type: String, trim: true },
  idProofNumber: { type: String, trim: true }
}, { timestamps: true });

export default mongoose.model('Customer', customerSchema);
