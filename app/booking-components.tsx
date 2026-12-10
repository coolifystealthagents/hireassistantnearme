"use client";

import { useRef, useState } from 'react';
import reviewProvenance from './review-provenance.json';

const stealthAgentsReviewSource = reviewProvenance.source;
const stealthAgentsReviews = reviewProvenance.records;

export function TestimonialsRail({ contact = false }: { contact?: boolean }) {
  const headingId = contact ? 'contact-stealth-agents-reviews' : 'booking-stealth-agents-reviews';
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeReview, setActiveReview] = useState(0);

  function showReview(nextIndex: number) {
    const reviewCount = stealthAgentsReviews.length;
    const index = (nextIndex + reviewCount) % reviewCount;
    setActiveReview(index);
    const card = viewportRef.current?.querySelector<HTMLElement>(`[data-review-index="${index}"]`);
    card?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
  }

  return <section className={`sa-testimonials${contact ? ' sa-testimonials-contact' : ''}`} aria-labelledby={headingId}>
    <div className="sa-testimonial-heading"><div><p>Verified first-party collection</p><h2 id={headingId}>StealthAgents reviews</h2></div><div className="sa-testimonial-meta"><span aria-live="polite">{activeReview + 1} / {stealthAgentsReviews.length}</span><a href={stealthAgentsReviewSource} rel="noreferrer">Source</a></div></div>
    <div className="sa-testimonial-viewport" ref={viewportRef} role="region" aria-labelledby={headingId} aria-describedby={`${headingId}-hint`}>
      <div className="sa-testimonial-track">
        {stealthAgentsReviews.map((item, index) => <article className="sa-testimonial-card" key={`${item.name}-${index}`} tabIndex={0} data-review-index={index} aria-label={`Review ${index + 1} of ${stealthAgentsReviews.length}`}>
          <div className="sa-testimonial-stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
          <h3>{item.headline}</h3><blockquote>“{item.body}”</blockquote><p>{item.name}</p><span className="sa-testimonial-source">{item.detail}</span>
        </article>)}
      </div>
    </div>
    <div className="sa-testimonial-footer"><p className="sa-testimonial-hint" id={`${headingId}-hint`}>Reviews move only when you choose. Use the controls or scroll horizontally.</p><div className="sa-testimonial-controls" aria-label="Review navigation"><button type="button" onClick={() => showReview(activeReview - 1)} aria-label="Show previous review"><span aria-hidden="true">←</span> Previous</button><button type="button" onClick={() => showReview(activeReview + 1)} aria-label="Show next review">Next <span aria-hidden="true">→</span></button></div></div>
  </section>;
}
