const provider = '//iam.googleapis.com/projects/200118139618/locations/global/workloadIdentityPools/jobopedia-production/providers/vercel';
const account = 'jobopedia-indexer@jobopedia-indexing.iam.gserviceaccount.com';
const scope = 'https://www.googleapis.com/auth/indexing';
let result;

async function check(identity) {
  const exchange = await fetch('https://sts.googleapis.com/v1/token', {
    method: 'POST', signal: AbortSignal.timeout(6000),
    body: new URLSearchParams({
      audience: provider, grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange',
      requested_token_type: 'urn:ietf:params:oauth:token-type:access_token',
      subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
      scope: 'https://www.googleapis.com/auth/cloud-platform', subject_token: identity
    })
  });
  if (!exchange.ok) return { stage: 'federation', status: exchange.status };
  const federated = await exchange.json();
  const mint = await fetch('https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/' + account + ':generateAccessToken', {
    method: 'POST', signal: AbortSignal.timeout(6000),
    headers: { Authorization: 'Bearer ' + federated.access_token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ scope: [scope], lifetime: '600s' })
  });
  if (!mint.ok) return { stage: 'service-account', status: mint.status };
  const token = await mint.json();
  const metadata = new URL('https://indexing.googleapis.com/v3/urlNotifications/metadata');
  metadata.searchParams.set('url', 'https://jobopedia.in/job/6ae8a62a4ed551cd532e97ac');
  const response = await fetch(metadata, { signal: AbortSignal.timeout(6000),
    headers: { Authorization: 'Bearer ' + token.accessToken } });
  const payload = await response.json();
  return { stage: 'indexing-api', status: response.status, result: payload.error?.status || 'OK',
    ...(response.status === 404 ? { noNotification: /notification/i.test(payload.error?.message || '') } : {}) };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET' || process.env.VERCEL_ENV !== 'production' ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL !== 'jobopedia.in') return res.status(404).end();
  const identity = req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN;
  if (!identity) return res.status(503).json({ stage: 'vercel-oidc' });
  try {
    if (!result || result.until < Date.now()) result = { until: Date.now() + 60000, value: check(identity) };
    res.status(200).json(await result.value);
  } catch {
    res.status(503).json({ stage: 'network' });
  }
}
