const s = require('../services/userService');
const { getDevicesByUser } = require('../services/deviceService');

module.exports = {
  user:       ({ id }) => s.getUserById(id),
  users:      ()       => s.getAllUsers(),
  addUser:    (args)   => s.createUser(args),
  updateUser: (args)   => s.updateUser(args),
  deleteUser: ({ id }) => s.deleteUser(id),
};