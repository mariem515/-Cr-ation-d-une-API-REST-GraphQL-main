const crypto = require('crypto');
const dbPromise = require('../db');
const { getUserById } = require('./userService');

const toJson = (doc) => (doc ? doc.toJSON() : null);

const getAllDevices = async () => {
  const db = await dbPromise;
  return (await db.devices.find().exec()).map(d => d.toJSON());
};

const getDevicesByUser = async (userId) => {
  const db = await dbPromise;
  return (await db.devices.find({
    selector: { userId }
  }).exec()).map(d => d.toJSON());
};

const getDeviceById = async (id) => {
  const db = await dbPromise;
  return toJson(await db.devices.findOne(id).exec());
};

const createDevice = async ({ userId, name, type, serialNumber, status }) => {
  const user = await getUserById(userId);
  if (!user) throw new Error('Utilisateur introuvable');

  const db = await dbPromise;
  const device = await db.devices.insert({
    id: crypto.randomUUID(),
    userId,
    name,
    type,
    serialNumber,
    status
  });

  return device.toJSON();
};

const updateDevice = async ({ id, name, type, serialNumber, status }) => {
  const db = await dbPromise;
  const doc = await db.devices.findOne(id).exec();
  if (!doc) return null;

  return (await doc.incrementalPatch({
    name,
    type,
    serialNumber,
    status
  })).toJSON();
};

const deleteDevice = async (id) => {
  const db = await dbPromise;
  const doc = await db.devices.findOne(id).exec();
  if (!doc) return false;

  await doc.remove();
  return true;
};

module.exports = {
  getAllDevices,
  getDevicesByUser,
  getDeviceById,
  createDevice,
  updateDevice,
  deleteDevice
};