// Reversible editorial safeguards. Resume only after matching the employer notice
// and exact application route. The admin record is not deleted or modified.
const audit = require('../data/listingAudit20261218.json');
const unverifiedListings = new Set([
  ...audit.holds,
  // Generic career search URLs lacked a matching requisition and verified conditions.
  '6b117a6ff86a4654d247ece3', '6b117a6ff86a4654d247ece6',
  '6b117a6ff86a4654d247ece9', '6b117a70f86a4654d247ecec',
  '6af877451c18349dfd694340', // Reliance: generic portal, exact role/deadline unconfirmed
  '6afc7143035364318965953f', // L&T: combined role and deadline unconfirmed
]);
const eiacpWalkIns = {
  '6b1bf6ef23939d9b3e11632d': ['Programme Lead', '2026-12-21', '10:00 AM'],
  '6b1bf6ef23939d9b3e11632e': ['Data Associate', '2026-12-21', '1:00 PM'],
  '6b1bf6ef23939d9b3e11632f': ['Content Developer', '2026-12-22', '10:00 AM'],
  '6b1bf6ef23939d9b3e116330': ['Program Assistant', '2026-12-22', '1:00 PM']
};
function isUnverifiedResearchLead(job) {
  return /\(application status unverified\)/i.test(job?.title || '') ||
    /^\s*research lead\.\s+the application link may be closed or unavailable\./i.test(job?.description || '');
}
function isPublicListing(job) {
  return Boolean(job && !job.reviewHold && !isUnverifiedResearchLead(job) &&
    !unverifiedListings.has(String(job._id ?? job.id ?? '').toLowerCase()));
}
function publishableListing(job) {
  if (!isPublicListing(job)) return null;
  const id = String(job._id ?? job.id ?? '').toLowerCase();
  const correction = Object.hasOwn(audit.rec, id) ? audit.rec[id] : null;
  const listing = correction ? { ...job, ...correction } : job;
  // The exact SBI advertisement's official registration portal supersedes the old date.
  // Leave a later editor correction in place if the underlying source record is updated.
  if (id === '6b0d839ce77f43699b82bb1a' && String(listing.lastDate || '').slice(0, 10) === '2026-12-20') {
    return { ...listing, lastDate: '2026-12-30', deadlineTimeIST: null, correctionLinks: [
      ...(listing.correctionLinks || []),
      { label: 'Official SBI registration schedule (closes 30 December 2026)', url: 'https://ibpsreg.ibps.in/sbirajmoct26/' }
    ] };
  }
  const walkIn = Object.hasOwn(eiacpWalkIns, id) ? eiacpWalkIns[id] : null;
  if (walkIn) {
    const [role, date, time] = walkIn;
    return {...listing, title: role + ' — KSCSTE EIACP Walk-in', department:'KSCSTE EIACP',
      lastDate:date, deadlineTimeIST:null, walkInTimeIST:time,
      walkInVenue:'KSCSTE, Sasthra Bhavan, Pattom, Thiruvananthapuram',
      applyUrl:null, notificationUrl:'https://kscste.kerala.gov.in/storage/2026/12/EIACP_Noti_Dec26m.pdf'};
  }
  return listing;
}
module.exports = { isPublicListing, publishableListing, isUnverifiedResearchLead };
