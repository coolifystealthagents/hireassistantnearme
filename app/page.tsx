import { Header, Footer, JsonLd } from './components';
import { localMarkets, roles, site } from './data';
import { publishedBlogPosts } from './content-policy';
import { TestimonialsRail } from './booking-components';

export const metadata = { alternates: { canonical: '/' } };

const roleDetails = [
  { title: roles[0], note: 'Calendar, inbox, meeting prep, and loose ends that follow you home.', fit: 'Owner and leadership support', signal: 'Protect attention', image: '/images/marketing/team-workflow-review.jpg', alt: 'Colleagues reviewing work together around laptops', width: 1200, height: 1799 },
  { title: roles[1], note: 'Ticket sorting, reply drafts, call notes, and follow-up during your business hours.', fit: 'Customer operations', signal: 'Keep queues moving', image: '/images/marketing/remote-operations-work.jpg', alt: 'A professional working at a desktop computer in an office', width: 1200, height: 800 },
  { title: roles[3], note: 'CRM upkeep, document prep, reports, and recurring admin that needs a steady owner.', fit: 'Back-office operations', signal: 'Make work visible', image: '/images/marketing/evidence-review-laptop.jpg', alt: 'People reviewing a work item together on a laptop', width: 1200, height: 800 },
];

const tasks = ['Inbox and calendar', 'Customer follow-up', 'CRM cleanup', 'Reports and admin'];

