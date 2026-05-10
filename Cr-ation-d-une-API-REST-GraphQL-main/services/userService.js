const crypto = require('crypto');
const dbPromise = require('../db');

const toJson = (doc) => (doc ? doc.toJSON() : null);

const getAllUsers = async () => {
  const db = await dbPromise;
  return (await db.users.find().exec()).map(d => d.toJSON());
};

const getUserById = async (id) => {
  const db = await dbPromise;
  return toJson(await db.users.findOne(id).exec());
};

const createUser = async ({ name, email, password }) => {
  const db = await dbPromise;
  const user = await db.users.insert({
    id: crypto.randomUUID(),
    name,
    email,
    password
  });
  return user.toJSON();
};

const updateUser = async ({ id, name, email, password }) => {
  const db = await dbPromise;
  const doc = await db.users.findOne(id).exec();
  if (!doc) return null;

  return (await doc.incrementalPatch({
    name,
    email,
    password
  })).toJSON();
};

const deleteUser = async (id) => {
  const db = await dbPromise;
  const doc = await db.users.findOne(id).exec();
  if (!doc) return false;

  const devices = await db.devices.find({
    selector: { userId: id }
  }).exec();

  for (const d of devices) await d.remove();

  await doc.remove();
  return true;
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };