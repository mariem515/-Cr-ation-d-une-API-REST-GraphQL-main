const router = require('express').Router();
const s = require('../services/userService');

router.get('/', async (req, res) => {
  res.json(await s.getAllUsers());
});

router.get('/:id', async (req, res) => {
  const u = await s.getUserById(req.params.id);
  if (!u) return res.status(404).json({ error: 'Utilisateur non trouvé' });
  res.json(u);
});

router.post('/', async (req, res) => {
  try {
    res.status(201).json(await s.createUser(req.body));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.put('/:id', async (req, res) => {
  const u = await s.updateUser({ id: req.params.id, ...req.body });
  if (!u) return res.status(404).json({ error: 'Utilisateur non trouvé' });
  res.json(u);
});

router.delete('/:id', async (req, res) => {
  const ok = await s.deleteUser(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Utilisateur non trouvé' });
  res.json({ message: 'success' });
});

module.exports = router;