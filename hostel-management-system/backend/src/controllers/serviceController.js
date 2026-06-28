import ServiceRequest from '../models/ServiceRequest.js';

export async function createServiceRequest(req, res) {
  const request = await ServiceRequest.create(req.body);
  res.status(201).json(request);
}
