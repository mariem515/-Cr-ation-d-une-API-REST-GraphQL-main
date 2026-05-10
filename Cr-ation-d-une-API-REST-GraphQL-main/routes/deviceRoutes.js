const router = require('express').Router();
const s = require('../services/deviceService');

router.get('/', async (req, res) => {
  res.json(await s.getAllDevices());
});

router.get('/user/:userId', async (req, res) => {
  res.json(await s.getDevicesByUser(req.params.userId));
});

router.get('/:id', async (req, res) => {
  const d = await s.getDeviceById(req.params.id);
  if (!d) return res.status(404).json({ error: 'Device non trouvé' });
  res.json(d);
});

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await s.createDevice(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  const d = await s.updateDevice({ id: req.params.id, ...req.body });
  if (!d) return res.status(404).json({ error: 'Device non trouvé' });
  res.json(d);
});

router.delete('/:id', async (req, res) => {
  const ok = await s.deleteDevice(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Device non trouvé' });
  res.json({ message: 'success' });
});

module.exports = router;