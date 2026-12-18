// Reversible editorial safeguards. Resume only after matching the employer notice
// and exact application route. The admin record is not deleted or modified.
const audit = require('../data/listingAudit20261218.json');
const unverifiedListings = new Set([
  ...audit.holds,
  '6af877451c18349dfd694340', // Reliance: generic portal, exact role/deadline unconfirmed
  '6afc7143035364318965953f', // L&T: combined role and deadline unconfirmed
]);
function isPublicListing(job) {
  return Boolean(job && !job.reviewHold &&
    !unverifiedListings.has(String(job._id ?? job.id ?? '').toLowerCase()));
}
function publishableListing(job) {
  if (!isPublicListing(job)) return null;
  const id = String(job._id ?? job.id ?? '').toLowerCase();
  const correction = Object.hasOwn(audit.rec, id) ? audit.rec[id] : null;
  return correction ? { ...job, ...correction } : job;
}
module.exports = { isPublicListing, publishableListing };
