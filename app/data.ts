import { getContent } from '../lib/content';

export const site = {
  "domain": "OffshoreBookkeepers.com",
  "slug": "offshorebookkeepers",
  "brand": "Offshore Bookkeepers",
  "primary": "offshore bookkeepers",
  "audience": "owners and finance managers moving bookkeeping work offshore",
  "angle": "monthly close, AP, AR, reconciliations, reports, and controller handoff",
  "style": "Ledger fintech",
  "dark": "#102018",
  "color": "#16a34a",
  "accent": "#0ea5e9",
  "heroImage": "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  "serviceImage": "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
  "alt": "bookkeeper reviewing accounting reports on computer",
  "badge": "Clean books"
} as const;
export const services = [
  {
    "slug": "operations-support",
    "title": "Monthly Close Support",
    "desc": "Offshore help with reconciliations, close checklists, variance notes, and the evidence your controller needs for review."
  },
  {
    "slug": "customer-support",
    "title": "Accounts Receivable Support",
    "desc": "Keep invoice checks, aging notes, customer account records, and collection follow-up organized for your finance lead."
  },
  {
    "slug": "admin-support",
    "title": "Accounts Payable Support",
    "desc": "Prepare vendor bills, match receipts, maintain approval records, and flag payment questions without giving up payment control."
  },
  {
    "slug": "reporting-and-qa",
    "title": "Reporting and Review",
    "desc": "Prepare draft reports, account notes, exception lists, and review packets before the owner, controller, or CPA signs off."
  }
] as const;
const generatedBlogPosts = getContent('blog').map((post) => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.description,
  minutes: 8,
  published: post.published,
  updated: post.updated,
  takeaways: post.takeaways,
  sections: post.sections.map((section) => ({ heading: section.heading, paragraphs: [section.body] })),
  faqs: post.faqs.map((faq) => [faq.question, faq.answer]),
  relatedLinks: post.relatedLinks || [],
  sources: post.sources,
  featuredImage: post.featuredImage,
}));

const allBlogPosts = [...generatedBlogPosts];
for (const post of allBlogPosts as any[]) {
  if (post.quote && !post.sources?.some((source: any) => source.url === post.quote.sourceUrl)) {
    throw new Error(`${post.slug}: quote source must be listed in article sources`);
  }
}
export const blogPosts = allBlogPosts.sort((a, b) => b.published.localeCompare(a.published));
export const stats = [{label:'Typical savings target',value:'30-60%',note:'depends on role, management, and local hiring plan'},{label:'Best pilot length',value:'14 days',note:'enough time to test quality before scaling'},{label:'Start with',value:'5-10 tasks',note:'clear recurring tasks beat vague job descriptions'}] as const;

export const staffingOffer = {
  partner: 'our staffing team',
  promise: 'Get a bookkeeping staffing plan based on your close schedule, accounting tools, approval rules, and review needs.',
  fit: [
    'owners who need bookkeeping help but want to keep control of payments and final review',
    'finance teams that need steady support for close, AP, AR, reconciliations, or reporting',
    'companies with documented accounting rules, sample work, and a named reviewer',
  ],
  included: [
    'a role planning call to sort daily work, close work, and owner-only decisions',
    'candidate matching based on accounting skills, schedule, software, and communication needs',
    'onboarding guidance for close checklists, review notes, and limited tool access',
    'a clear contact for quality, attendance, and replacement questions',
  ],
  proof: [
    'clear task scope before hiring',
    'weekly reporting rhythm',
    'named accountability and escalation path',
    'simple handoff plan for tools, SOPs, and quality checks',
  ],
} as const;

export const leadQuestions = [
  'What work do you want off your plate first?',
  'Which tools, inboxes, phones, CRMs, or systems will the staff member use?',
  'What hours, time zone, and response time do you need?',
  'Who checks quality during the first two weeks?',
  'What should the staff member never decide without approval?',
] as const;

export const staffingProcess = [
  { step: '1', title: 'Map the role', body: 'Sort the task list into daily work, month-end work, and decisions that stay with the owner or controller.' },
  { step: '2', title: 'Match the bookkeeper', body: 'Match accounting skills, software experience, work hours, and communication needs to the role.' },
  { step: '3', title: 'Set up the handoff', body: 'Start with sample work, limited access, a close checklist, and a named reviewer.' },
  { step: '4', title: 'Add work carefully', body: 'Move more tasks only after the first reconciliations and close checks are accurate and on time.' },
] as const;

export const staffingFitNote = 'The right setup depends on your task list, close schedule, accounting software, access limits, and reviewer. Send those details so the team can map the role.';
