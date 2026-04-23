import { sectionsToBody } from '@/lib/cms/blog-content'
import type { BlogPostRecord } from '@/lib/cms/types'

export const seedBlogPosts: BlogPostRecord[] = [
  {
    id: 'post-web-redesign',
    slug: 'how-malaysian-brands-should-prepare-for-a-website-redesign',
    title: 'How Malaysian Brands Should Prepare for a Website Redesign',
    excerpt:
      'A practical guide to preparing content, goals, and internal alignment before your next website rebuild.',
    seoTitle: 'How to Prepare for a Website Redesign in Malaysia | VibrantAd',
    seoDescription:
      'Learn how Malaysian businesses can prepare for a website redesign with clearer goals, stronger content, and better conversion planning.',
    publishedAt: '2026-03-14',
    createdAt: '2026-03-14T09:00:00.000Z',
    updatedAt: '2026-03-14T09:00:00.000Z',
    readTime: '6 min read',
    category: 'Web Strategy',
    image: '/stock/blog-web-redesign.jpg',
    author: 'VibrantAd Team',
    status: 'published',
    intro:
      'A website redesign usually looks like a design problem from the outside. In practice, the strongest rebuilds start with better clarity around business goals, audience priorities, and the jobs the site actually needs to do.',
    body: sectionsToBody([
      {
        heading: 'Start with the business objective, not the homepage moodboard',
        paragraphs: [
          'Many projects lose momentum because teams jump straight into references before agreeing on what the website must improve. A redesign should support something concrete such as better lead quality, stronger mobile conversion, clearer positioning, or improved support for campaigns and SEO.',
          'Once the objective is clear, decisions around structure, copy, design emphasis, and CTA hierarchy become easier to defend. The site stops being a collection of preferences and becomes a business tool.',
        ],
      },
      {
        heading: 'Audit what already exists before deciding what to rebuild',
        paragraphs: [
          'Most existing websites contain a mix of useful material, outdated material, and hidden assets people forgot were there. A proper content and UX audit helps teams keep what still works, remove what creates noise, and identify the biggest gaps.',
          'This also prevents the common problem of redesigning the interface while carrying the same structural confusion into the new version.',
        ],
      },
      {
        heading: 'Prepare internal stakeholders for faster decisions',
        paragraphs: [
          'Website projects slow down when feedback comes in from too many directions without a clear decision-maker. Before a redesign begins, align who approves messaging, who approves visuals, and who owns final launch decisions.',
          'A smaller, clearer approval loop usually produces a better website than trying to satisfy every opinion equally.',
        ],
      },
    ]),
  },
  {
    id: 'post-social-systems',
    slug: 'why-social-media-content-systems-beat-random-posting',
    title: 'Why Social Media Content Systems Beat Random Posting',
    excerpt:
      'Consistency on social media is rarely about motivation alone. It usually comes from having a system your team can actually maintain.',
    seoTitle: 'Why Social Media Systems Matter for Brands | VibrantAd',
    seoDescription:
      'Discover why content systems outperform random posting for social media growth, campaign consistency, and team efficiency.',
    publishedAt: '2026-02-27',
    createdAt: '2026-02-27T09:00:00.000Z',
    updatedAt: '2026-02-27T09:00:00.000Z',
    readTime: '5 min read',
    category: 'Social Media',
    image: '/stock/blog-social-system.jpg',
    author: 'VibrantAd Team',
    status: 'published',
    intro:
      'Brands often think they have a content discipline problem when what they actually have is a workflow problem. Random posting creates random results because there is no stable structure behind what gets made, approved, and published.',
    body: sectionsToBody([
      {
        heading: 'A content system reduces decision fatigue',
        paragraphs: [
          'When each post starts from zero, teams burn too much time deciding topic, format, tone, and CTA from scratch. A better system uses recurring content pillars, repeatable post formats, and a predictable review rhythm.',
          'That does not make the work generic. It simply creates enough structure for quality to happen more consistently.',
        ],
      },
      {
        heading: 'Systems help campaigns feel connected',
        paragraphs: [
          'Campaigns perform better when content pieces feel related instead of isolated. A system makes it easier to connect educational posts, promotional hooks, social proof, and conversion prompts into a more coherent narrative.',
          'This is especially important for brands trying to balance short-term visibility with long-term trust.',
        ],
      },
      {
        heading: 'A maintainable rhythm beats short bursts of intensity',
        paragraphs: [
          'A team that posts aggressively for two weeks and disappears for the next four months usually loses more momentum than it gains. Sustainable publishing rhythm matters more than occasional spikes of activity.',
          'The goal is not maximum volume. The goal is a level of consistency that the team can support without burning out or compromising quality.',
        ],
      },
    ]),
  },
  {
    id: 'post-ai-automation',
    slug: 'what-makes-ai-automation-useful-for-growing-companies',
    title: 'What Makes AI Automation Useful for Growing Companies',
    excerpt:
      'Good automation is not about adding complexity. It is about removing repetitive work so teams can respond faster and operate with less friction.',
    seoTitle: 'AI Automation for Growing Businesses | VibrantAd',
    seoDescription:
      'Learn what makes AI automation genuinely useful for growing companies, from lead routing to workflow clarity and internal efficiency.',
    publishedAt: '2026-01-30',
    createdAt: '2026-01-30T09:00:00.000Z',
    updatedAt: '2026-01-30T09:00:00.000Z',
    readTime: '7 min read',
    category: 'Automation',
    image: '/stock/blog-automation.jpg',
    author: 'VibrantAd Team',
    status: 'published',
    intro:
      'AI automation becomes valuable when it solves a real operational bottleneck. The best systems do not try to replace everything. They remove repetitive work, improve response time, and make handoffs cleaner between people and tools.',
    body: sectionsToBody([
      {
        heading: 'Start with the repetitive pain, not the shiny feature',
        paragraphs: [
          'Teams often get distracted by impressive demos before asking a simpler question: what repetitive work is actually slowing us down? The strongest automation projects usually begin with admin-heavy tasks such as lead qualification, reporting prep, follow-up routing, or internal coordination.',
          'When the pain point is obvious, it becomes much easier to design a workflow that people will trust and keep using.',
        ],
      },
      {
        heading: 'Useful automation still needs guardrails',
        paragraphs: [
          'Speed is helpful, but only when quality and accountability remain visible. That is why good automation design includes clear triggers, fallback paths, review steps, and ownership across the team.',
          'A process that runs fast but produces messy outputs usually creates more cleanup work than it saves.',
        ],
      },
      {
        heading: 'Think enablement, not just implementation',
        paragraphs: [
          'Automation should leave the internal team more capable, not more dependent. Documentation, naming clarity, and simple team training matter just as much as the workflow logic itself.',
          'If a system only makes sense to the person who built it, it is not finished yet.',
        ],
      },
    ]),
  },
]
