const EventEmitter = require('events');

class ParcelEmitter extends EventEmitter {}

const parcelEvents = new ParcelEmitter();

module.exports = parcelEvents;
