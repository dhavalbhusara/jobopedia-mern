const IST_OFFSET = 5.5 * 60 * 60 * 1000;

function todayIST(now = Date.now()) {
  return new Date(now + IST_OFFSET).toISOString().slice(0, 10);
}

function validDay(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function isExpired(job, today = todayIST(), now = Date.now()) {
  if (!validDay(job.lastDate)) return false;
  if (job.lastDate !== today) return job.lastDate < today;
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(job.deadlineTimeIST || '') &&
    now >= Date.parse(job.lastDate + 'T' + job.deadlineTimeIST + ':00+05:30');
}

module.exports = { todayIST, validDay, isExpired };
