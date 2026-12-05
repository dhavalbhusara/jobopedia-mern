import { timingSafeEqual } from 'node:crypto';
const provider = '//iam.googleapis.com/projects/200118139618/locations/global/workloadIdentityPools/jobopedia-production/providers/vercel';
const account = 'jobopedia-indexer@jobopedia-indexing.iam.gserviceaccount.com';
const scope = 'https://www.googleapis.com/auth/indexing';


async function getAccessToken(identity) {
  const exchange = await fetch('https://sts.googleapis.com/v1/token', {
    method: 'POST', signal: AbortSignal.timeout(6000),
    body: new URLSearchParams({
      audience: provider, grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange',
      requested_token_type: 'urn:ietf:params:oauth:token-type:access_token',
      subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
      scope: 'https://www.googleapis.com/auth/cloud-platform', subject_token: identity
    })
  });
  if (!exchange.ok) throw Error('Federation failed (' + exchange.status + ')');
  const federated = await exchange.json();
  const mint = await fetch('https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/' + account + ':generateAccessToken', {
    method: 'POST', signal: AbortSignal.timeout(6000),
    headers: { Authorization: 'Bearer ' + federated.access_token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ scope: [scope], lifetime: '600s' })
  });
  if (!mint.ok) throw Error('Service account token failed (' + mint.status + ')');
  const token = await mint.json();
  return token.accessToken;
}
const base = 'https://jobopedia.in';
const backend = 'https://jobopedia-backend.onrender.com/search-pages';
const api = 'https://indexing.googleapis.com/v3/urlNotifications';
const validId = id => typeof id === 'string' && /^[a-f0-9]{24}$/.test(id);

function authorized(value, secret) {
  if (typeof value !== 'string' || !secret) return false;
  const actual = Buffer.from(value);
  const expected = Buffer.from('Bearer ' + secret);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

async function reconcile(token, feed) {
  const headers = { Authorization: 'Bearer ' + token };
  const summary = { checked: 0, published: 0, failures: 0 };
  const candidates = [
    ...feed.active.map(job => ({ ...job, type: 'URL_UPDATED' })),
    ...feed.previous.map(id => ({ id, type: 'URL_DELETED' }))
  ].filter(job => validId(job.id));
  for (const job of candidates) {
    if (summary.published >= 50) break;
    try {
      const url = base + '/job/' + job.id;
      const metadataUrl = new URL(api + '/metadata');
      metadataUrl.searchParams.set('url', url);
      const metadata = await fetch(metadataUrl, { headers, signal: AbortSignal.timeout(5000) });
      if (!metadata.ok && metadata.status !== 404) throw Error('Metadata request failed');
      const record = metadata.ok ? await metadata.json() : {};
      summary.checked++;
      const updated = Date.parse(record.latestUpdate?.notifyTime || '') || 0;
      const removed = Date.parse(record.latestRemove?.notifyTime || '') || 0;
      if (job.type === 'URL_UPDATED') {
        if (updated > removed && updated >= Date.parse(job.updatedAt)) continue;
      } else if (!updated || removed >= updated) continue;
      const page = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(6000) });
      if (job.type === 'URL_UPDATED') {
        if (!page.ok || !(await page.text()).includes('"@type":"JobPosting"')) continue;
      } else if (![404, 410].includes(page.status) && !/noindex/i.test(page.headers.get('x-robots-tag') || '')) continue;
      const sent = await fetch(api + ':publish', {
        method: 'POST', signal: AbortSignal.timeout(6000),
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, type: job.type })
      });
      if (!sent.ok) throw Error('Notification failed');
      summary.published++;
    } catch { summary.failures++; }
  }
  return summary;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' || process.env.VERCEL_ENV !== 'production' ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL !== 'jobopedia.in' ||
      !authorized(req.headers.authorization, process.env.CRON_SECRET)) return res.status(404).end();
  try {
    const feed = await fetch(backend + '/indexing-feed', { signal: AbortSignal.timeout(15000) });
    if (!feed.ok) return res.status(503).json({stage:'feed'});
    const identity = req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN;
    if (!identity) return res.status(503).json({stage:'identity'});
    const summary = await reconcile(await getAccessToken(identity), await feed.json());
    res.status(summary.failures ? 502 : 200).json(summary);
  } catch { res.status(503).json({stage:'reconcile'}); }
}
