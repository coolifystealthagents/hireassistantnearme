import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import data from "./approved-additions.json";
import "./approved-additions.css";

const design = {"page": "", "hero": "fleet-hero service-detail-hero", "heroGrid": "container service-hero-grid", "heroCopy": "", "eyebrow": "fleet-kicker", "photo": "service-hero-photo", "jumps": "container approved-jumps", "body": "container section", "pair": "service-evidence-grid", "workflow": "service-workflow-band", "close": "service-fit-section", "directory": "container service-directory", "cta": "btn primary", "back": "text-link", "closeCta": "btn primary"};
const origin = "https://hireassistantnearme.com";

export const additionalServices = data.services;
type ApprovedService = (typeof additionalServices)[number];

export function approvedServiceMetadata(service: ApprovedService): Metadata {
  const url = `${origin}/services/${service.slug}`;
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: url },
    openGraph: { type: 'website', title: service.title, description: service.summary, url, images: [{ url: service.image, alt: service.alt }] },
  };
}

export function ApprovedServicePage({ service }: { service: ApprovedService }) {
  return <main className={`${design.page} approved-service-page`} data-approved-service="">
    <section className={design.hero} aria-labelledby="approved-service-heading">
      <div className={design.heroGrid}>
        <div className={design.heroCopy}>
          <Link className={design.back} href="/services">All services</Link>
          <p className={design.eyebrow}>{service.category}</p>
          <h1 id="approved-service-heading">{service.title}</h1>
          <p>{service.summary}</p>
          <Link className={design.cta} href="/contact-us">{service.cta}</Link>
        </div>
        <figure className={`${design.photo} approved-service-photo`}>
          <Image unoptimized src={service.image} alt={service.alt} fill sizes="(max-width: 760px) 95vw, 52vw" priority />
        </figure>
      </div>
    </section>
    <nav className={design.jumps} aria-label="On this service page">
      <a href="#service-scope">Scope</a>
      <a href="#service-workflow">Workflow</a>
      <a href="#service-deliverables">Deliverables</a>
      <a href="#service-example">Work example</a>
      <a href="#service-questions">Questions</a>
    </nav>
    <section id="service-scope" className={design.body}>
      <h2>Scope and starting materials</h2>
      <p>{service.problem}</p>
      <div className={design.pair}>
        <div><h3>What we handle</h3><ul>{service.scope.map(s => <li key={s}>{s}</li>)}</ul></div>
        <div><h3>What you provide</h3><ul>{service.inputs.map(s => <li key={s}>{s}</li>)}</ul></div>
      </div>
    </section>
    <section id="service-workflow" className={design.workflow}>
      <div className={design.body}>
        <h2>How the work runs</h2>
        <ol className="approved-service-steps">
          {service.workflow.map(s => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ol>
      </div>
    </section>
    <section id="service-deliverables" className={design.body}>
      <div className={design.pair}>
        <div><h2>What you receive</h2><ul>{service.outputs.map(s => <li key={s}>{s}</li>)}</ul></div>
        <div><h2>Approval and handoff</h2><p>{service.boundary}</p><p>{service.handoff}</p></div>
      </div>
    </section>
    <section id="service-example" className={`${design.body} approved-service-example`}>
      <p className={design.eyebrow}>Illustrative workflow</p>
      <h2>What a handoff looks like</h2>
      <p>{service.example}</p>
    </section>
    <section id="service-questions" className={`${design.body} approved-service-questions`}>
      <h2>Questions before you start</h2>
      {service.faq.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
    </section>
    <section className={`${design.close} approved-service-close`}>
      <div className={design.body}>
        <h2>Review your {service.closeTitle.toLowerCase()} scope</h2>
        <p>{service.closeBody}</p>
        <Link className={design.closeCta} href="/contact-us">{service.cta}</Link>
      </div>
    </section>
    <nav className={design.body} aria-label="Related services">
      <Link className={design.back} href={service.related.href}>{service.related.label}</Link>
      <span aria-hidden="true"> · </span>
      <Link className={design.back} href="/services">See all services</Link>
    </nav>
  </main>;
}

export function ApprovedServiceDirectory() {
  return <section className={`${design.directory} approved-service-directory`} aria-labelledby="approved-directory-heading">
    <h2 id="approved-directory-heading">{data.directoryTitle}</h2>
    <nav className="approved-directory-jumps" aria-label="Additional service categories">
      {data.categories.map(c => <a href={`#${c.id}`} key={c.id}>{c.label}</a>)}
    </nav>
    {data.categories.map(c => <section key={c.id} aria-labelledby={c.id}>
      <h3 id={c.id}>{c.label}</h3>
      <ul className="approved-directory-cards">
        {additionalServices.filter(s => s.category === c.label).map(s => <li key={s.slug}>
          <Link href={`/services/${s.slug}`}>
            <Image unoptimized src={s.image} width={480} height={300} sizes="(max-width: 650px) 90vw, 280px" alt="" />
            <div><h4>{s.title}</h4><p>{s.summary}</p></div>
          </Link>
        </li>)}
      </ul>
    </section>)}
  </section>;
}
