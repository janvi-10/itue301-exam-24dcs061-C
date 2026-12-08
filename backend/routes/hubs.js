const router = require('express').Router();
const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const cache = new NodeCache({ stdTTL: 60 });
const KEY = 'hubs:all';
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', wrap(async (req, res) => {
  const hit = cache.get(KEY);
  if (hit) { res.set('X-Cache', 'HIT'); return res.json({ success: true, hubs: hit }); }
  const hubs = await Hub.find().sort('city').lean();
  cache.set(KEY, hubs);
  res.set('X-Cache', 'MISS');
  res.json({ success: true, hubs });
}));

router.patch('/:id', authGuard, authorize('agent'), wrap(async (req, res) => {
  const hub = await Hub.findById(req.params.id);
  if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });
  hub.isOperational = !hub.isOperational;
  await hub.save();
  cache.del(KEY);
  res.json({ success: true, hub });
}));
module.exports = router;
