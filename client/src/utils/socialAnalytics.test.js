import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyticsPage, permitsAnalytics } from './socialAnalytics.js';

test('GA4 requires a new explicit analytics preference', () => {
  assert.equal(permitsAnalytics(null), false);
  assert.equal(permitsAnalytics('not-json'), false);
  assert.equal(permitsAnalytics('{"version":2,"analytics":true}'), false);
  assert.equal(permitsAnalytics('{"version":2,"analytics":false,"ga4":true}'), false);
  assert.equal(permitsAnalytics('{"version":2,"analytics":true,"ga4":true}'), true);
});

test('keeps approved social attribution on job links and strips personal URL data', () => {
  const location = new URL('https://jobopedia.in/job/6b1565deec5b4552e0603e4b?utm_source=linkedin&utm_medium=social&utm_campaign=jobopedia_social&utm_content=post&email=someone%40example.com#private');
  const result = analyticsPage(location, 'https://www.linkedin.com/feed/?private=example');
  assert.equal(result.page_location, 'https://jobopedia.in/job/6b1565deec5b4552e0603e4b?utm_source=linkedin&utm_medium=social&utm_campaign=jobopedia_social&utm_content=post');
  assert.equal(result.page_referrer, 'https://www.linkedin.com/');
  assert.equal(result.allow_google_signals, false);
  assert.equal(result.allow_ad_personalization_signals, false);
});

test('skips private routes, previews, and non-HTTPS requests', () => {
  for (const url of ['https://jobopedia.in/admin', 'https://jobopedia.in/dashboard', 'https://example.vercel.app/', 'http://jobopedia.in/']) assert.equal(analyticsPage(new URL(url), ''), null);
});

test('drops unsupported campaign content and unrecognized source strings', () => {
  const result = analyticsPage(new URL('https://jobopedia.in/?utm_source=bad%40example.com&utm_medium=social&q=name'), '');
  assert.equal(result.page_location, 'https://jobopedia.in/');
  assert.equal(result.page_referrer, '');
});

test('the Google tag loads only after consent; revoking stops and clears it', async () => {
  const { syncAnalytics } = await import('./socialAnalytics.js');
  let saved = '{"version":2,"analytics":true}';
  const tags = [];
  const removedCookies = [];
  global.window = { localStorage: { getItem: () => saved }, location: new URL('https://jobopedia.in/?utm_source=instagram&utm_medium=social') };
  global.document = {
    referrer: '', createElement: () => ({}), head: { appendChild: (x) => tags.push(x) },
    get cookie() { return '_ga=123; unrelated=456'; },
    set cookie(value) { removedCookies.push(value); },
  };
  try {
    syncAnalytics();
    assert.equal(tags.length, 0);
    saved = '{"version":2,"analytics":true,"ga4":true}';
    syncAnalytics();
    syncAnalytics();
    assert.equal(tags.length, 1);
    const getPageViews = () => window.dataLayer.filter((a) => a[1] === 'page_view');
    assert.equal(getPageViews().length, 1);
    assert.match(getPageViews()[0][2].page_location, /utm_source=instagram/);
    saved = '{"version":2,"analytics":false,"ga4":false}';
    syncAnalytics();
    assert.equal(window['ga-disable-G-GP4WL9K3CF'], true);
    assert.equal(getPageViews().length, 1);
    assert.equal(removedCookies.length, 2);
  } finally {
    delete global.window;
    delete global.document;
  }
});
