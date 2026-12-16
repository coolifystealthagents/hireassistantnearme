import { additionalServices, ApprovedServicePage, approvedServiceMetadata } from "../approved-additions";
import "./service-editorial-layout.css";
import serviceReviews from "../service-reviews.json";
import { serviceOperatingGuide } from "../service-operating-guide";
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CTA, Footer, Header, JsonLd } from '../../components';
import { site } from '../../data';
import { fleetServices } from '../../fleet-data';
import { serviceDetails } from '../../service-content';
import { serviceMediaFor } from '../../service-media';

const relatedServiceSlugs: Record<string, string[]> = {
  'executive-assistance': ['calendar-and-inbox-support', 'project-coordination', 'recruitment-assistance'],
  'calendar-and-inbox-support': ['executive-assistance', 'customer-service-assistance', 'project-coordination'],
  'customer-service-assistance': ['ecommerce-assistance', 'sales-administrative-support', 'executive-assistance'],
  'sales-administrative-support': ['marketing-coordination', 'customer-service-assistance', 'project-coordination'],
  'ecommerce-assistance': ['customer-service-assistance', 'bookkeeping-administration', 'marketing-coordination'],
  'real-estate-assistance': ['sales-administrative-support', 'bookkeeping-administration', 'project-coordination'],
  'marketing-coordination': ['sales-administrative-support', 'project-coordination', 'ecommerce-assistance'],
  'bookkeeping-administration': ['ecommerce-assistance', 'project-coordination', 'executive-assistance'],
  'recruitment-assistance': ['executive-assistance', 'project-coordination', 'calendar-and-inbox-support'],
  'project-coordination': ['executive-assistance', 'marketing-coordination', 'recruitment-assistance'],
};

