// Reversible editorial safeguards. Resume only after matching the employer notice
// and exact application route. The admin record is not deleted or modified.
const unverifiedListings = new Set([
  '6af877451c18349dfd694340', // Reliance: generic portal, exact role/deadline unconfirmed
  '6afc7143035364318965953f', // L&T: combined role and deadline unconfirmed
]);
function isPublicListing(job) {
  return Boolean(job && !job.reviewHold &&
    !unverifiedListings.has(String(job._id ?? job.id ?? '').toLowerCase()));
}
module.exports = { isPublicListing };
