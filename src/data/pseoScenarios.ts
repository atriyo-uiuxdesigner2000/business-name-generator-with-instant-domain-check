import type { FaqItem, PseoScenario } from '../types/naming';

export const DEFAULT_HERO = {
  h1: 'Calm business names with real domain checks.',
  intro: 'Generate brandable name ideas and verify live DNS availability privately in your browser.',
};

export const DEFAULT_FAQS: FaqItem[] = [
  {
    question: 'How does NameMint check domain availability without an API key?',
    answer:
      'It queries Google Public DNS-over-HTTPS directly from your browser to inspect whether name server records exist for each domain.',
  },
  {
    question: 'Why does a domain say "Likely Available" instead of guaranteed?',
    answer:
      'DNS checks detect active records quickly, though newly registered or reserved domains may not show NS records yet. Always confirm at a registrar.',
  },
  {
    question: 'Are my keywords and saved shortlist private?',
    answer:
      'Yes. Name generation runs locally in your browser, and your shortlist is saved only in your device localStorage.',
  },
];

export const PSEO_SCENARIOS: PseoScenario[] = [
  {
    slug: 'saas-ai-startup-names',
    title: 'SaaS & AI Startup Name Generator',
    h1: 'SaaS & AI startup names built to scale.',
    heroIntro: 'Short, memorable software brand names paired with live .ai and .com domain checks.',
    tags: ['Tech', 'SaaS', '.ai / .com'],
    cardDescription: 'Craft crisp software and AI product names with instant .ai and .com checks.',
    defaultKeyword: 'pulse',
    industry: 'Tech & SaaS',
    defaultTld: '.ai',
    faqs: [
      {
        question: 'Should an AI or SaaS startup choose .ai or .com?',
        answer:
          'Choose .com for broad mainstream trust, or .ai when your core product value centers on artificial intelligence and developer tooling.',
      },
      {
        question: 'What makes a B2B software name easy to remember?',
        answer:
          'Aim for two syllables, clear spelling on the first hear, and no hyphens or awkward silent letters.',
      },
      {
        question: 'How do I avoid sounding like every other AI startup?',
        answer:
          'Skip overused prefixes and blend concrete action words with calm, distinctive roots that describe your outcome.',
      },
    ],
  },
  {
    slug: 'ecommerce-shopify-store-names',
    title: 'E-Commerce & Shopify Store Name Ideas',
    h1: 'E-commerce and Shopify store name ideas.',
    heroIntro: 'Trustworthy retail and direct-to-consumer brand names ready for .com storefronts.',
    tags: ['D2C', 'Retail', '.com'],
    cardDescription: 'Find warm, memorable storefront names tailored for modern online retail brands.',
    defaultKeyword: 'linen',
    industry: 'E-Commerce & D2C',
    defaultTld: '.com',
    faqs: [
      {
        question: 'What makes a strong Shopify store name?',
        answer:
          'Great retail names feel tactile, stay under twelve letters, and leave room to expand your product catalog later.',
      },
      {
        question: 'Do online stores still need a .com domain?',
        answer:
          'For consumer retail, .com remains the easiest domain for shoppers to recall and type directly without hesitation.',
      },
      {
        question: 'Should I include my product category in the brand name?',
        answer:
          'Only if you plan to stay focused on one niche. Broad lifestyle words scale better as your catalog grows.',
      },
    ],
  },
  {
    slug: 'creative-agency-design-studio-names',
    title: 'Creative Agency & Design Studio Names',
    h1: 'Creative agency and design studio names.',
    heroIntro: 'Editorial, distinctive studio names with instant .co and .com domain checks.',
    tags: ['Agency', 'Studio', '.co'],
    cardDescription: 'Pair refined two-word and blended names for design, branding, and web studios.',
    defaultKeyword: 'folio',
    industry: 'Agency & Studio',
    defaultTld: '.co',
    faqs: [
      {
        question: 'Is .co a good domain extension for creative studios?',
        answer:
          'Yes. Design, consulting, and branding studios widely use .co as a crisp, modern alternative when .com is taken.',
      },
      {
        question: 'Should an agency name be abstract or descriptive?',
        answer:
          'Two-word combinations give clients an immediate sense of craft while sounding more enduring than trendy slang.',
      },
      {
        question: 'How can I test if a studio name works long term?',
        answer:
          'Picture the wordmark on an invoice, a portfolio header, and spoken aloud during a client introduction call.',
      },
    ],
  },
  {
    slug: 'fintech-finance-brand-names',
    title: 'Fintech & Finance Brand Name Generator',
    h1: 'Fintech and finance names that earn trust.',
    heroIntro: 'Steady, credible naming ideas for accounting, wealth, and payment products.',
    tags: ['Finance', 'Trust', '.com'],
    cardDescription: 'Generate grounded, authoritative names for fintech tools, ledgers, and advisory firms.',
    defaultKeyword: 'ledger',
    industry: 'Finance',
    defaultTld: '.com',
    faqs: [
      {
        question: 'What tone works best for fintech and finance brands?',
        answer:
          'Clarity and restraint build confidence. Grounded words like vault, clear, harbor, or mint signal reliability without hype.',
      },
      {
        question: 'Are invented spellings risky for finance products?',
        answer:
          'Yes. Financial customers expect exact, predictable spelling when entering a web address or searching your company.',
      },
      {
        question: 'Should I check trademark databases before registering?',
        answer:
          'Always search national trademark registries alongside domain availability, especially in regulated financial categories.',
      },
    ],
  },
  {
    slug: 'coffee-shop-cafe-names',
    title: 'Coffee Shop & Cafe Name Generator',
    h1: 'Coffee shop and cafe names with warmth.',
    heroIntro: 'Inviting neighborhood cafe, roastery, and bakery names ready to shortlist.',
    tags: ['Food', 'Local', '.com'],
    cardDescription: 'Discover cozy, memorable names for independent cafes, roasters, and kitchens.',
    defaultKeyword: 'roast',
    industry: 'Food & Cafe',
    defaultTld: '.com',
    faqs: [
      {
        question: 'What makes a cafe name stick in a local neighborhood?',
        answer:
          'Short, sensory words tied to craft, place, or morning rituals look great on signage and travel easily by word of mouth.',
      },
      {
        question: 'Should a coffee shop use .com for its website?',
        answer:
          'Yes, a clean .com makes local search, online ordering links, and printed menu QR codes effortless for guests.',
      },
      {
        question: 'How many words should a coffee brand name have?',
        answer:
          'One or two short words work best so the name fits cleanly on coffee cups, bags, and storefront awnings.',
      },
    ],
  },
  {
    slug: 'clothing-streetwear-brand-names',
    title: 'Clothing & Streetwear Brand Names',
    h1: 'Clothing and streetwear brand names.',
    heroIntro: 'Clean apparel labels and modern D2C fashion names with instant .com checks.',
    tags: ['Apparel', 'D2C', '.com'],
    cardDescription: 'Build distinctive label names for streetwear, basics, and independent fashion lines.',
    defaultKeyword: 'thread',
    industry: 'E-Commerce & D2C',
    defaultTld: '.com',
    faqs: [
      {
        question: 'What works well on woven neck labels and hangtags?',
        answer:
          'Short single words or balanced two-word pairings look timeless in both minimal sans and tracked uppercase typography.',
      },
      {
        question: 'How do I check if an apparel name is truly original?',
        answer:
          'Verify domain availability here, then check social handles and apparel trademark classes before ordering inventory.',
      },
      {
        question: 'Can blended words work for streetwear brands?',
        answer:
          'Yes. Smooth portmanteaus feel ownable and make securing an exact-match .com domain much easier.',
      },
    ],
  },
  {
    slug: 'health-fitness-wellness-names',
    title: 'Health, Fitness & Wellness Brand Names',
    h1: 'Health, fitness, and wellness brand names.',
    heroIntro: 'Balanced, restorative names for studios, coaching, and modern wellness brands.',
    tags: ['Wellness', 'Modern', '.com'],
    cardDescription: 'Create calm, uplifting names for fitness studios, nutrition, and mindfulness apps.',
    defaultKeyword: 'vital',
    industry: 'Health & Wellness',
    defaultTld: '.com',
    faqs: [
      {
        question: 'What naming style resonates with modern wellness buyers?',
        answer:
          'Calm, natural language beats aggressive fitness clichés. Focus on balance, breath, movement, and everyday clarity.',
      },
      {
        question: 'Should wellness brands avoid hard-to-spell Latin roots?',
        answer:
          'Keep spelling intuitive so clients can recommend your studio or podcast without spelling it letter by letter.',
      },
      {
        question: 'Which domain extension fits a wellness practice best?',
        answer:
          'A clean .com works universally for local studios, online coaching, and packaged wellness products.',
      },
    ],
  },
  {
    slug: 'uk-business-domain-checker',
    title: 'UK Business & .uk Domain Name Checker',
    h1: 'UK business names with .uk domain checks.',
    heroIntro: 'Craft British brand names and verify live .uk domain availability side by side.',
    tags: ['UK', 'Business', '.uk'],
    cardDescription: 'Generate polished business names and check .uk availability for United Kingdom ventures.',
    defaultKeyword: 'harbor',
    industry: 'Agency & Studio',
    defaultTld: '.uk',
    faqs: [
      {
        question: 'Should UK businesses register .uk alongside .co.uk?',
        answer:
          'Securing .uk gives your brand a shorter, modern web address while pairing naturally with UK Companies House filings.',
      },
      {
        question: 'Can anyone register a .uk domain name?',
        answer:
          'Registrants need a valid UK contact address or service address, which most UK-focused registrars verify during checkout.',
      },
      {
        question: 'Are short .uk domains easier to find than .com?',
        answer:
          'Often yes. Many two-word and blended brand names remain available under .uk even when .com is already taken.',
      },
    ],
  },
  {
    slug: 'indian-startup-in-domain-generator',
    title: 'Indian Startup & .in Domain Generator',
    h1: 'Indian startup names with .in domain checks.',
    heroIntro: 'Modern D2C and SaaS names tailored for fast-growing Indian brands on .in.',
    tags: ['India', 'D2C', '.in'],
    cardDescription: 'Explore brandable startup names and verify .in domain availability in seconds.',
    defaultKeyword: 'karta',
    industry: 'Tech & SaaS',
    defaultTld: '.in',
    faqs: [
      {
        question: 'Why do Indian D2C and fintech brands choose .in?',
        answer:
          'A .in domain signals local relevance, keeps brand names short, and remains widely available for new startups.',
      },
      {
        question: 'Can global SaaS teams from India also use .in?',
        answer:
          'Yes, though if you sell mainly to global enterprise buyers, consider checking .com and .ai in Direct Check too.',
      },
      {
        question: 'Are .in domain checks updated in real time here?',
        answer:
          'NameMint queries public DNS records directly. Confirm final registration rules and pricing with an accredited .in registrar.',
      },
    ],
  },
];
