const photos = [
  {"src": "/section-images/D-OFFICE-001.webp", "alt": "Assistant in a team discussion"},
  {"src": "/section-images/D-I14-003.webp", "alt": "Assistant taking notes near a window"},
  {"src": "/section-images/D-OFFICE-109.webp", "alt": "Assistant handling a call"},
];

const sections: Record<string, number[]> = {
  "bookkeeping-administration": [0, 1],
  "calendar-and-inbox-support": [0, 1],
  "cold-calling-virtual-assistant": [1, 2],
  "customer-service-assistance": [2, 1],
  "ecommerce-assistance": [1, 2],
  "email-automation-setup-va": [1, 2],
  "executive-assistance": [1, 2],
  "expense-report-processing-virtual-assistant": [1, 2],
  "lead-generation-virtual-assistant": [1, 2],
  "marketing-coordination": [2, 1],
  "multilingual-chat-support": [1, 2],
  "multilingual-tech-support": [1, 2],
  "personal-assistant-services": [1, 2],
  "project-coordination": [0, 1],
  "real-estate-assistance": [0, 1],
  "real-estate-listing-support": [1, 2],
  "real-estate-market-research-assistant": [1, 2],
  "recruitment-assistance": [2, 1],
  "sales-administrative-support": [2, 1],
  "social-media-management-virtual-assistant": [1, 2],
  "transcription-services": [1, 2],
  "travel-planning-assistance": [1, 2],
  "website-maintenance-support": [1, 2],
};

export function sectionPhoto(slug: string, slot: number) {
  const route = slug.split("/").filter(Boolean).pop() || "";
  const index = sections[route]?.[slot] ?? (slot % photos.length);
  return photos[index] ?? photos[0];
}
