import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { Header, Footer } from '../../components';
import { researchPosts } from '../../fleet-data';
import { site } from '../../data';
import { canonicalContentHref, consolidationTarget, publishedResearchPosts, retiredResearchSlugs } from '../../content-policy';
import { ArticleSidebar } from '../../article-sidebar';

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
const formatPublicationDate = (value: string) => publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));

export function generateStaticParams() { return publishedResearchPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (retiredResearchSlugs.has(slug)) return { robots: { index: false, follow: true } };
  const post = publishedResearchPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `${site.url}/research/${post.slug}` }, openGraph: { title: post.title, description: post.excerpt, url: `${site.url}/research/${post.slug}`, images: [post.image] } };
}

export default async function ResearchArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (retiredResearchSlugs.has(slug)) permanentRedirect(consolidationTarget(slug, 'research'));
  const post = publishedResearchPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const schema = [
    { '@context': 'https://schema.org', '@type': 'TechArticle', headline: post.title, description: post.excerpt, datePublished: post.published, dateModified: post.published, image: `${site.url}${post.image}`, mainEntityOfPage: `${site.url}/research/${post.slug}`, author: { '@type': 'Organization', name: site.brand }, publisher: { '@type': 'Organization', name: site.brand } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Research', item: `${site.url}/research` }, { '@type': 'ListItem', position: 2, name: post.title, item: `${site.url}/research/${post.slug}` }] },
  ];
  return <><Header /><main><article className="section"><div className="container article-layout"><ArticleSidebar title={post.title} kind="research brief" headings={post.sections.map((section, index) => ({ id: `research-section-${index + 1}`, label: section.heading, level: 2 }))} /><div className="article-shell research-article" data-article-body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <p className="eyebrow">Published <time dateTime={post.published}>{formatPublicationDate(post.published)}</time></p><h1>{post.title}</h1><p className="lead">{post.excerpt}</p>
    <figure className="article-hero-image"><img className="article-thumbnail" src={post.image} alt={post.imageAlt} /><figcaption>Research brief illustration: {post.title}.</figcaption></figure>
    <section className="card"><h2>Key stats</h2><div className="research-stat-grid">{post.keyStats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><small>Source: {stat.source}</small></div>)}</div></section>
    <section className="card"><h2>Key takeaways</h2><ul>{post.takeaways.map((takeaway) => <li key={takeaway}>{takeaway}</li>)}</ul></section>
    {post.sections.map((section, si) => <section className="article-block" key={section.heading}><h2 id={`research-section-${si+1}`}>{section.heading}</h2>{section.paragraphs?.length ? section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : <p>{section.body}</p>}</section>)}
    {post.tables.map((table) => <section className="card" key={table.caption}><h2>{table.caption}</h2><div className="research-table-wrap"><table><caption className="sr-only">{table.caption}</caption><thead><tr>{table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead><tbody>{table.rows.map((row) => <tr key={row.join('|')}>{row.map((cell, index) => <td key={`${cell}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div></section>)}
    <section className="card"><h2>Sources ({post.sources.length})</h2><ol>{post.sources.map((source) => <li key={source.url}><a href={source.url} rel="noreferrer">{source.name}</a></li>)}</ol></section>
    <section className="card"><h2>Related research</h2><ul>{post.related.map((item) => <li key={item.href}><a href={canonicalContentHref(item.href)}>{item.label}</a></li>)}</ul></section>
  </div></div></article></main><Footer /></>;
}
