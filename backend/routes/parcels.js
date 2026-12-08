const router = require('express').Router();
const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const parcelEvents = require('../events/parcelEvents');
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
const calcCharge = (kg, type) => Math.round((50 + 20 * kg) * (type === 'express' ? 1.5 : 1));
const POP = ['originHubId', 'name city'];

router.post('/', authGuard, authorize('customer'), validateParcel, wrap(async (req, res) => {
  const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;
  const hub = await Hub.findById(originHubId);
  if (!hub || !hub.isOperational) return res.status(400).json({ success: false, message: 'Origin hub does not exist or is not operational' });
  const trackingId = `SP${Date.now()}${Math.floor(1000 + Math.random() * 9000)}`;
  const parcel = await Parcel.create({ trackingId, customerId: req.user.id, originHubId, destinationCity: destinationCity.trim(), weightKg, serviceType, charge: calcCharge(weightKg, serviceType) });
  const customer = await Customer.findById(req.user.id);
  parcelEvents.emit('parcel-booked', { trackingId, destinationCity: parcel.destinationCity, customerEmail: customer?.email });
  res.status(201).json({ success: true, parcel }); // does not wait for notification
}));

router.get('/my', authGuard, authorize('customer'), wrap(async (req, res) => {
  const parcels = await Parcel.find({ customerId: req.user.id }).sort({ createdAt: -1 }).populate(...POP);
  res.json({ success: true, parcels });
}));

router.patch('/:id/cancel', authGuard, authorize('customer'), wrap(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  if (String(parcel.customerId) !== req.user.id) return res.status(403).json({ success: false, message: 'You can only cancel your own parcels' });
  if (parcel.status !== 'booked') return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
  parcel.status = 'cancelled';
  await parcel.save();
  await parcel.populate(...POP);
  res.json({ success: true, parcel });
}));

router.patch('/:id/status', authGuard, authorize('agent'), wrap(async (req, res) => {
  const parcel = await Parcel.findById(req.params.id);
  if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });
  const next = req.body.status;
  if (FLOW.indexOf(next) !== FLOW.indexOf(parcel.status) + 1 || FLOW.indexOf(parcel.status) < 0)
    return res.status(400).json({ success: false, message: `Cannot move from ${parcel.status} to ${next}` });
  parcel.status = next;
  await parcel.save();
  res.json({ success: true, parcel });
}));

router.get('/', authGuard, authorize('agent'), wrap(async (req, res) => {
  const parcels = await Parcel.find()
    .sort({ createdAt: -1 })
    .populate('originHubId', 'name city')
    .populate('customerId', 'name email');
  res.json({ success: true, parcels });
}));
module.exports = router;
