const IST_OFFSET = 5.5 * 60 * 60 * 1000;

function todayIST(now = Date.now()) {
  return new Date(now + IST_OFFSET).toISOString().slice(0, 10);
}

function validDay(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function isExpired(job, today = todayIST()) {
  return validDay(job.lastDate) && job.lastDate < today;
}

function deadlineLabel(value) {
  const date = typeof value === 'string' ? value.trim() : '';
  return validDay(date) ? date : 'Not listed. Check the employer notice.';
}

export { todayIST, isExpired, deadlineLabel };
