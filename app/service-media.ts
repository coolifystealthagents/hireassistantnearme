export type ServiceMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  objectPosition?: string;
  workflow: { src: string; alt: string; width: number; height: number };
};

export const serviceMedia = {
  'executive-assistance': { src: '/images/assistant-maya.jpg', alt: 'Remote executive assistant working at an organized desk', width: 800, height: 1200, label: 'Leadership support', objectPosition: 'center 18%', workflow: { src: '/images/marketing/team-workflow-review.jpg', alt: 'Colleagues reviewing a prepared work item together', width: 1200, height: 1799 } },
  'calendar-and-inbox-support': { src: '/images/calendar-assistant.jpg', alt: 'Remote assistant reviewing calendar information on a laptop', width: 1400, height: 933, label: 'Inbox and calendar', workflow: { src: '/images/marketing/evidence-review-laptop.jpg', alt: 'Two colleagues checking a prepared item on a laptop', width: 1200, height: 800 } },
  'project-coordination': { src: '/images/aug20-blog-meeting-notes.webp', alt: 'Editorial view of project meeting notes and assigned actions', width: 1024, height: 1024, label: 'Project delivery', workflow: { src: '/images/marketing/workflow-planning-session.jpg', alt: 'A team mapping the stages of a repeatable workflow', width: 1200, height: 800 } },
  'customer-service-assistance': { src: '/images/aug20-blog-support-escalations.webp', alt: 'Editorial view of a customer support escalation workflow', width: 1024, height: 1024, label: 'Customer operations', workflow: { src: '/images/marketing/remote-operations-work.jpg', alt: 'A professional working through an operations queue', width: 1200, height: 800 } },
  'sales-administrative-support': { src: '/images/aug20-blog-crm-cleanup.webp', alt: 'Editorial view of organized CRM records and follow-up work', width: 1024, height: 1024, label: 'Sales operations', workflow: { src: '/images/marketing/evidence-review-laptop.jpg', alt: 'Colleagues reviewing prepared records together', width: 1200, height: 800 } },
  'ecommerce-assistance': { src: '/images/aug20-blog-order-exceptions.webp', alt: 'Editorial view of an ecommerce order exception queue', width: 1024, height: 1024, label: 'Ecommerce operations', workflow: { src: '/images/marketing/remote-operations-work.jpg', alt: 'A remote operations professional reviewing work at a computer', width: 1200, height: 800 } },
  'real-estate-assistance': { src: '/images/aug20-blog-listing-admin.webp', alt: 'Editorial view of real estate listing administration', width: 1024, height: 1024, label: 'Listing administration', workflow: { src: '/images/marketing/workflow-planning-session.jpg', alt: 'A team defining a documented administration workflow', width: 1200, height: 800 } },
  'marketing-coordination': { src: '/images/aug20-blog-content-calendar.webp', alt: 'Editorial view of a structured marketing content calendar', width: 1024, height: 1024, label: 'Marketing operations', workflow: { src: '/images/marketing/team-workflow-review.jpg', alt: 'A team reviewing coordinated work and next actions', width: 1200, height: 1799 } },
  'bookkeeping-administration': { src: '/images/aug20-blog-invoice-followup.webp', alt: 'Editorial view of an invoice follow-up workflow', width: 1024, height: 1024, label: 'Record administration', workflow: { src: '/images/marketing/evidence-review-laptop.jpg', alt: 'A prepared record being checked during owner review', width: 1200, height: 800 } },
  'recruitment-assistance': { src: '/images/aug21-blog-interview-notes.webp', alt: 'Editorial view of structured candidate interview notes', width: 1536, height: 1024, label: 'Recruiting operations', workflow: { src: '/images/marketing/workflow-planning-session.jpg', alt: 'Colleagues mapping a consistent review process', width: 1200, height: 800 } },
} as const satisfies Record<string, ServiceMedia>;

export type ServiceMediaSlug = keyof typeof serviceMedia;

export function serviceMediaFor(slug: string): ServiceMedia {
  const media = serviceMedia[slug as ServiceMediaSlug];
  if (!media) throw new Error(`Missing service media for ${slug}`);
  return media;
}
