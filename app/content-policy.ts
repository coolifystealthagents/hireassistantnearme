import retiredArticlePaths from "./retired-articles.json";
const retiredArticles = new Set<string>(retiredArticlePaths);
import { blogPosts } from './data';
import { researchPosts } from './fleet-data';

// Explicit editorial release manifest. These five cornerstone guides were retained
// after source and claim review. Date-generated article batches are deliberately
// excluded rather than cosmetically rewritten or scored by mutable similarity rules.
export const approvedBlogSlugs = new Set([
  'local-vs-remote-administrative-assistant-benchmark-2026',
  'administrative-assistant-benchmarks-small-business-2026',
  'hire-filipino-virtual-assistant',
  'virtual-assistant-security-checklist',
  'general-office-clerk-outlook-task-design-2026',
  'assistant-trial-task-safety',
  'assistant-reference-consent-control',
  'interview-schedule-accommodation-route',
  'candidate-equipment-readiness-check',
  'availability-claim-verification',
  'language-assessment-evidence',
  'background-check-vendor-coordination',
  'offer-letter-version-control',
  'onboarding-buddy-assignment',
  'probation-checkin-evidence',
  'offboarding-knowledge-capture',
  'provider-replacement-continuity',
]);


// Current date-batch release manifest. Kept separate from the retained cornerstone list.
const publishedBatchBlogSlugs = new Set([
    // 2026-10-28 batch. Keep each date batch explicit so a later run cannot
    // relabel or silently retire an earlier publication.
    'hireassistantnearme-audit-a-role-scorecard-handoff-for-hidden-assumptions',
    'hireassistantnearme-design-an-exception-lane-for-candidate-intake-that-stops-safely',
    'hireassistantnearme-rebuild-trust-in-work-sample-after-a-wrong-update',
    'hireassistantnearme-keep-interview-panel-evidence-usable-across-a-system-migration',
    'hireassistantnearme-write-a-backup-owner-plan-for-reference-check',
    'hireassistantnearme-set-a-same-day-close-rule-for-offer-packet',
    'hireassistantnearme-review-trial-plan-permissions-after-a-role-change',
    'hireassistantnearme-create-a-weekly-30-day-review-evidence-sample',
    'hireassistantnearme-document-a-role-scorecard-decision-without-overstepping',
    'hireassistantnearme-handle-a-disputed-candidate-intake-record-without-rewriting-history',
    'hireassistantnearme-prepare-work-sample-for-an-audit-walkthrough',
    'hireassistantnearme-run-a-monthly-interview-panel-recovery-drill',
    'hireassistantnearme-build-a-daily-queue-review-for-interview-panel',
    'hireassistantnearme-close-work-sample-only-when-the-destination-record-changes',
    'hireassistantnearme-create-a-source-preserving-entry-check-for-role-scorecard',
    'hireassistantnearme-design-a-first-week-shadow-plan-for-30-day-review',
    'hireassistantnearme-handle-missing-evidence-in-reference-check-without-guessing',
    'hireassistantnearme-keep-role-scorecard-moving-through-leave-and-time-zone-gaps',
    'hireassistantnearme-review-access-and-permissions-around-interview-panel-every-month',
    'hireassistantnearme-run-a-weekly-quality-sample-on-candidate-intake',
    'hireassistantnearme-separate-preparation-from-approval-in-work-sample',
    'hireassistantnearme-set-a-safe-stop-rule-for-offer-packet',
    'hireassistantnearme-trace-every-candidate-intake-change-to-a-named-owner',
    'hireassistantnearme-write-a-correction-record-for-trial-plan-that-survives-review',
    'hireassistantnearme-build-a-first-week-shadow-plan-for-role-scorecard',
    'hireassistantnearme-build-a-two-person-verification-step-for-work-sample',
    'hireassistantnearme-create-a-recovery-checklist-for-interview-panel',
    'hireassistantnearme-define-a-stop-work-trigger-for-30-day-review',
    'hireassistantnearme-define-the-minimum-evidence-for-work-sample',
    'hireassistantnearme-design-a-daily-control-board-for-role-scorecard',
    'hireassistantnearme-keep-a-correction-log-for-candidate-intake',
    'hireassistantnearme-run-a-monthly-control-review-for-interview-panel',
    'hireassistantnearme-run-a-surprise-sample-of-offer-packet',
    'hireassistantnearme-set-a-stale-record-rule-for-reference-check',
    'hireassistantnearme-write-a-customer-safe-status-note-for-trial-plan',
    'hireassistantnearme-write-a-decision-rights-note-for-candidate-intake',
    'hireassistantnearme-build-a-role-scorecard-intake-record-that-survives-review',
    'hireassistantnearme-map-the-source-of-truth-for-candidate-intake',
    'hireassistantnearme-onboard-a-va-into-candidate-intake-in-the-first-week',
    'hireassistantnearme-report-interview-panel-without-vanity-metrics',
    'hireassistantnearme-review-access-before-changing-trial-plan',
    'hireassistantnearme-run-a-weekly-review-for-role-scorecard',
    'hireassistantnearme-run-an-exception-queue-for-interview-panel',
    'hireassistantnearme-sample-quality-for-offer-packet-without-guessing',
    'hireassistantnearme-set-approval-boundaries-around-reference-check',
    'hireassistantnearme-standardize-30-day-review-updates-across-the-team',
    'hireassistantnearme-write-a-handoff-protocol-for-work-sample',
    'hireassistantnearme-write-an-sop-for-work-sample-that-people-use',
]);

