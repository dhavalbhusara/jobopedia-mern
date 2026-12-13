const ID = 'G-GP4WL9K3CF';
const CONSENT_KEY = 'jobopedia_cookie_consent';
const EVENT = 'jobopedia_cookie_consent_updated';
const DISABLE = 'ga-disable-' + ID;
const PUBLIC_HOST = 'jobopedia.in';
const SOURCES = new Set(['instagram', 'linkedin', 'youtube', 'x', 'whatsapp', 'facebook']);
const PLACEMENTS = new Set(['bio', 'story', 'post', 'short', 'description', 'profile']);
const PUBLIC_PAGES = /^\/(?:job\/[a-f0-9]{24}|govt|private|internships|preparation|mock-tests|about|contact|privacy-policy)?\/?$/i;

export function analyticsPage(location, referrer) {
  if (location.protocol !== 'https:' || location.hostname !== PUBLIC_HOST || !PUBLIC_PAGES.test(location.pathname)) return null;
  const url = new URL(location.origin + location.pathname);
  const query = new URLSearchParams(location.search);
  const source = query.get('utm_source');
  if (SOURCES.has(source) && query.get('utm_medium') === 'social') {
    url.searchParams.set('utm_source', source);
    url.searchParams.set('utm_medium', 'social');
    if (query.get('utm_campaign') === 'jobopedia_social') url.searchParams.set('utm_campaign', 'jobopedia_social');
    const placement = query.get('utm_content');
    if (PLACEMENTS.has(placement)) url.searchParams.set('utm_content', placement);
  }
  let pageReferrer = '';
  try {
    const ref = new URL(referrer);
    if (ref.protocol === 'https:' || ref.protocol === 'http:') pageReferrer = ref.origin + '/';
  } catch {}
  return {
    page_location: url.href,
    page_referrer: pageReferrer,
    page_title: 'Jobopedia',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  };
}

export function permitsAnalytics(value) {
  try {
    const c = JSON.parse(value);
    return c?.version === 2 && c.analytics === true && c.ga4 === true;
  } catch { return false; }
}

let installed = false;
let lastPage;
let previouslyAllowed = false;

export function syncAnalytics() {
  let permitted = false;
  try { permitted = permitsAnalytics(window.localStorage.getItem(CONSENT_KEY)); } catch {}
  const page = permitted ? analyticsPage(window.location, document.referrer) : null;
  window[DISABLE] = !page;
  if (!page) {
    lastPage = undefined;
    if (previouslyAllowed && !permitted) {
      // Remove locally accessible GA cookies when consent is withdrawn.
      for (const value of document.cookie.split(';')) {
        const key = value.split('=')[0].trim();
        if (/^_ga(?:_[A-Z0-9]+)?$/.test(key)) {
          document.cookie = key + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
          document.cookie = key + '=; Max-Age=0; Path=/; Domain=jobopedia.in; Secure; SameSite=Lax';
        }
      }
    }
    previouslyAllowed = permitted;
    return;
  }
  previouslyAllowed = permitted;
  if (!installed) {
    installed = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied',
    });
    window.gtag('js', new Date());
    window.gtag('config', ID, { ...page, send_page_view: false });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(tag);
  }
  if (lastPage === page.page_location) return;
  lastPage = page.page_location;
  window.gtag('event', 'page_view', { ...page, send_to: ID });
}

export function watchAnalytics() {
  syncAnalytics();
  window.addEventListener(EVENT, syncAnalytics);
  window.addEventListener('popstate', syncAnalytics);
  const syncStorage = (event) => {
    if (!event.key || event.key === CONSENT_KEY) syncAnalytics();
  };
  window.addEventListener('storage', syncStorage);
  return () => {
    window.removeEventListener(EVENT, syncAnalytics);
    window.removeEventListener('popstate', syncAnalytics);
    window.removeEventListener('storage', syncStorage);
  };
}
