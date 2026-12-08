const parcelEvents = require('../events/parcelEvents');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, customerEmail }) => {
  try {
    console.log(`[NOTIFY] start ${new Date().toISOString()} -> ${customerEmail} (${trackingId} to ${destinationCity})`);
    await wait(2000); // simulated SMS gateway
    console.log(`[NOTIFY] done ${new Date().toISOString()} -> ${trackingId}`);
  } catch (e) {
    console.error('[NOTIFY] failed:', e.message);
  }
});
