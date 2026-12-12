const net = require('node:net');
const path = require('node:path');

const listen = net.Server.prototype.listen;
net.Server.prototype.listen = function (port, ...args) {
  net.Server.prototype.listen = listen;
  return listen.call(this, port, 'localhost', ...args);
};

require(path.resolve('.runtime/sut/backend/server.js'));
