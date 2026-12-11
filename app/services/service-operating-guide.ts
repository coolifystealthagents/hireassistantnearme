type ServiceOperatingGuide = {
  title: string;
  start: string;
  example: string;
  handoff: string;
  question: string;
  answer: string;
};

export const serviceOperatingGuide: Record<string, ServiceOperatingGuide | undefined> = {
  "bookkeeping-administration": {
    "title": "Prepare records someone else can reconcile",
    "start": "Use the ledger cutoff, source exports and agreed vendor naming rules. Set up a worklist for receipts, duplicate candidates and missing coding so the bookkeeper can see which items are ready and which need follow-up.",
    "example": "A card purchase is logged in two different months by two people. Attach both entries, record the statement posting date and route the period decision to the bookkeeper instead of moving either entry yourself.",
    "handoff": "Deliver a reconciliation-ready worksheet with receipts, dated source references and an open-item list. Keep decisions about coding, reconciliations and payments with the designated finance owner.",
    "question": "How should we handle out-of-period receipts?",
    "answer": "Record the actual transaction and receipt dates and give the reviewer both references. The bookkeeper determines whether any adjustment is needed."
  },
  "calendar-and-inbox-support": {
    "title": "Agree how inbox requests change the calendar",
    "start": "Define which email requests become calendar holds, what details are needed before invitations go out, and where sensitive messages should be routed. Decide how to prioritize an urgent message against a protected appointment.",
    "example": "A returning customer asks for a new time in an email thread that includes several old calendar links. Verify the current reservation and hold alternatives without cancelling the accepted time until the customer confirms.",
    "handoff": "Return a current calendar and follow-up digest showing new blocks, pending decisions and source threads. Mark commitments the owner cannot delegate, like attendance requiring a personal decision.",
    "question": "When should an urgent request interrupt a private appointment?",
    "answer": "Use the agreed urgency rule and direct contact method. Share availability with others and keep the reason for the protected appointment private."
  },
  "customer-service-assistance": {
    "title": "Build a response queue around the approved policy",
    "start": "Use customer identity rules, product and order references, approved replies and escalation thresholds to define what a support assistant can handle. Review a sample interaction in each supported channel.",
    "example": "A buyer sees two conflicting shipment alerts. Check the tracking sources, keep both messages linked to the case and route the unresolved carrier discrepancy under the merchant’s instructions.",
    "handoff": "Provide an updated case log, drafted replies, outstanding decisions and a short list of recurring issues. The customer service owner signs off policy exceptions and any promise that goes beyond the approved script.",
    "question": "Can the assistant answer complaints from social media?",
    "answer": "Use the approved public acknowledgment and move account details to a permitted private channel before handling the case."
  },
  "ecommerce-assistance": {
    "title": "Make the storefront and fulfillment queue agree",
    "start": "Set rules for publishing product changes, checking SKU variants, recording stock warnings and following orders through delivery. Establish which system wins when two sources disagree and whose approval releases a correction.",
    "example": "A supplier changes the dimensions of one SKU after the listing is published. Compare the approved product sheet, check which orders are affected and send the proposed update to the merchant before changing the public page.",
    "handoff": "Return an order and listing change log with approved copies, held items, and review status. The merchant chooses price, terms, refund decisions and changes that affect buyers already in the queue.",
    "question": "What do you need from a seller with several marketplaces?",
    "answer": "Provide the channel rules, product catalog and the system that owns stock and order data. Each marketplace’s exceptions get a clearly named reviewer."
  },
  "executive-assistance": {
    "title": "Start with the executive’s real week",
    "start": "Collect priorities, recurring meetings, active commitments and the direct escalation channel. Agree which tasks can be completed within a delegated brief and how the assistant will prepare decisions that require executive judgment.",
    "example": "A confidential draft and an urgent meeting request arrive together. Route the draft through the restricted review channel and check the meeting’s deadline without exposing the confidential work.",
    "handoff": "Return an executive digest with decisions, deadlines, and current follow-up responsibilities. The principal can inspect the dated source and next action without reconstructing a conversation from scratch.",
    "question": "Will the assistant set priorities for the executive?",
    "answer": "The assistant can surface conflicts and make options easy to compare. The principal or named delegate confirms trade-offs and exceptions."
  },
  "marketing-coordination": {
    "title": "Trace each update to an approved campaign brief",
    "start": "Link tasks to the goal, deadline, asset owner and stage of approval. Confirm which brand claims and examples may be used before building a draft or scheduling a message.",
    "example": "A sponsor updates a logo after the campaign page has been prepared. Identify the pages and media that use the older asset, then send a revision list for approval before publishing.",
    "handoff": "Return a calendar, updated links and a decision list that shows unfinished assets, review ownership and public status. Include a version trail for campaigns whose copy changes after approval.",
    "question": "Can a coordinator sign off on campaign claims?",
    "answer": "Approval comes from the designated marketing or legal owner. The coordinator can verify the presence of the source and prepare the revised asset for review."
  },
  "project-coordination": {
    "title": "Require a finish condition for handoffs",
    "start": "Use a shared record for deadlines, owners, dependent milestones and proof of completion. Agree when an assistant can update status based on evidence and when a sponsor needs to confirm a change.",
    "example": "A task is marked complete but the receiving team says they never got the final file. Reopen the handoff with the source reference and a named recipient, then ask for confirmation before closing it.",
    "handoff": "Return a project summary showing decisions, blockers and dependencies whose dates may affect other work. Keep change history attached so later follow-up starts with the latest approved plan.",
    "question": "How do you handle a status someone disputes?",
    "answer": "Record the conflicting evidence and mark the status for review. The project owner resolves which milestone should be treated as complete."
  },
  "real-estate-assistance": {
    "title": "Tie administrative requests to authorized property records",
    "start": "Use the broker’s CRM, approved listing information and rules for contact and follow-up. Set limits for calendar help, prospect communications and document routing, with negotiation and contract questions kept with the authorized agent.",
    "example": "A prospect asks the assistant to confirm availability and also to agree to a changed lease term. Verify the property and arrange the follow-up, then route the term request to the agent without making a commitment.",
    "handoff": "Return a dated lead and scheduling log, prospect preferences, and a short list of unresolved decisions. Keep current listing references linked so the next reviewer can retrieve the same information.",
    "question": "Can the assistant answer questions about the contract?",
    "answer": "The assistant can route documents and schedule review. Contract language, interpretation and negotiation belong to the authorized agent or qualified adviser."
  },
  "recruitment-assistance": {
    "title": "Keep the approved hiring process easy to follow",
    "start": "Record the requisition, approved candidate communication, stage dates and the hiring owner. Create a restricted tracker that separates scheduling and document status from evaluations and hiring decisions.",
    "example": "A candidate says an interview link is missing. Confirm the meeting in the authorized calendar, send the approved details and document when the invitation was reissued for the recruiter.",
    "handoff": "Return a stage and scheduling report with open feedback, unconfirmed paperwork and upcoming interviews. Keep confidential records in the approved system and give the recruiting owner a clear follow-up list.",
    "question": "Can the assistant choose which applicants move forward?",
    "answer": "The employer owns every selection decision. The assistant can coordinate steps, track completion and route questions or feedback to the approved reviewer."
  },
  "sales-administrative-support": {
    "title": "Define which record carries the opportunity status",
    "start": "Set the CRM fields, stage history and owner rules before organizing lead lists or meeting follow-ups. Record which details can be filled from approved sources and which changes need account-owner confirmation.",
    "example": "A rep asks for a revised stage after a sales call, but the opportunity still has a pending buyer decision. Log the call note and ask the deal owner to confirm the stage before changing forecasts.",
    "handoff": "Return a pipeline maintenance report with stale items, open tasks and sourced updates. Keep contract terms, pricing and independent claims with the account owner.",
    "question": "Can the assistant quote a price to a prospect?",
    "answer": "Use only explicitly approved scripts or rate information. Changes to scope, pricing or terms go to the responsible salesperson or manager."
  }
};
