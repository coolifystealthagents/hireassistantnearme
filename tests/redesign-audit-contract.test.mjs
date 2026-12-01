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

test('review rail remains automatic, pausable, keyboard accessible, and motion safe', () => {
  const rail = read('app/booking-components.tsx');
  const css = read('app/site-chrome-fixes.css');
  assert.match(rail, /Reviews scroll automatically/);
  assert.match(rail, /tabIndex=\{index < stealthAgentsReviews\.length \? 0 : -1\}/);
  assert.match(css, /animation: site-review-loop 100s linear infinite/);
  assert.match(css, /:hover[\s\S]*:focus-within[\s\S]*animation-play-state: paused/);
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
