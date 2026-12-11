import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const root = new URL('../', import.meta.url).pathname;
const read = (path) => readFileSync(join(root, path), 'utf8');

const serviceSlugs = [
  'executive-assistance',
  'calendar-and-inbox-support',
  'project-coordination',
  'customer-service-assistance',
  'sales-administrative-support',
  'ecommerce-assistance',
  'real-estate-assistance',
  'marketing-coordination',
  'bookkeeping-administration',
  'recruitment-assistance',
];

test('one complete service-media registry owns image metadata for every role plan', () => {
  assert.ok(existsSync(join(root, 'app/service-media.ts')));
  const media = read('app/service-media.ts');
  const records = [...media.matchAll(/^  '([^']+)': \{/gm)].map((match) => match[1]);
  assert.deepEqual(records.sort(), [...serviceSlugs].sort());
  for (const slug of serviceSlugs) {
    assert.match(media, new RegExp(`'${slug}': \\{ src: '[^']+', alt: '[^']+', width: \\d+, height: \\d+,`));
  }
  assert.match(media, /export function serviceMediaFor/);
});

test('service index and detail template share image-backed role evidence', () => {
  const index = read('app/services/page.tsx');
  const detail = read('app/services/[slug]/page.tsx');
  for (const source of [index, detail]) assert.match(source, /serviceMediaFor/);
  assert.match(index, /className="service-directory-card"[\s\S]*<figure>[\s\S]*<img/);
  assert.match(index, /loading="lazy"/);
  assert.match(index, /objectPosition: media\.objectPosition/);
  assert.match(read('app/service-media.ts'), /'executive-assistance':[\s\S]*objectPosition: 'center 18%'/);
  assert.match(detail, /className="service-workflow-band"/);
  assert.match(detail, /detail\.inputs\[0\][\s\S]*detail\.outputs\[0\][\s\S]*detail\.quality\[0\]/);
  assert.match(detail, /className="service-workflow-visual"[\s\S]*<img/);
});

test('homepage opening exposes a directed three-step role-building path', () => {
  const homepage = read('app/page.tsx');
  assert.match(homepage, /className="hero-role-path"/);
  assert.match(homepage, /Name the repeated work/);
  assert.match(homepage, /Mark the decisions you keep/);
  assert.match(homepage, /Set the review rhythm/);
  assert.match(homepage, /href="#roles"/);
});

test('review rail is user-controlled, keyboard accessible, and motion safe', () => {
  const rail = read('app/booking-components.tsx');
  const css = read('app/site-chrome-fixes.css');
  assert.match(rail, /Reviews move only when you choose/);
  assert.match(rail, /Show previous review/);
  assert.match(rail, /Show next review/);
  assert.match(rail, /data-review-index=\{index\}/);
  assert.doesNotMatch(css, /site-review-loop/);
  assert.match(css, /animation:none !important/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test('lead form collects website, positions, and referral source with shared explicit options', () => {
  const form = read('app/contact-us/StandardContactForm.tsx');
  const options = read('app/contact-options.ts');
  assert.match(form, /<span>Website URL <small>Optional<\/small><\/span><input type="url" name="businessWebsite"/);
  assert.match(form, /<span>Number of positions<\/span><select name="positions" required[\s\S]*positionOptions\.map/);
  assert.match(form, /<span>How did you hear about us\?<\/span><select name="referralSource" required[\s\S]*referralSourceOptions\.map/);
  assert.match(options, /export const positionOptions/);
  assert.match(options, /export const referralSourceOptions/);
});

test('shared metadata supplies a large social image to homepage and inherited routes', () => {
  const layout = read('app/layout.tsx');
  assert.match(layout, /openGraph:[\s\S]*images: \[\{[\s\S]*distributed-operations-office\.jpg[\s\S]*width: 1200[\s\S]*height: 800/);
  assert.match(layout, /twitter:[\s\S]*card: 'summary_large_image'[\s\S]*images: \['\/images\/marketing\/distributed-operations-office\.jpg'\]/);
  assert.ok(existsSync(join(root, 'public/images/marketing/distributed-operations-office.jpg')));
});

test('homepage audit colors avoid the known sub-AA contrast values', () => {
  const globals = read('app/globals.css');
  const system = read('app/site-system.css');
  assert.match(globals, /--coral:#b64835/);
  assert.match(globals, /--muted:#4f5d55/);
  assert.doesNotMatch(globals, /\.board-row small\{color:#747d77/);
  assert.doesNotMatch(system, /editorial-role-card>header span\{color:#647168/);
  assert.match(system, /editorial-brief-section \.brief-copy \.eyebrow\{color:#873528/);
  assert.match(system, /editorial-brief-steps>article>span\{[^}]*color:#873528/);
});

test('homepage photography uses static responsive WebP delivery', () => {
  const home = read('app/page.tsx');
  const config = read('next.config.mjs');
  assert.doesNotMatch(home, /from 'next\/image'/);
  assert.match(home, /responsive-v1\/distributed-operations-office-480\.webp 480w[\s\S]*responsive-v1\/distributed-operations-office-640\.webp 640w[\s\S]*responsive-v1\/distributed-operations-office-768\.webp 768w[\s\S]*responsive-v1\/distributed-operations-office-1200\.webp 1200w/);
  assert.match(home, /sizes="\(max-width: 720px\)[^"]+"[\s\S]*fetchPriority="high"/);
  assert.match(home, /role\.image\.replace\('\.jpg', '-480\.webp'\)[\s\S]*role\.image\.replace\('\.jpg', '-640\.webp'\)[\s\S]*sizes="\(max-width: 760px\)[^"]+"/);
  assert.match(config, /responsive-v1\/:path\*[\s\S]*public, max-age=31536000, immutable/);
  for (const name of ['distributed-operations-office', 'team-workflow-review', 'remote-operations-work', 'evidence-review-laptop']) {
    for (const width of [480, 640, 768, 1200]) assert.ok(existsSync(join(root, `public/images/marketing/responsive-v1/${name}-${width}.webp`)));
  }
});

test('lead ingestion validates and preserves legitimate website, position, and referral data', () => {
  const api = read('app/api/contact/route.ts');
  const fallback = read('app/lib/lead-fallback-mattermost.ts');
  assert.match(api, /const businessWebsite = text\(form, 'businessWebsite'/);
  assert.match(api, /const positions = text\(form, 'positions'/);
  assert.match(api, /const referralSource = text\(form, 'referralSource'/);
  assert.match(api, /validBusinessWebsite/);
  assert.match(api, /positionValues\.has\(positions\)/);
  assert.match(api, /referralSourceValues\.has\(referralSource\)/);
  assert.match(api, /website_url: businessWebsite/);
  assert.match(api, /positions_sought: positions/);
  assert.match(api, /how_they_heard: referralSource/);
  assert.match(api, /website: businessWebsite/);
  assert.match(api, /positions,[\s\S]*referral: referralSource/);
  assert.match(fallback, /website\?:string/);
  assert.match(api, /websiteConfirm[\s\S]*website_confirm[\s\S]*company_homepage/);
  assert.doesNotMatch(api, /text\(form, 'website_url'\)[\s\S]*return errorPage\(400\)/);
});
