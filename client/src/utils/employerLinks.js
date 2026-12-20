export function employerLink(value) {
  if (typeof value !== 'string') return null;
  try {
    const link = new URL(value.trim());
    if (link.protocol !== 'https:' && link.protocol !== 'http:') return null;
    if (link.username || link.password || link.hostname === 'jobopedia.in' ||
        link.hostname.endsWith('.jobopedia.in') || link.hostname === 'jobopedia-mern.vercel.app') return null;
    return link.href;
  } catch {
    return null;
  }
}

export function isGeneralCareersLink(value) {
  try {
    const u = new URL(value);
    if (u.search || u.hash) return false;
    const p = u.pathname.replace(/\/+$/, '').toLowerCase();
    return /^(?:\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?(?:careers?|jobs?|vacancies|recruitment|joblist|recruitmentlogin|index\.html?))?$/.test(p);
  } catch { return false; }
}

function isJobBoardLink(value) {
  try {
    const host = new URL(value).hostname.toLowerCase();
    return ['indeed.com','indeed.co.in','linkedin.com','apna.co','naukri.com','foundit.in','internshala.com','glassdoor.com','workindia.in','freshersworld.com'].some(domain => host === domain || host.endsWith('.' + domain));
  } catch { return false; }
}

export function applicationLink(value) {
  if (typeof value === 'string') {
    const email = /^mailto:([a-z0-9._+\-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+)(?:\?[^\r\n]*)?$/i.exec(value.trim());
    if (email) return { href: 'mailto:' + email[1], label: 'Apply by email' };
  }
  const href = employerLink(value);
  return href ? { href, label: isJobBoardLink(href) ? 'View listing on external job board' : isGeneralCareersLink(href) ? 'Search employer careers (not a direct application)' : 'View application information' } : null;
}
