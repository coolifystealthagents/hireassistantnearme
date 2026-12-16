import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import './release-v2.css';
import './release-v3.css';
import './site-system.css';
import type { Metadata } from 'next';
import { site } from './data';

import "./site-chrome-fixes.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Hire Assistant Near Me | Filipino remote assistants', template: '%s | Hire Assistant Near Me' },
  description: 'Plan a Philippines-based remote assistant role for your local business, choose the first tasks, and write a clear hiring brief.',
  openGraph: {
    title: 'Hire Assistant Near Me',
    description: 'Philippines-based remote assistant staffing for local business owners.',
    url: site.url,
    siteName: site.brand,
    type: 'website',
    images: [{
      url: '/images/marketing/distributed-operations-office.jpg',
      width: 1200,
      height: 800,
      alt: 'A distributed operations team working together in a professional office',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: site.brand,
    description: 'Plan a Filipino remote assistant role around your business hours and online tools.',
    images: ['/images/marketing/distributed-operations-office.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site.url}/#organization`, name: site.brand, url: site.url },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.brand, url: site.url, publisher: { '@id': `${site.url}/#organization` } },
  ];
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />{children}<AcrClient/><Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'hire-assistant-near-me',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/contact',step:1,label:'Form Page',event:'funnel_form_page'}]};`}</Script><Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive"/>
  <Script
    id="databull-analytics"
    src="https://databull.stealthagents.us/js/script.js"
    data-website-id="dc_8owz7ms1nwbt60"
    data-domain="hireassistantnearme.com"
    strategy="afterInteractive"
  /><PostCoverAssets /></body></html>;
}

import PostCoverAssets from "./PostCoverAssets";
