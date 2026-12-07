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

export function applicationLink(value) {
  if (typeof value === 'string') {
    const email = /^mailto:([a-z0-9._+\-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+)(?:\?[^\r\n]*)?$/i.exec(value.trim());
    if (email) return { href: 'mailto:' + email[1], label: 'Apply by email' };
  }
  const href = employerLink(value);
  return href ? { href, label: 'Open employer application link' } : null;
}