export default function Home() {
  const schema = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.brand, url: site.url };
  return <><Header/><main className="finder-home editorial-home" data-design="editorial-role-finder-2026"><JsonLd data={schema}/>
    <section className="finder-hero editorial-home-hero">
      <div className="container hero-shell">
        <div className="hero-copy">
          <p className="eyebrow">Philippines-based remote support</p>
          <h1>Find an assistant who fits your workday.</h1>
          <p className="hero-deck">Keep in-person work with your local team. Give repeat online work a clear owner, documented boundaries, and hours that fit your workday.</p>
          <ol className="hero-role-path" aria-label="Build a focused assistant role">
            <li><span>Work</span><b>Name the repeated work</b></li>
            <li><span>Boundary</span><b>Mark the decisions you keep</b></li>
            <li><span>Review</span><b>Set the review rhythm</b></li>
          </ol>
          <div className="hero-actions">
            <a className="btn primary" href="/contact-us" id="cta-page-action-1">Build my role brief</a>
            <a className="text-link" href="#roles" id="cta-page-action-2">See common starting lanes <span>↓</span></a>
          </div>
        </div>
        <figure className="hero-visual editorial-hero-media">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/marketing/responsive-v1/distributed-operations-office-480.webp 480w, /images/marketing/responsive-v1/distributed-operations-office-640.webp 640w, /images/marketing/responsive-v1/distributed-operations-office-768.webp 768w, /images/marketing/responsive-v1/distributed-operations-office-1200.webp 1200w"
              sizes="(max-width: 720px) calc(100vw - 28px), (max-width: 1100px) calc(100vw - 48px), 560px"
            />
            <img src="/images/marketing/distributed-operations-office.jpg" alt="A team working across shared desks in a professional office" width="1200" height="800" fetchPriority="high"/>
          </picture>
          <figcaption>Start with the work: the tools, handoffs, decisions, and review rhythm.</figcaption>
        </figure>
        <div className="hero-proof" aria-label="Service boundaries">
          <div><strong>Philippines</strong><span>Recruiting location</span></div>
          <div><strong>Remote only</strong><span>Delivery model</span></div>
          <div><strong>Role first</strong><span>Matching approach</span></div>
        </div>
      </div>
      <div className="container home-review-proof"><TestimonialsRail /></div>
      <div className="container task-strip" aria-label="Common assistant tasks">
        <span className="strip-label">Common starting points</span>
        {tasks.map((task) => <a href="#roles" key={task}>{task}</a>)}
      </div>
    </section>

    <section className="section role-section" id="roles">
      <div className="container">
        <div className="section-heading"><div><p className="eyebrow">Choose the lane, then the person</p><h2>Give recurring work a clear edge.</h2></div><p>A tighter brief makes screening, onboarding, and review easier. Start with one workstream and add responsibility only when the handoff is working.</p></div>
        <div className="role-grid editorial-role-grid">
          {roleDetails.map((role, index) => <article className="role-card editorial-role-card" key={role.title}>
            <figure><picture>
              <source
                type="image/webp"
                srcSet={`${role.image.replace('.jpg', '-480.webp').replace('/marketing/', '/marketing/responsive-v1/')} 480w, ${role.image.replace('.jpg', '-640.webp').replace('/marketing/', '/marketing/responsive-v1/')} 640w, ${role.image.replace('.jpg', '-768.webp').replace('/marketing/', '/marketing/responsive-v1/')} 768w, ${role.image.replace('.jpg', '-1200.webp').replace('/marketing/', '/marketing/responsive-v1/')} 1200w`}
                sizes="(max-width: 760px) calc(100vw - 28px), (max-width: 1040px) calc(50vw - 36px), 378px"
              />
              <img src={role.image} alt={role.alt} width={role.width} height={role.height} loading="lazy" decoding="async" />
            </picture></figure>
            <header><small>{role.fit}</small><span>{role.signal}</span></header>
            <div className="role-body"><h3>{role.title}</h3><p>{role.note}</p><a id={`cta-home-role-add-${index}`} href="/contact-us">Add this lane to my brief <span>→</span></a></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="decision-section">
      <div className="container decision-grid">
        <div className="decision-intro"><p className="eyebrow light">The location test</p><h2>Keep physical work local. Send online work to the Philippines.</h2><p>If someone needs the office key, this service is not the right fit. If the work lives in your inbox, calendar, CRM, or help desk, a Filipino remote assistant can handle it during agreed hours.</p><a className="btn cream" href="/compare/local-vs-remote-assistant" id="cta-page-action-3">Use the full comparison</a></div>
        <div className="decision-board">
          <div className="board-head"><span>Keep with your local team</span><span>Send to a Filipino assistant</span></div>
          <div className="board-row"><div><b>Front desk coverage</b><small>Walk-ins and on-site calls</small></div><div><b>Inbox triage</b><small>Drafts, labels, and follow-up</small></div></div>
          <div className="board-row"><div><b>Paper files</b><small>Scanning and physical records</small></div><div><b>CRM upkeep</b><small>Notes, stages, and reminders</small></div></div>
          <div className="board-row"><div><b>Office errands</b><small>Mail, supplies, and drop-offs</small></div><div><b>Scheduling</b><small>Calendars and confirmations</small></div></div>
          <div className="board-foot">We provide remote talent only from the Philippines. We do not fill in-person positions.</div>
        </div>
      </div>
    </section>

    <section className="section markets-section">
      <div className="container">
        <div className="section-heading compact"><div><p className="eyebrow">Built around a real workday</p><h2>One search. Different local needs.</h2></div><p>The same assistant brief will not work for every city or business. These examples show how the task mix can change.</p></div>
        <div className="market-grid">{localMarkets.map((market) => <article key={market.city}><p className="market-context">Local workflow example</p><h3>{market.city}</h3><p>{market.focus}</p><span>{market.tasks}</span></article>)}</div>
      </div>
    </section>

    <section className="brief-section editorial-brief-section">
      <div className="container brief-grid">
        <div className="brief-copy"><p className="eyebrow">A useful first brief</p><h2>Start with three operating decisions.</h2><p>You do not need a polished job description or a stack of SOPs. You need a repeatable task, a clear boundary, and a review point.</p></div>
        <div className="brief-steps editorial-brief-steps">
          <article><span>Repeat work</span><div><b>Name what keeps returning</b><p>Capture the task that comes back every day or week.</p></div></article>
          <article><span>Decision boundary</span><div><b>Keep judgment with an owner</b><p>Mark approvals, money decisions, and customer promises.</p></div></article>
          <article><span>Review rhythm</span><div><b>Decide when the work is checked</b><p>Review closely at first, then adjust as reliability grows.</p></div></article>
        </div>
      </div>
    </section>


    <section className="section reading-section">
      <div className="container">
        <div className="section-heading compact"><div><p className="eyebrow">Do the homework without the rabbit hole</p><h2>Plain hiring guides.</h2></div><a className="text-link" href="/research" id="cta-page-action-4">Explore research <span>↗</span></a></div>
        <div className="reading-grid editorial-reading-list">{publishedBlogPosts.slice(0,3).map((post) => {
          return <a href={`/blog/${post.slug}`} key={post.slug}>
            <div><span>{(post as { minutes?: number }).minutes || 10} min read</span><h3>{post.title}</h3><p>{post.excerpt}</p><b>Read guide <span aria-hidden="true">→</span></b></div>
          </a>;
        })}</div>
      </div>
    </section>

  </main><Footer/></>;
}
