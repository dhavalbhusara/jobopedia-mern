const { todayIST, isExpired } = require('./jobExpiry');

const iso = /^\d{4}-\d{2}-\d{2}$/;
const weekdays = new Intl.DateTimeFormat('en-IN', { weekday: 'short', timeZone: 'UTC' });
const monthHeading = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dayHeading = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

function buildDeadlineCalendar(jobs, currentDate = todayIST()) {
  const month = currentDate.slice(0, 7);
  const [year, monthNumber] = month.split('-').map(Number);
  const lastDay = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const grouped = new Map();
  for (const job of jobs) {
    if (!job || job.reviewHold || isExpired(job, currentDate) || !['govt', 'government'].includes(job.category)) continue;
    const date = job.lastDate;
    if (typeof date !== 'string' || !iso.test(date) || !date.startsWith(month + '-') || date < currentDate) continue;
    const number = Number(date.slice(-2));
    if (number < 1 || number > lastDay) continue;
    if (!grouped.has(number)) grouped.set(number, []);
    grouped.get(number).push(job);
  }
  const days = Array.from({ length: lastDay }, (_, idx) => {
    const dayNumber = idx + 1, date = new Date(Date.UTC(year, monthNumber - 1, dayNumber));
    const matches = grouped.get(dayNumber) || [];
    return { dayNumber, dayName: weekdays.format(date), dateStr: dayHeading.format(date), jobsCount: matches.length, jobs: matches };
  });
  const weeks = [];
  for (let start = 0; start < lastDay; start += 7) {
    const slice = days.slice(start, start + 7);
    const number = weeks.length + 1;
    weeks.push({ id: 'w' + number, label: 'Week ' + number, range: (start + 1) + ' - ' + (start + slice.length), startDay: start + 1, endDay: start + slice.length, totalJobsInWeek: slice.reduce((sum, day) => sum + day.jobsCount, 0), days: slice });
  }
  return { todayDay: Number(currentDate.slice(-2)), monthName: monthHeading.format(new Date(Date.UTC(year, monthNumber - 1, 1))), weeks };
}

module.exports = { buildDeadlineCalendar };
