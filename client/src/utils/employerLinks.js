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
