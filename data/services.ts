export type Service = {
  slug: string
  title: string
  shortTitle: string
  summary: string
  intro: string
  seoTitle: string
  seoDescription: string
  accent: string
  heroMetric: string
  heroMetricLabel: string
  idealFor: string[]
  deliverables: string[]
  outcomes: string[]
  process: {
    title: string
    description: string
  }[]
}

export const services: Service[] = [
  {
    slug: 'social-media',
    title: 'Social Media Solutions',
    shortTitle: 'Social Media',
    summary:
      'Content strategy, platform-native creatives, community management, and growth campaigns for brands that want consistency and momentum.',
    intro:
      'We build social systems that do more than fill a content calendar. VibrantAd helps brands plan narratives, produce creative assets, manage communities, and turn attention into measurable business movement.',
    seoTitle: 'Social Media Management Agency Malaysia | VibrantAd',
    seoDescription:
      'Strategic social media management in Malaysia for TikTok, Instagram, Facebook, and LinkedIn. Content, community, campaigns, and reporting by VibrantAd.',
    accent: '#8b5cf6',
    heroMetric: '3.4x',
    heroMetricLabel: 'average engagement lift after campaign refresh',
    idealFor: ['Brands launching new products', 'SMEs needing a consistent monthly content engine', 'Teams that want a stronger community and faster social response time'],
    deliverables: ['Monthly content pillars and posting calendar', 'Short-form copywriting and creative direction', 'Community management and inbox moderation', 'Campaign optimization with weekly reporting'],
    outcomes: ['Clearer brand voice across platforms', 'Higher engagement and retention', 'Faster campaign iteration based on actual content performance'],
    process: [
      { title: 'Audit', description: 'We review channels, content patterns, audience behavior, and competitor positioning.' },
      { title: 'Plan', description: 'We map pillars, formats, publishing rhythm, and campaign hooks to business goals.' },
      { title: 'Create', description: 'We produce assets, captions, and response flows tailored to each platform.' },
      { title: 'Optimize', description: 'We track wins, test new angles, and refine based on reach, saves, clicks, and leads.' },
    ],
  },
  {
    slug: 'ai-automation',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    summary:
      'AI-assisted workflows, lead routing, content operations, and business automations that remove repetitive work and improve speed.',
    intro:
      'Our automation work focuses on practical ROI. We design systems that reduce manual coordination, shorten response time, and help your team spend more energy on selling, serving, and scaling.',
    seoTitle: 'AI Automation Agency Malaysia | VibrantAd',
    seoDescription:
      'AI workflow automation and business process setup in Malaysia. Streamline leads, content ops, internal workflows, and customer journeys with VibrantAd.',
    accent: '#06b6d4',
    heroMetric: '18 hrs',
    heroMetricLabel: 'average weekly admin time saved for growth teams',
    idealFor: ['Teams buried in repetitive admin', 'Sales and marketing ops that need faster lead handling', 'Businesses exploring AI without wanting risky, overbuilt systems'],
    deliverables: ['Workflow mapping and automation blueprint', 'CRM and form integration setup', 'AI-assisted lead qualification or content support', 'Training documentation for internal teams'],
    outcomes: ['Reduced manual work and bottlenecks', 'Faster lead follow-up', 'Better operational visibility and repeatability'],
    process: [
      { title: 'Discover', description: 'We identify repetitive tasks, data handoffs, and approval bottlenecks.' },
      { title: 'Design', description: 'We propose lightweight automations with clear triggers, safeguards, and ownership.' },
      { title: 'Implement', description: 'We connect forms, spreadsheets, CRMs, and messaging touchpoints into usable workflows.' },
      { title: 'Enable', description: 'We document the setup and coach your team on operating it confidently.' },
    ],
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    shortTitle: 'Web Development',
    summary:
      'High-performance marketing websites and landing pages built to look sharp, rank cleanly, and convert visitors into enquiries.',
    intro:
      'We design and build websites that earn trust quickly. From messaging structure to page speed, every layer is shaped to support discoverability, clarity, and conversion.',
    seoTitle: 'Website Development Agency Malaysia | VibrantAd',
    seoDescription:
      'Next.js website design and development in Malaysia. Fast, SEO-ready marketing sites and landing pages for brands that want stronger digital presence.',
    accent: '#10b981',
    heroMetric: '<2.5s',
    heroMetricLabel: 'targeted first-load experience on core marketing pages',
    idealFor: ['Businesses with outdated corporate sites', 'Brands needing better mobile conversion', 'Teams that want a scalable site structure for SEO and campaigns'],
    deliverables: ['UX-driven sitemap and page planning', 'Responsive UI design and front-end development', 'SEO-friendly page structure and metadata', 'Launch QA and performance review'],
    outcomes: ['Clearer conversion paths', 'Stronger credibility for paid and organic traffic', 'A site foundation that is easier to expand over time'],
    process: [
      { title: 'Structure', description: 'We define page hierarchy, user flows, and conversion priorities.' },
      { title: 'Design', description: 'We craft layouts and components that feel premium without sacrificing clarity.' },
      { title: 'Build', description: 'We implement responsive pages with modern performance and metadata standards.' },
      { title: 'Launch', description: 'We test, polish, and prepare the site for campaigns, SEO, and future content growth.' },
    ],
  },
  {
    slug: 'video-graphics',
    title: 'Video & Graphics',
    shortTitle: 'Video & Graphics',
    summary:
      'Visual storytelling for campaigns, launches, and evergreen brand assets across video, motion, and graphic design.',
    intro:
      'Strong creative shortens the distance between attention and action. We help brands package ideas visually so they feel memorable, polished, and ready to perform across channels.',
    seoTitle: 'Video Production & Graphic Design Malaysia | VibrantAd',
    seoDescription:
      'Creative video production, motion design, and brand graphics in Malaysia for campaigns, social content, and marketing launches.',
    accent: '#f97316',
    heroMetric: '48 hrs',
    heroMetricLabel: 'rapid-turn creative sprint available for priority campaigns',
    idealFor: ['Campaigns that need stronger visual hooks', 'Brands building a sharper creative identity', 'Marketing teams that need dependable asset turnaround'],
    deliverables: ['Creative concepts and storyboard direction', 'Short-form edits for social and ads', 'Motion graphics and branded templates', 'Campaign key visuals and supporting design assets'],
    outcomes: ['Higher visual consistency across touchpoints', 'More compelling ad and social creatives', 'Quicker rollout of campaign-ready content'],
    process: [
      { title: 'Concept', description: 'We shape the idea, tone, visual references, and usage context.' },
      { title: 'Produce', description: 'We create footage, designs, or motion assets based on the approved direction.' },
      { title: 'Adapt', description: 'We version the creative for platform formats, placements, and campaign needs.' },
      { title: 'Refine', description: 'We tighten edits and packaging based on internal review or early performance data.' },
    ],
  },
  {
    slug: 'seo-sem',
    title: 'SEO & SEM',
    shortTitle: 'SEO & SEM',
    summary:
      'Search visibility strategies covering technical SEO, on-page structure, keyword intent, and paid search activation.',
    intro:
      'We approach search as both discoverability and demand capture. Our work helps brands improve organic visibility while building paid search campaigns that focus on qualified traffic, not vanity clicks.',
    seoTitle: 'SEO SEM Agency Malaysia | VibrantAd',
    seoDescription:
      'SEO and SEM services in Malaysia including search strategy, keyword targeting, on-page optimization, landing pages, and campaign management.',
    accent: '#ec4899',
    heroMetric: '62%',
    heroMetricLabel: 'typical uplift in qualified search traffic after optimization cycles',
    idealFor: ['Businesses competing in high-intent search categories', 'Sites with ranking potential but weak on-page structure', 'Marketing teams that need SEO and paid search aligned'],
    deliverables: ['Keyword and search intent mapping', 'On-page recommendations and content briefs', 'Landing page and ad copy refinement', 'Performance dashboards for organic and paid search'],
    outcomes: ['Stronger ranking opportunities on target topics', 'Cleaner search-to-landing-page journey', 'More efficient paid search spend'],
    process: [
      { title: 'Research', description: 'We map keyword intent, SERP gaps, and competitor search behavior.' },
      { title: 'Optimize', description: 'We improve page structure, messaging alignment, and search-focused content signals.' },
      { title: 'Activate', description: 'We launch or refine paid search campaigns around priority terms and conversions.' },
      { title: 'Measure', description: 'We track rankings, cost efficiency, and lead quality to guide the next cycle.' },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    summary:
      'Integrated campaigns across paid media, retention, analytics, and growth planning to help brands move with more confidence.',
    intro:
      'This is where channel execution meets commercial thinking. We help brands connect messaging, media, and measurement so campaigns are easier to scale and easier to explain to the business.',
    seoTitle: 'Digital Marketing Agency Malaysia | VibrantAd',
    seoDescription:
      'Integrated digital marketing services in Malaysia covering paid media, growth planning, retention, analytics, and campaign strategy.',
    accent: '#14b8a6',
    heroMetric: 'Full-funnel',
    heroMetricLabel: 'campaign planning from awareness through conversion',
    idealFor: ['Brands with multiple channels but fragmented execution', 'Teams that need sharper campaign planning and reporting', 'Businesses preparing for sustained lead generation growth'],
    deliverables: ['Channel strategy and campaign calendar', 'Paid media planning and creative coordination', 'Lead funnel tracking and reporting', 'Monthly growth review with action priorities'],
    outcomes: ['Better alignment across campaigns and teams', 'More confident budget decisions', 'A clearer line between marketing activity and business outcomes'],
    process: [
      { title: 'Align', description: 'We clarify goals, funnel stages, audience segments, and channel roles.' },
      { title: 'Launch', description: 'We coordinate messaging, media, and creative execution across campaigns.' },
      { title: 'Track', description: 'We measure what is driving attention, lead quality, and conversion efficiency.' },
      { title: 'Scale', description: 'We double down on what works and remove friction from underperforming areas.' },
    ],
  },
]

export const serviceSlugs = services.map((service) => service.slug)

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}
