import Customer from '../models/Customer.js';

export async function createCustomer(req, res) {
  const customer = await Customer.create({ ...req.body, user: req.user?._id });
  res.status(201).json(customer);
}
export async function getCustomers(req, res) {
  const customers = await Customer.find().sort('-createdAt');
  res.json(customers);
}
export async function getCustomer(req, res) {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json(customer);
}
