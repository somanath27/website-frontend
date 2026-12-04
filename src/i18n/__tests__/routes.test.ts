import { describe, expect, it } from 'vitest';

// Runs against a live server. Set TEST_BASE_URL or start `npm run dev` first.
const BASE_URL = process.env.TEST_BASE_URL ?? 'http://localhost:3000';

const ROUTES = [
  '/',
  '/about',
  '/contact',
  '/services',
  '/booking',
  '/products/water-purifiers',
  '/products/kitchen-chimneys',
  '/ro-service-soro',
  '/kitchen-chimneys-soro',
  '/privacy-policy',
  '/terms-and-conditions',
];

const serverUp = await fetch(BASE_URL, { redirect: 'manual' })
  .then(() => true)
  .catch(() => false);

describe.skipIf(!serverUp)('routes', () => {
  it.each(ROUTES)('English route %s renders', async (path) => {
    const res = await fetch(`${BASE_URL}${path}`);
    expect(res.status).toBe(200);
  });

  it.each(ROUTES.filter((p) => p !== '/'))(
    'Odia route /od%s renders',
    async (path) => {
      const res = await fetch(`${BASE_URL}/od${path}`);
      expect(res.status).toBe(200);
    }
  );

  it('redirects /en to the root', async () => {
    const res = await fetch(`${BASE_URL}/en`, { redirect: 'manual' });
    expect([301, 302, 307, 308]).toContain(res.status);
  });

  it('keeps Odia locale on Odia nav links', async () => {
    const html = await (await fetch(`${BASE_URL}/od/about`)).text();
    const navLinks = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map(
      (m) => m[1] ?? ''
    );
    const internal = navLinks.filter(
      (h) => !h.startsWith('/_next') && !/\.(png|ico|webp|jpg|svg)$/.test(h)
    );
    // The EN language switch link is the only allowed /en path
    const englishLeaks = internal.filter(
      (h) => (h === '/en' || h.startsWith('/en/')) && h !== '/en'
    );
    expect(englishLeaks).toEqual([]);
  });
});
