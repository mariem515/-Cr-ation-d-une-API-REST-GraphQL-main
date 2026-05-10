const s = require('../services/deviceService');

module.exports = {
  device:        ({ id })       => s.getDeviceById(id),
  devicesByUser: ({ userId })   => s.getDevicesByUser(userId),
  addDevice:     (args)         => s.createDevice(args),
  updateDevice:  (args)         => s.updateDevice(args),
  deleteDevice:  ({ id })       => s.deleteDevice(id),
};