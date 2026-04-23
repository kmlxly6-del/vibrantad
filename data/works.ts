export type WorkCategory = 'Social' | 'Web' | 'Video'

export type WorkMetric = {
  label: string
  value: string
}

export type WorkItem = {
  slug: string
  title: string
  category: WorkCategory
  industry: string
  year: string
  location: string
  image: string
  accent: string
  summary: string
  seoTitle: string
  seoDescription: string
  client: string
  challenge: string
  solution: string
  results: string[]
  metrics: WorkMetric[]
  deliverables: string[]
  timeline: string[]
  gallery: {
    title: string
    type: string
    description: string
  }[]
}

export const workCategories: WorkCategory[] = ['Social', 'Web', 'Video']

export const works: WorkItem[] = [
  {
    slug: 'kl-wellness-social-growth',
    title: 'KL Wellness Social Growth Sprint',
    category: 'Social',
    industry: 'Healthcare & Wellness',
    year: '2025',
    location: 'Petaling Jaya',
    image: '/work-marketing.png',
    accent: '#8b5cf6',
    summary:
      'A social-first campaign system that helped a wellness brand sharpen its content identity, accelerate engagement, and turn more social traffic into consultations.',
    seoTitle: 'KL Wellness Social Media Case Study | VibrantAd',
    seoDescription:
      'See how VibrantAd improved social engagement, content consistency, and consultation enquiries for a wellness brand in Malaysia.',
    client: 'KL Wellness Hub',
    challenge:
      'The brand had strong offline credibility but inconsistent posting, weak social hooks, and no clear content system to support recurring campaigns.',
    solution:
      'We rebuilt the content rhythm around audience pain points, introduced repeatable short-form formats, and aligned social CTAs with booking intent.',
    results: ['Higher engagement quality from educational content', 'More consistent inbound interest from Instagram and TikTok', 'A reusable monthly system that internal staff could maintain with us'],
    metrics: [
      { label: 'Engagement Rate', value: '+218%' },
      { label: 'Qualified Enquiries', value: '+64%' },
      { label: 'Content Turnaround', value: '2x faster' },
    ],
    deliverables: ['Content strategy and monthly planning', 'Short-form creative direction', 'Community management support', 'Campaign reporting dashboard'],
    timeline: ['Discovery workshop and brand audit', 'Content pillars and scripting system', 'Weekly publishing and optimization', 'Monthly review and next-wave planning'],
    gallery: [
      { title: 'Campaign Content Grid', type: 'Social deck', description: 'Preview of the refreshed educational and promotional content mix.' },
      { title: 'Reels Performance Snapshot', type: 'PDF report', description: 'Top-performing hooks, watch-time patterns, and CTA insights.' },
      { title: 'Audience Comment Themes', type: 'Insight board', description: 'Recurring objections and questions used to guide future creative.' },
    ],
  },
  {
    slug: 'prime-retail-ecommerce-launch',
    title: 'PrimeRetail E-Commerce Launch Site',
    category: 'Web',
    industry: 'Retail',
    year: '2025',
    location: 'Klang Valley',
    image: '/work-web.png',
    accent: '#10b981',
    summary:
      'A conversion-focused website redesign built to make a growing retail brand feel more premium, easier to browse, and more launch-ready.',
    seoTitle: 'PrimeRetail Website Redesign Case Study | VibrantAd',
    seoDescription:
      'Explore how VibrantAd redesigned a retail website for stronger conversion flow, cleaner messaging, and higher launch confidence.',
    client: 'PrimeRetail',
    challenge:
      'The existing site looked dated, mobile discovery was weak, and paid campaign traffic was landing on pages that lacked clear buying momentum.',
    solution:
      'We restructured the page hierarchy, simplified product discovery, improved visual hierarchy, and created clearer conversion moments across the journey.',
    results: ['Stronger mobile usability and clearer navigation', 'Better landing-page fit for paid campaign traffic', 'A cleaner foundation for future SEO and product content'],
    metrics: [
      { label: 'Conversion Lift', value: '+47%' },
      { label: 'Bounce Rate', value: '-29%' },
      { label: 'Mobile Time on Site', value: '+38%' },
    ],
    deliverables: ['UX sitemap and page planning', 'Responsive UI implementation', 'Landing page messaging refresh', 'Launch QA and optimization checklist'],
    timeline: ['Audit and user-flow review', 'Wireframes and interface direction', 'Next.js build and performance QA', 'Launch support with analytics review'],
    gallery: [
      { title: 'Homepage Design Preview', type: 'Web layout', description: 'Hero, category entry points, and offer framing for launch traffic.' },
      { title: 'Mobile Shopping Flow', type: 'Prototype deck', description: 'Key screens showing browse, product, and checkout intent support.' },
      { title: 'Launch QA Summary', type: 'PDF checklist', description: 'Pre-launch validation for speed, responsiveness, and metadata setup.' },
    ],
  },
  {
    slug: 'aura-beauty-video-campaign',
    title: 'Aura Beauty Product Video Campaign',
    category: 'Video',
    industry: 'Beauty',
    year: '2024',
    location: 'Kuala Lumpur',
    image: '/work-branding.png',
    accent: '#f97316',
    summary:
      'A short-form video campaign designed to make a beauty launch feel more premium, more platform-native, and easier to scale across ads and organic channels.',
    seoTitle: 'Aura Beauty Video Campaign Case Study | VibrantAd',
    seoDescription:
      'See how VibrantAd created launch-ready product videos and creative assets for a beauty campaign in Malaysia.',
    client: 'Aura Beauty',
    challenge:
      'The brand needed launch creative that felt polished enough for ads while still native enough to perform on short-form platforms.',
    solution:
      'We planned a modular shoot, developed strong opening hooks, and created multiple cutdowns so the same production day could support several placements.',
    results: ['A more cohesive launch identity across channels', 'Better ad creative variety without extra shoot days', 'Assets that remained useful after the main campaign push'],
    metrics: [
      { label: 'View-Through Rate', value: '+41%' },
      { label: 'Creative Variants', value: '12 assets' },
      { label: 'Launch Window', value: '7 days' },
    ],
    deliverables: ['Creative concept and storyboard', 'Short-form edits and cutdowns', 'Motion graphics packaging', 'Paid and organic usage versions'],
    timeline: ['Concept workshop and references', 'Shoot planning and production', 'Edit rounds and motion packaging', 'Format adaptations for media rollout'],
    gallery: [
      { title: 'Master Launch Reel', type: 'Video asset', description: 'Primary product story cut used for hero placements.' },
      { title: 'UGC-Style Cutdowns', type: 'Short-form set', description: 'Platform-native edits tailored for social and paid placements.' },
      { title: 'Creative Rollout Deck', type: 'PDF storyboard', description: 'Shot list, hook strategy, and post-launch adaptation plan.' },
    ],
  },
  {
    slug: 'nexgen-labs-thought-leadership',
    title: 'Nexgen Labs Thought Leadership Series',
    category: 'Social',
    industry: 'Technology',
    year: '2024',
    location: 'Cyberjaya',
    image: '/work-ai.png',
    accent: '#06b6d4',
    summary:
      'A B2B social content system built to make technical expertise easier to publish, understand, and trust.',
    seoTitle: 'Nexgen Labs Social Content Case Study | VibrantAd',
    seoDescription:
      'Learn how VibrantAd turned technical expertise into a structured thought leadership content system for a Malaysia tech brand.',
    client: 'Nexgen Labs',
    challenge:
      'The internal team had valuable expertise but struggled to turn it into consistent, audience-friendly content without slowing down operations.',
    solution:
      'We created repeatable interview-driven content workflows, simplified technical framing, and built a library of reusable post formats.',
    results: ['More confidence in executive content publishing', 'Better consistency without overloading internal specialists', 'Content themes that supported both brand and recruitment goals'],
    metrics: [
      { label: 'Publishing Consistency', value: '4x' },
      { label: 'Follower Growth', value: '+72%' },
      { label: 'Inbound Partnership Leads', value: '+23%' },
    ],
    deliverables: ['Executive content framework', 'LinkedIn post series and visual support', 'Interview extraction workflow', 'Monthly insights and angle recommendations'],
    timeline: ['Stakeholder interviews', 'Narrative and topic clustering', 'Weekly publishing workflow', 'Performance review and angle refinement'],
    gallery: [
      { title: 'LinkedIn Content Series', type: 'Social preview', description: 'Thought leadership posts translated from founder interviews.' },
      { title: 'Topic Matrix', type: 'Planning deck', description: 'Content themes mapped to audience stages and business goals.' },
      { title: 'Monthly Insight Review', type: 'PDF report', description: 'Performance and response themes guiding the next month of publishing.' },
    ],
  },
  {
    slug: 'astra-taipan-landing-experience',
    title: 'Astra Taipan Campaign Landing Experience',
    category: 'Web',
    industry: 'Corporate Services',
    year: '2024',
    location: 'Shah Alam',
    image: '/work-web.png',
    accent: '#14b8a6',
    summary:
      'A campaign landing page system built to support paid traffic with clearer messaging, stronger trust signals, and faster page comprehension.',
    seoTitle: 'Astra Taipan Landing Page Case Study | VibrantAd',
    seoDescription:
      'Discover how VibrantAd improved campaign landing performance through messaging, structure, and visual trust-building.',
    client: 'Astra Taipan',
    challenge:
      'Paid traffic was reaching dense pages with too much information and not enough hierarchy, making lead conversion harder than it should be.',
    solution:
      'We rebuilt the page around a tighter headline structure, stronger proof sections, and cleaner conversion checkpoints for mobile visitors.',
    results: ['Clearer campaign alignment between ads and destination page', 'Improved trust-building through testimonials and proof', 'A reusable landing framework for new offers'],
    metrics: [
      { label: 'Lead Form Completion', value: '+33%' },
      { label: 'Scroll Depth', value: '+52%' },
      { label: 'Page Speed Score', value: '92/100' },
    ],
    deliverables: ['Campaign landing page design', 'Messaging hierarchy workshop', 'Conversion section rebuild', 'Responsive QA and analytics setup'],
    timeline: ['Offer positioning audit', 'Wireframe and content hierarchy', 'UI build and testing', 'Launch and paid traffic review'],
    gallery: [
      { title: 'Landing Hero Variants', type: 'UI concept', description: 'Headline and CTA options tested for campaign fit.' },
      { title: 'Trust Section Module', type: 'Design system block', description: 'Reusable proof components for future landing pages.' },
      { title: 'Campaign Review Deck', type: 'PDF summary', description: 'What changed, why it mattered, and next-page recommendations.' },
    ],
  },
  {
    slug: 'greenearth-brand-launch-video',
    title: 'GreenEarth Brand Launch Media Kit',
    category: 'Video',
    industry: 'Sustainability',
    year: '2023',
    location: 'Selangor',
    image: '/work-marketing.png',
    accent: '#84cc16',
    summary:
      'A launch-ready media kit combining campaign video, supporting visuals, and presentation assets for a sustainability-focused brand rollout.',
    seoTitle: 'GreenEarth Media Kit Case Study | VibrantAd',
    seoDescription:
      'Explore VibrantAd’s media kit and launch creative work for a sustainability brand in Malaysia.',
    client: 'GreenEarth',
    challenge:
      'The brand needed a cohesive launch package that could work for investor decks, social teasers, and event presentations without feeling fragmented.',
    solution:
      'We treated the rollout as one story system, creating a central visual narrative and adapting it into multiple media formats for different moments.',
    results: ['A cleaner launch story across live and digital touchpoints', 'Better consistency between presentation and campaign materials', 'Reusable assets for future partnerships and announcements'],
    metrics: [
      { label: 'Deck Completion Time', value: '-50%' },
      { label: 'Launch Assets Delivered', value: '18 pieces' },
      { label: 'Event Turnaround', value: '5 days' },
    ],
    deliverables: ['Brand launch video', 'Presentation deck visuals', 'Event screen graphics', 'Social teaser cutdowns'],
    timeline: ['Narrative framing', 'Visual concept development', 'Video and deck production', 'Final adaptation for launch events'],
    gallery: [
      { title: 'Launch Deck Preview', type: 'PDF deck', description: 'Presentation slides used for partner and stakeholder introductions.' },
      { title: 'Event Motion Screens', type: 'Motion package', description: 'Looping visuals and transitions for launch-day displays.' },
      { title: 'Teaser Video Set', type: 'Media export', description: 'Short versions cut for social announcements and campaign ads.' },
    ],
  },
]

export const workSlugs = works.map((item) => item.slug)

export function getWorkBySlug(slug: string) {
  return works.find((item) => item.slug === slug)
}
