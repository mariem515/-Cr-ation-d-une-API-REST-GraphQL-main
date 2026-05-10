const { createRxDatabase } = require('rxdb');
const { getRxStorageMemory } = require('rxdb/plugins/storage-memory');
const { wrappedValidateAjvStorage } = require('rxdb/plugins/validate-ajv');
const { randomUUID } = require('crypto');

const userSchema = {
  title: 'user schema',
  version: 0,
  primaryKey: 'id',
  type: 'object',
  properties: {
    id: { type: 'string', maxLength: 100 },
    name: { type: 'string', minLength: 1, maxLength: 120 },
    email: { type: 'string', minLength: 3, maxLength: 190 },
    password: { type: 'string', minLength: 1, maxLength: 255 }
  },
  required: ['id', 'name', 'email', 'password'],
  indexes: ['email']
};

const deviceSchema = {
  title: 'device schema',
  version: 0,
  primaryKey: 'id',
  type: 'object',
  properties: {
    id: { type: 'string', maxLength: 100 },
    userId: { type: 'string', maxLength: 100 },
    name: { type: 'string', maxLength: 200 },
    type: { type: 'string', enum: ['laptop', 'smartphone', 'tablet', 'server'] },
    serialNumber: { type: 'string', maxLength: 200 },
    status: { type: 'string', enum: ['active', 'inactive', 'maintenance'] }
  },
  required: ['id', 'userId', 'name', 'type', 'serialNumber', 'status'],
  indexes: ['userId']
};

async function initDatabase() {
  const storage = wrappedValidateAjvStorage({
    storage: getRxStorageMemory()
  });

  const db = await createRxDatabase({
    name: 'usersdb',
    storage
  });

  await db.addCollections({
    users: { schema: userSchema },
    devices: { schema: deviceSchema }
  });

  return {
    db,
    users: db.users,
    devices: db.devices,
    createId: () => randomUUID()
  };
}

module.exports = initDatabase();