for (const post of blogPosts) if (['2026-11-22','2026-11-23','2026-11-24'].includes(post.published)) publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-21') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-20') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-19') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-18') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-17') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-16') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-02') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-05') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-06') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-07') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-08') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-09') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-11') publishedBatchBlogSlugs.add(post.slug);
for (const post of blogPosts) if (post.published === '2026-11-10') publishedBatchBlogSlugs.add(post.slug);

export const publishedBlogPosts = blogPosts.filter((post) => approvedBlogSlugs.has(post.slug) || publishedBatchBlogSlugs.has(post.slug)).filter(item => !retiredArticles.has("/blog/"+item.slug));

const editorialCards: Record<string, { src: string; alt: string; width: number; height: number }> = {
  ...Object.fromEntries(blogPosts.filter((post) => post.published === '2026-11-05').map((post) => [post.slug, { src: post.image, alt: post.title, width: 1200, height: 630 }])),
  'local-vs-remote-administrative-assistant-benchmark-2026': {
    src: '/images/local-vs-remote-admin-benchmark-2026.webp',
    alt: 'Editorial comparison of local and remote administrative support',
    width: 1672, height: 941,
  },
  'administrative-assistant-benchmarks-small-business-2026': {
    src: '/images/administrative-assistant-benchmarks-2026.webp',
    alt: 'Editorial chart for administrative assistant workload benchmarks',
    width: 1672, height: 941,
  },
  'hire-filipino-virtual-assistant': {
    src: '/images/aug21-blog-role-briefs.webp',
    alt: 'Editorial illustration of a structured assistant role brief',
    width: 1536, height: 1024,
  },
  'virtual-assistant-security-checklist': {
    src: '/images/sep3-research-least-privilege.webp',
    alt: 'Editorial illustration of least-privilege access controls',
    width: 1536, height: 1024,
  },
  'general-office-clerk-outlook-task-design-2026': {
    src: '/images/aug20-blog-meeting-notes.webp',
    alt: 'Editorial illustration of office notes and assigned follow-up tasks',
    width: 1024, height: 1024,
  },
  'assistant-trial-task-safety': { src: '/images/oct22-assistant-trial-task-safety.png', alt: 'Assistant trial task safety illustrated workflow', width: 1200, height: 630 },
  'assistant-reference-consent-control': { src: '/images/oct22-assistant-reference-consent-control.png', alt: 'Assistant reference consent control illustrated workflow', width: 1200, height: 630 },
  'interview-schedule-accommodation-route': { src: '/images/oct22-interview-schedule-accommodation-route.png', alt: 'Interview schedule accommodation route illustrated workflow', width: 1200, height: 630 },
  'candidate-equipment-readiness-check': { src: '/images/oct22-candidate-equipment-readiness-check.png', alt: 'Candidate equipment readiness check illustrated workflow', width: 1200, height: 630 },
  'availability-claim-verification': { src: '/images/oct22-availability-claim-verification.png', alt: 'Availability claim verification illustrated workflow', width: 1200, height: 630 },
  'language-assessment-evidence': { src: '/images/oct22-language-assessment-evidence.png', alt: 'Language assessment evidence illustrated workflow', width: 1200, height: 630 },
  'background-check-vendor-coordination': { src: '/images/oct22-background-check-vendor-coordination.png', alt: 'Background check vendor coordination illustrated workflow', width: 1200, height: 630 },
  'offer-letter-version-control': { src: '/images/oct22-offer-letter-version-control.png', alt: 'Offer letter version control illustrated workflow', width: 1200, height: 630 },
  'onboarding-buddy-assignment': { src: '/images/oct22-onboarding-buddy-assignment.png', alt: 'Onboarding buddy assignment illustrated workflow', width: 1200, height: 630 },
  'probation-checkin-evidence': { src: '/images/oct22-probation-checkin-evidence.png', alt: 'Probation checkin evidence illustrated workflow', width: 1200, height: 630 },
  'offboarding-knowledge-capture': { src: '/images/oct22-offboarding-knowledge-capture.png', alt: 'Offboarding knowledge capture illustrated workflow', width: 1200, height: 630 },
  'provider-replacement-continuity': { src: '/images/oct22-provider-replacement-continuity.png', alt: 'Provider replacement continuity illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-build-a-role-scorecard-intake-record-that-survives-review': { src: '/images/oct25/hireassistantnearme-build-a-role-scorecard-intake-record-that-survives-review.png', alt: 'hireassistantnearme build a role scorecard intake record that survives review illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-map-the-source-of-truth-for-candidate-intake': { src: '/images/oct25/hireassistantnearme-map-the-source-of-truth-for-candidate-intake.png', alt: 'hireassistantnearme map the source of truth for candidate intake illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-onboard-a-va-into-candidate-intake-in-the-first-week': { src: '/images/oct25/hireassistantnearme-onboard-a-va-into-candidate-intake-in-the-first-week.png', alt: 'hireassistantnearme onboard a va into candidate intake in the first week illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-report-interview-panel-without-vanity-metrics': { src: '/images/oct25/hireassistantnearme-report-interview-panel-without-vanity-metrics.png', alt: 'hireassistantnearme report interview panel without vanity metrics illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-review-access-before-changing-trial-plan': { src: '/images/oct25/hireassistantnearme-review-access-before-changing-trial-plan.png', alt: 'hireassistantnearme review access before changing trial plan illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-run-a-weekly-review-for-role-scorecard': { src: '/images/oct25/hireassistantnearme-run-a-weekly-review-for-role-scorecard.png', alt: 'hireassistantnearme run a weekly review for role scorecard illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-run-an-exception-queue-for-interview-panel': { src: '/images/oct25/hireassistantnearme-run-an-exception-queue-for-interview-panel.png', alt: 'hireassistantnearme run an exception queue for interview panel illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-sample-quality-for-offer-packet-without-guessing': { src: '/images/oct25/hireassistantnearme-sample-quality-for-offer-packet-without-guessing.png', alt: 'hireassistantnearme sample quality for offer packet without guessing illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-set-approval-boundaries-around-reference-check': { src: '/images/oct25/hireassistantnearme-set-approval-boundaries-around-reference-check.png', alt: 'hireassistantnearme set approval boundaries around reference check illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-standardize-30-day-review-updates-across-the-team': { src: '/images/oct25/hireassistantnearme-standardize-30-day-review-updates-across-the-team.png', alt: 'hireassistantnearme standardize 30 day review updates across the team illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-write-a-handoff-protocol-for-work-sample': { src: '/images/oct25/hireassistantnearme-write-a-handoff-protocol-for-work-sample.png', alt: 'hireassistantnearme write a handoff protocol for work sample illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-write-an-sop-for-work-sample-that-people-use': { src: '/images/oct25/hireassistantnearme-write-an-sop-for-work-sample-that-people-use.png', alt: 'hireassistantnearme write an sop for work sample that people use illustrated workflow', width: 1200, height: 630 },
  'hireassistantnearme-build-a-first-week-shadow-plan-for-role-scorecard': { src: '/images/oct26/hireassistantnearme-build-a-first-week-shadow-plan-for-role-scorecard.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-build-a-two-person-verification-step-for-work-sample': { src: '/images/oct26/hireassistantnearme-build-a-two-person-verification-step-for-work-sample.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-create-a-recovery-checklist-for-interview-panel': { src: '/images/oct26/hireassistantnearme-create-a-recovery-checklist-for-interview-panel.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-define-a-stop-work-trigger-for-30-day-review': { src: '/images/oct26/hireassistantnearme-define-a-stop-work-trigger-for-30-day-review.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-define-the-minimum-evidence-for-work-sample': { src: '/images/oct26/hireassistantnearme-define-the-minimum-evidence-for-work-sample.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-design-a-daily-control-board-for-role-scorecard': { src: '/images/oct26/hireassistantnearme-design-a-daily-control-board-for-role-scorecard.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-keep-a-correction-log-for-candidate-intake': { src: '/images/oct26/hireassistantnearme-keep-a-correction-log-for-candidate-intake.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-run-a-monthly-control-review-for-interview-panel': { src: '/images/oct26/hireassistantnearme-run-a-monthly-control-review-for-interview-panel.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-run-a-surprise-sample-of-offer-packet': { src: '/images/oct26/hireassistantnearme-run-a-surprise-sample-of-offer-packet.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-set-a-stale-record-rule-for-reference-check': { src: '/images/oct26/hireassistantnearme-set-a-stale-record-rule-for-reference-check.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-write-a-customer-safe-status-note-for-trial-plan': { src: '/images/oct26/hireassistantnearme-write-a-customer-safe-status-note-for-trial-plan.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-write-a-decision-rights-note-for-candidate-intake': { src: '/images/oct26/hireassistantnearme-write-a-decision-rights-note-for-candidate-intake.png', alt: '2026-10-26 article thumbnail', width: 1200, height: 630 },
  'hireassistantnearme-build-a-daily-queue-review-for-interview-panel': { src: '/images/oct27/hireassistantnearme-build-a-daily-queue-review-for-interview-panel.png', alt: 'hireassistantnearme-build-a-daily-queue-review-for-interview-panel editorial card', width: 1200, height: 630 },
  'hireassistantnearme-close-work-sample-only-when-the-destination-record-changes': { src: '/images/oct27/hireassistantnearme-close-work-sample-only-when-the-destination-record-changes.png', alt: 'hireassistantnearme-close-work-sample-only-when-the-destination-record-changes editorial card', width: 1200, height: 630 },
  'hireassistantnearme-create-a-source-preserving-entry-check-for-role-scorecard': { src: '/images/oct27/hireassistantnearme-create-a-source-preserving-entry-check-for-role-scorecard.png', alt: 'hireassistantnearme-create-a-source-preserving-entry-check-for-role-scorecard editorial card', width: 1200, height: 630 },
  'hireassistantnearme-design-a-first-week-shadow-plan-for-30-day-review': { src: '/images/oct27/hireassistantnearme-design-a-first-week-shadow-plan-for-30-day-review.png', alt: 'hireassistantnearme-design-a-first-week-shadow-plan-for-30-day-review editorial card', width: 1200, height: 630 },
  'hireassistantnearme-handle-missing-evidence-in-reference-check-without-guessing': { src: '/images/oct27/hireassistantnearme-handle-missing-evidence-in-reference-check-without-guessing.png', alt: 'hireassistantnearme-handle-missing-evidence-in-reference-check-without-guessing editorial card', width: 1200, height: 630 },
  'hireassistantnearme-keep-role-scorecard-moving-through-leave-and-time-zone-gaps': { src: '/images/oct27/hireassistantnearme-keep-role-scorecard-moving-through-leave-and-time-zone-gaps.png', alt: 'hireassistantnearme-keep-role-scorecard-moving-through-leave-and-time-zone-gaps editorial card', width: 1200, height: 630 },
  'hireassistantnearme-review-access-and-permissions-around-interview-panel-every-month': { src: '/images/oct27/hireassistantnearme-review-access-and-permissions-around-interview-panel-every-month.png', alt: 'hireassistantnearme-review-access-and-permissions-around-interview-panel-every-month editorial card', width: 1200, height: 630 },
  'hireassistantnearme-run-a-weekly-quality-sample-on-candidate-intake': { src: '/images/oct27/hireassistantnearme-run-a-weekly-quality-sample-on-candidate-intake.png', alt: 'hireassistantnearme-run-a-weekly-quality-sample-on-candidate-intake editorial card', width: 1200, height: 630 },
  'hireassistantnearme-separate-preparation-from-approval-in-work-sample': { src: '/images/oct27/hireassistantnearme-separate-preparation-from-approval-in-work-sample.png', alt: 'hireassistantnearme-separate-preparation-from-approval-in-work-sample editorial card', width: 1200, height: 630 },
  'hireassistantnearme-set-a-safe-stop-rule-for-offer-packet': { src: '/images/oct27/hireassistantnearme-set-a-safe-stop-rule-for-offer-packet.png', alt: 'hireassistantnearme-set-a-safe-stop-rule-for-offer-packet editorial card', width: 1200, height: 630 },
  'hireassistantnearme-trace-every-candidate-intake-change-to-a-named-owner': { src: '/images/oct27/hireassistantnearme-trace-every-candidate-intake-change-to-a-named-owner.png', alt: 'hireassistantnearme-trace-every-candidate-intake-change-to-a-named-owner editorial card', width: 1200, height: 630 },
  'hireassistantnearme-write-a-correction-record-for-trial-plan-that-survives-review': { src: '/images/oct27/hireassistantnearme-write-a-correction-record-for-trial-plan-that-survives-review.png', alt: 'hireassistantnearme-write-a-correction-record-for-trial-plan-that-survives-review editorial card', width: 1200, height: 630 },
  'hireassistantnearme-audit-a-role-scorecard-handoff-for-hidden-assumptions': { src: '/images/oct28/hireassistantnearme-audit-a-role-scorecard-handoff-for-hidden-assumptions.png', alt: 'Audit a role scorecard handoff for hidden assumptions - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-design-an-exception-lane-for-candidate-intake-that-stops-safely': { src: '/images/oct28/hireassistantnearme-design-an-exception-lane-for-candidate-intake-that-stops-safely.png', alt: 'Design an exception lane for candidate intake that stops safely - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-rebuild-trust-in-work-sample-after-a-wrong-update': { src: '/images/oct28/hireassistantnearme-rebuild-trust-in-work-sample-after-a-wrong-update.png', alt: 'Rebuild trust in work sample after a wrong update - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-keep-interview-panel-evidence-usable-across-a-system-migration': { src: '/images/oct28/hireassistantnearme-keep-interview-panel-evidence-usable-across-a-system-migration.png', alt: 'Keep interview panel evidence usable across a system migration - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-write-a-backup-owner-plan-for-reference-check': { src: '/images/oct28/hireassistantnearme-write-a-backup-owner-plan-for-reference-check.png', alt: 'Write a backup-owner plan for reference check - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-set-a-same-day-close-rule-for-offer-packet': { src: '/images/oct28/hireassistantnearme-set-a-same-day-close-rule-for-offer-packet.png', alt: 'Set a same-day close rule for offer packet - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-review-trial-plan-permissions-after-a-role-change': { src: '/images/oct28/hireassistantnearme-review-trial-plan-permissions-after-a-role-change.png', alt: 'Review trial plan permissions after a role change - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-create-a-weekly-30-day-review-evidence-sample': { src: '/images/oct28/hireassistantnearme-create-a-weekly-30-day-review-evidence-sample.png', alt: 'Create a weekly 30-day review evidence sample - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-document-a-role-scorecard-decision-without-overstepping': { src: '/images/oct28/hireassistantnearme-document-a-role-scorecard-decision-without-overstepping.png', alt: 'Document a role scorecard decision without overstepping - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-handle-a-disputed-candidate-intake-record-without-rewriting-history': { src: '/images/oct28/hireassistantnearme-handle-a-disputed-candidate-intake-record-without-rewriting-history.png', alt: 'Handle a disputed candidate intake record without rewriting history - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-prepare-work-sample-for-an-audit-walkthrough': { src: '/images/oct28/hireassistantnearme-prepare-work-sample-for-an-audit-walkthrough.png', alt: 'Prepare work sample for an audit walkthrough - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
  'hireassistantnearme-run-a-monthly-interview-panel-recovery-drill': { src: '/images/oct28/hireassistantnearme-run-a-monthly-interview-panel-recovery-drill.png', alt: 'Run a monthly interview panel recovery drill - Hire Assistant Near Me, published October 28, 2026', width: 1200, height: 630 },
};

for (const post of blogPosts) if (['2026-11-22','2026-11-23','2026-11-24'].includes(post.published) && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-21' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-20' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-19' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-18' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-17' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-16' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-02' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-06' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-07' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-08' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-09' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-11' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };
for (const post of blogPosts) if (post.published === '2026-11-10' && !editorialCards[post.slug]) editorialCards[post.slug] = { src: post.image, alt: post.imageAlt, width: 1200, height: 630 };

export function editorialCard(slug: string) {
  const card = editorialCards[slug];
  if (!card) throw new Error(`Missing approved editorial card for ${slug}`);
  return card;
}

export const retiredBlogSlugs = new Set(blogPosts.filter((post) => !approvedBlogSlugs.has(post.slug) && !publishedBatchBlogSlugs.has(post.slug)).map((post) => post.slug));

// The former research collection consisted of repeated date-batch templates.
// Preserve its URLs through redirects, but do not advertise those pages as research.
const oct22ResearchSlugs = new Set(['hireassistantnearme-auditing-access-changes-around-interview-panel','hireassistantnearme-estimating-rework-in-work-sample-from-correction-and-reopen-records','hireassistantnearme-measuring-cycle-time-for-role-scorecard-from-request-to-verified-close','hireassistantnearme-testing-evidence-completeness-in-candidate-intake-without-a-convenience-sample','hireassistantnearme-testing-whether-reference-check-monitoring-catches-silent-failures','hireassistantnearme-auditing-access-changes-around-offer-packet','hireassistantnearme-estimating-rework-cost-in-reference-check','hireassistantnearme-measuring-backlog-age-in-work-sample','hireassistantnearme-testing-handoff-completeness-in-interview-panel','hireassistantnearme-testing-monitoring-coverage-for-trial-plan','trial-task-evidence-completeness-study','reference-check-latency-study','interview-reschedule-impact-study','equipment-readiness-failure-study','replacement-continuity-evidence-study','hireassistantnearme-attributing-rework-in-reference-check','hireassistantnearme-capacity-planning-for-offer-packet','hireassistantnearme-early-warning-signals-in-trial-plan','hireassistantnearme-measuring-response-time-for-work-sample','hireassistantnearme-testing-completeness-in-interview-panel']);
// 2026-10-28 research batch. Added as a separate manifest so the earlier
// published research set and its redirect decisions stay unchanged.
const oct28ResearchSlugs = new Set(['hireassistantnearme-measuring-decision-latency-in-role-scorecard','hireassistantnearme-testing-evidence-retention-across-candidate-intake-corrections','hireassistantnearme-estimating-exception-spillover-in-work-sample','hireassistantnearme-auditing-backup-owner-coverage-for-interview-panel','hireassistantnearme-testing-whether-reference-check-audit-samples-detect-silent-gaps']);
for (const post of researchPosts) if (['2026-11-22','2026-11-23','2026-11-24'].includes(post.published)) oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-21') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-20') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-19') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-18') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-17') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-16') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-02') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-05') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-06') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-07') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-08') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-09') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-11') oct28ResearchSlugs.add(post.slug);
for (const post of researchPosts) if (post.published === '2026-11-10') oct28ResearchSlugs.add(post.slug);
export const publishedResearchPosts = researchPosts.filter((post) => oct22ResearchSlugs.has(post.slug) || oct28ResearchSlugs.has(post.slug)).filter(item => !retiredArticles.has("/research/"+item.slug));
export const retiredResearchSlugs = new Set(researchPosts.filter((post) => !oct22ResearchSlugs.has(post.slug) && !oct28ResearchSlugs.has(post.slug)).map((post) => post.slug));

function topicTarget(slug: string) {
  if (/(security|access|permission|privacy|mfa|phishing|credential|incident|offboard|retention)/.test(slug)) return '/blog/virtual-assistant-security-checklist';
  if (/(bookkeep|accounting|invoice|payment|financial|month-end)/.test(slug)) return '/services/bookkeeping-administration';
  if (/(calendar|appointment|schedule|inbox|email)/.test(slug)) return '/services/calendar-and-inbox-support';
  if (/(customer|support|ticket|escalation|feedback)/.test(slug)) return '/services/customer-service-assistance';
  if (/(sales|crm|lead|follow-up|renewal)/.test(slug)) return '/services/sales-administrative-support';
  if (/(ecommerce|order|product|inventory|return|refund)/.test(slug)) return '/services/ecommerce-assistance';
  if (/(real-estate|property|listing|transaction)/.test(slug)) return '/services/real-estate-assistance';
  if (/(content|marketing|newsletter|podcast|social|research|source|claim|publish)/.test(slug)) return '/services/marketing-coordination';
  if (/(recruit|candidate|hiring|interview|applicant)/.test(slug)) return '/services/recruitment-assistance';
  if (/(executive|meeting|project|operations|workflow|handoff|task|document|dashboard)/.test(slug)) return '/services/project-coordination';
  return '/services';
}

export function consolidationTarget(slug: string, family: 'blog' | 'research') {
  const target = topicTarget(slug);
  return target === '/services' && family === 'research' ? '/blog' : target;
}

export function canonicalContentHref(href: string) {
  if (href === '/research' || href.startsWith('/research?') || href.startsWith('/research#')) return '/blog';
  const blog = href.match(/^\/blog\/([^/?#]+)/);
  if (blog && retiredBlogSlugs.has(blog[1])) return consolidationTarget(blog[1], 'blog');
  const research = href.match(/^\/research\/([^/?#]+)/);
  if (research && retiredResearchSlugs.has(research[1])) return consolidationTarget(research[1], 'research');
  return href;
}
