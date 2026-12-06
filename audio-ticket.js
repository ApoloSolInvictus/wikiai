const { createHmac, timingSafeEqual } = require('node:crypto');

function signature(key, text, expires) {
  return createHmac('sha256', key).update(JSON.stringify(['wikiai-audio', expires, text])).digest();
}

function createAudioTicket(key, text) {
  const expires = Date.now() + 30 * 60 * 1000;
  return expires + '.' + signature(key, text, expires).toString('hex');
}

function verifyAudioTicket(key, text, ticket) {
  if (typeof ticket !== 'string' || !/^\d{13}\.[a-f0-9]{64}$/.test(ticket)) return false;
  const [timestamp, hex] = ticket.split('.');
  const expires = Number(timestamp);
  return expires > Date.now() && timingSafeEqual(signature(key, text, expires), Buffer.from(hex, 'hex'));
}

module.exports = { createAudioTicket, verifyAudioTicket };
