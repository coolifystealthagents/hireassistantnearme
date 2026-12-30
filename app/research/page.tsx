import type { Metadata } from 'next';
import { Header, Footer } from '../components';
import { site } from '../data';
import { EditorialCard } from '../editorial-components';
import { archivedResearchPosts, sortedResearchPosts } from './archive-data';

export const metadata: Metadata = {
  title: 'Research library',
  description: 'Source-bounded research briefs for planning Philippines-based support roles.',
  alternates: { canonical: `${site.url}/research` },
};

export default function ResearchLibrary() {
  const posts = sortedResearchPosts();
  const latestPosts = posts.slice(0, 9);
  const archiveCount = archivedResearchPosts().length;
  return (
    <>
      <Header />
      <main><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/travel-coordination-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(17, 24, 39);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/travel-coordination-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:ui-sans-serif, -apple-system, 'system-ui', 'Segoe UI', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Executive assistants in the U.S.: 88.8% cite over 1 year of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/local-executive-support-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(17, 24, 39);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/local-executive-support-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Local executive support: 99.1% of executive assistants use the phone daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/when-to-hire-help-for-personal-admin-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(17, 24, 39);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/when-to-hire-help-for-personal-admin-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">When to hire help for personal admin</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/hire-remote-assistant-philippines\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(17, 24, 39);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/hire-remote-assistant-philippines.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Georgia, 'Times New Roman', serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Remote personal assistance: What still needs a local helper?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
        <section className="fleet-hero editorial-index-hero"><div className="container editorial-index-opening">
          <div className="editorial-index-copy"><p className="eyebrow">{site.brand} research</p><h1>Evidence for better support-role decisions.</h1><p className="lead">Source-bounded briefs on workflow design, delegated access, quality review, and the decisions that remain with an accountable owner.</p><div className="research-hero-links"><a className="btn primary" href="#research-library">Browse the library</a><a className="text-link" href="/services">Apply it to a role plan <span>↗</span></a></div></div>
          <figure className="research-hero-visual"><img src="/images/marketing/evidence-review-laptop.jpg" alt="Two people reviewing evidence together on a laptop" width="1200" height="800" /><figcaption>Read the source, test the limitation, and keep the operating judgment with an accountable owner.</figcaption></figure>
        </div></section>
        <section className="research-method-strip"><div className="container"><p>Every brief includes</p><ul><li>A stated question</li><li>Cited sources</li><li>Explicit limitations</li><li>Owner decisions</li></ul></div></section>
        <section className="section research-library-section" id="research-library"><div className="container">
          <div className="section-heading compact research-library-heading"><div><p className="eyebrow">Recent evidence briefs</p><h2>Read the finding. Keep the judgment.</h2></div><p>These briefs support planning; they do not replace legal, financial, security, or operating judgment.</p></div>
          <div className="editorial-grid">
            {latestPosts.map((post) => <EditorialCard key={post.slug} href={`/research/${post.slug}`} title={post.title} excerpt={post.excerpt} image={{ src: post.image, alt: post.imageAlt, width: 1200, height: 630 }} published={post.published} kind="Research brief" />)}
          </div>
          <div className="research-archive research-archive-gateway" aria-labelledby="research-archive-title">
            <div className="research-archive-heading"><div><p className="eyebrow">Complete archive</p><h2 id="research-archive-title">Browse {archiveCount} earlier briefs in manageable pages.</h2></div><p>The archive is split into groups of 24 for faster loading and easier navigation.</p></div>
            <a className="btn primary" href="/research/archive">Open the research archive</a>
          </div>
        </div></section>
      </main>
      <Footer />
    </>
  );
}
