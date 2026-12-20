const assert = require('node:assert/strict');
const test = require('node:test');
const { publishableListing } = require('../utils/publicListingReview');
const { isExpired } = require('../utils/jobExpiry');
const { schema, sitemap } = require('./searchPages');
const { buildDeadlineCalendar } = require('../utils/deadlineCalendar');
const audit = require('../data/listingAudit20261218.json');
test('audited rows are disjoint and source records remain unchanged', () => {
  assert.equal(audit.holds.length, 19);
  assert.equal(Object.keys(audit.rec).length, 13);
  assert.equal(new Set([...audit.holds, ...Object.keys(audit.rec)]).size, 32);
  for (const _id of audit.holds) assert.equal(publishableListing({_id}), null);
  const original = {_id:'6b14278a0ac068a5d89417dd', category:'govt', lastDate:'2026-12-25', vacancies:1694};
  const updated = publishableListing(original);
  assert.equal(updated.lastDate, '2026-12-30');
  assert.equal(updated.vacancies,1684);
  assert.equal(original.lastDate,'2026-12-25');
  assert.equal(original.vacancies,1694);
  assert.equal(publishableListing({...original,reviewHold:true}), null);
  const calendar = buildDeadlineCalendar([updated], '2026-12-18');
  const day = calendar.weeks.flatMap(w=>w.days).find(d=>d.dayNumber===30);
  assert.equal(day.jobs[0]._id,original._id);
});
test('held listings are not indexed and private placeholders are cleared', () => {
  const held = {_id:audit.holds[0], lastDate:'2099-01-01'};
  const privateRole = {_id:'6b05b06dc06e0913708f3403', salary:'Made-up salary',lastDate:'2099-01-01',vacancies:4,verifiedPosting:{approved:true}};
  const out=publishableListing(privateRole);
  assert.equal(out.lastDate,null);
  assert.equal(out.salary,null);
  assert.equal(out.vacancies,null);
  assert.match(out.eligibility,/Chemical Engineering/);
  assert.equal(schema(privateRole),null);
  assert.ok(!sitemap([held,privateRole]).includes(held._id));
});
test('an official time closes the listing at the IST cutoff', () => {
  const job=publishableListing({_id:'6b117a6ef86a4654d247ecc8',lastDate:'2026-12-18'});
  assert.equal(isExpired(job, '2026-12-18', Date.parse('2026-12-18T12:29:59Z')),false);
  assert.equal(isExpired(job, '2026-12-18', Date.parse('2026-12-18T12:30:00Z')),true);
});

test('SBI Rajbhasha correction uses the official registration date without an invented time', () => {
  const original = {_id:'6b0d839ce77f43699b82bb1a',lastDate:'2026-12-20', deadlineTimeIST:'17:00'};
  const updated = publishableListing(original);
  assert.equal(updated.lastDate,'2026-12-30');
  assert.equal(updated.deadlineTimeIST,null);
  assert.equal(updated.correctionLinks.at(-1).url,'https://ibpsreg.ibps.in/sbirajmoct26/');
  assert.equal(original.lastDate,'2026-12-20');
  assert.equal(publishableListing({...original,lastDate:'2026-12-31'}).lastDate,'2026-12-31');
});

test('KSCSTE uses an official walk-in notice, and unverifiable generic vacancies are held', () => {
  const job = publishableListing({_id:'6b1bf6ef23939d9b3e11632d',title:'Page 2',lastDate:'2099-01-01',applyUrl:'https://example.org'});
  assert.equal(job.title,'Programme Lead — KSCSTE EIACP Walk-in');
  assert.equal(job.department,'KSCSTE EIACP');
  assert.equal(job.lastDate,'2026-12-21');
  assert.equal(job.walkInTimeIST,'10:00 AM');
  assert.equal(job.applyUrl,null);
  assert.equal(publishableListing({_id:'6b117a6ff86a4654d247ece3'}),null);
});