export function generateStaticParams() { return [...fleetServices.map((service) => ({ slug: service.slug })), ...additionalServices.map((service) => ({ slug: service.slug }))]; }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const approved = additionalServices.find((service) => service.slug === slug);
  if (approved) return approvedServiceMetadata(approved);

  const service = fleetServices.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.desc,
    alternates: { canonical: `${site.url}/services/${slug}` },
    openGraph: { title: service.title, description: service.desc, url: `${site.url}/services/${slug}`, images: [serviceMediaFor(slug).src] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const approved = additionalServices.find((service) => service.slug === slug);
  if (approved) return <><Header /><ApprovedServicePage service={approved} /><Footer /></>;

  const guide = serviceOperatingGuide[slug];
  const review = serviceReviews[slug as keyof typeof serviceReviews];

  const service = fleetServices.find((item) => item.slug === slug);
  const detail = serviceDetails[slug];
  if (!service || !detail) notFound();
  const image = serviceMediaFor(slug);
  const related = (relatedServiceSlugs[slug] || [])
    .map((relatedSlug) => fleetServices.find((item) => item.slug === relatedSlug))
    .filter((item): item is (typeof fleetServices)[number] => Boolean(item));
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.desc, url: `${site.url}/services/${slug}`, provider: { '@type': 'Organization', name: 'StealthAgents', url: 'https://stealthagents.com/' }, areaServed: 'Remote' },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: detail.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Services', item: `${site.url}/services` }, { '@type': 'ListItem', position: 2, name: service.title, item: `${site.url}/services/${slug}` }] },
  ];

  return <><Header /><main className="service-editorial-page">
    <JsonLd data={schema} />
    <section className="fleet-hero service-detail-hero"><div className="container service-hero-grid"><div><p className="fleet-kicker">Philippines-based remote support</p><h1>{service.title}</h1><p>{service.desc}</p><p className="service-audience">{detail.audience}</p><div className="button-row"><a className="btn primary" href="/contact-us">Discuss this role</a><a className="btn secondary" href="/services">Compare all services</a></div></div><figure className="service-hero-photo"><img src={image.src} alt={image.alt} width={image.width} height={image.height} /><figcaption>Illustrative role view. Hire Assistant Near Me recruits remote assistants in the Philippines; it does not provide local or in-person workers.</figcaption></figure></div></section>
      <nav className="service-layout-jumps" aria-label="On this service page">
        <a href="#service-workflow">Workflow</a>
        <a href="#service-scenarios">Examples</a>
        <a href="#service-review-example">Review example</a>
        <a href="#service-questions">Questions</a>
      </nav>


    <section className="section"><div className="container"><div className="section-heading"><div><p className="eyebrow">A usable role brief</p><h2>Inputs, outputs, and review rules.</h2></div><p>For {service.title.toLowerCase()}, begin with {detail.inputs[0].toLowerCase()} and review {detail.outputs[0].toLowerCase()} before widening the lane.</p></div><div className="service-evidence-grid">
      <article><span>Required context</span><h3>Inputs the role needs</h3><ul>{detail.inputs.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <article><span>Reviewable work</span><h3>Outputs to expect</h3><ul>{detail.outputs.map((item) => <li key={item}>{item}</li>)}</ul></article>
      <article><span>Owner review</span><h3>Quality checks</h3><ul>{detail.quality.map((item) => <li key={item}>{item}</li>)}</ul></article>
    </div></div></section>

    <section id="service-workflow" className="service-workflow-band"><div className="container service-workflow-grid"><figure className="service-workflow-visual"><img src={image.workflow.src} alt={image.workflow.alt} width={image.workflow.width} height={image.workflow.height} loading="lazy" /><figcaption>Build the lane around visible work, a named reviewer, and a repeatable handoff.</figcaption></figure><div className="service-workflow-copy"><p className="eyebrow light">From brief to reviewed output</p><h2>Make the handoff visible before adding access.</h2><div className="service-workflow-steps"><article><span>Input</span><h3>Name the starting material</h3><p>{detail.inputs[0]}</p></article><article><span>Prepared work</span><h3>Define what comes back</h3><p>{detail.outputs[0]}</p></article><article><span>Owner check</span><h3>Keep a review rule</h3><p>{detail.quality[0]}</p></article></div></div></div></section>

    <section className="service-fit-section"><div className="container service-fit-grid"><div className="service-fit-copy"><p className="eyebrow light">Remote versus local</p><h2>Use remote support for tool-based preparation.</h2><p>In this role, the remote lane can cover {service.tasks[0].toLowerCase()}. The accountable owner still controls {service.controls[0].toLowerCase()}.</p><a className="text-link light-link" href="/compare/local-vs-remote-assistant">Read the local versus remote comparison →</a></div><div className="service-fit-board"><article><span>Good remote lane</span><ul>{service.tasks.map((item) => <li key={item}>{item}</li>)}</ul></article><article><span>Owner controls</span><ul>{service.controls.map((item) => <li key={item}>{item}</li>)}</ul></article></div></div></section>

    <section id="service-scenarios" className="section service-scenarios"><div className="container"><div className="section-heading"><div><p className="eyebrow">Real workflow examples</p><h2>What the handoff looks like.</h2></div><p>The first example, {detail.scenarios[0].title.toLowerCase()}, shows both the prepared work and the point where owner review begins.</p></div><div className="scenario-grid">{detail.scenarios.map((scenario) => <article key={scenario.title}><h3>{scenario.title}</h3><p>{scenario.body}</p></article>)}</div>{guide && <article><h3>{guide.title}</h3><p>{guide.start}</p><p>{guide.example}</p><p>{guide.handoff}</p></article>}</div></section>

    <section className="service-review-example" id="service-review-example" aria-labelledby="service-review-heading">
        <div>
          <h2 id="service-review-heading" data-assistant-review="">{review.title}</h2>
          <p>{review.body}</p>
        </div>
      </section>
      <section className="section muted-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">First-week rollout</p><h2>Start narrow enough to review daily.</h2></div><p>The opening checkpoint is specific to this lane: {service.firstWeek[0]}</p></div><ol className="rollout-list">{service.firstWeek.map((item, index) => <li key={item}><span>{index + 1}</span><p>{item}</p></li>)}</ol></div></section>

    <section className="section"><div id="service-questions" className="container faq-layout"><div><p className="eyebrow">Common questions</p><h2>{service.title} questions</h2></div><div>{detail.faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}{guide && <details><summary>{guide.question}</summary><p>{guide.answer}</p></details>}<details data-assistant-review-faq=""><summary>{review.question}</summary><p>{review.answer}</p></details></div></div></section>

    <section className="section related-services"><div className="container"><p className="eyebrow">Related role plans</p><h2>Compare adjacent support lanes.</h2><div className="related-service-links">{related.map((item) => <a href={`/services/${item.slug}`} key={item.slug}><span>{item.title}</span><small>{item.desc}</small></a>)}</div></div></section>
    <CTA />
  </main><Footer /></>;
}
