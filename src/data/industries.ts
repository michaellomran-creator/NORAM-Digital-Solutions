export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  shortChallenge: string;
  introduction: string;
  challenges: string[];
  opportunities: string[];
  applicableServiceSlugs: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'hospitality-tourism',
    index: '01',
    name: 'Hospitality & Tourism',
    shortChallenge:
      'Elevated property websites, seamless guest inquiry journeys, and dependable operational tools.',
    introduction:
      'Hotels, resorts, and travel operators rely heavily on first impressions and smooth guest communication across mobile and desktop channels.',
    challenges: [
      'Outdated property websites that fail to showcase rooms, dining, and amenities effectively on mobile devices',
      'Fragmented inquiry channels and manual reservation follow-ups',
      'Inconsistent visual branding across booking portals and social presence',
    ],
    opportunities: [
      'Atmosphere-rich, fast-loading hospitality websites tailored to direct guest engagement',
      'Streamlined inquiry workflows and multi-language or multi-property digital architectures',
      'Automated guest FAQ assistants and structured staff coordination tools',
    ],
    applicableServiceSlugs: ['web-development', 'branding', 'ai-automation'],
  },
  {
    id: 'healthcare',
    index: '02',
    name: 'Healthcare',
    shortChallenge:
      'Accessible patient portals, secure scheduling tools, and privacy-conscious digital infrastructure.',
    introduction:
      'Healthcare providers and clinics require reliable digital systems that simplify patient communication while treating data protection with seriousness.',
    challenges: [
      'Manual appointment coordination and fragmented administrative records',
      'Websites that are difficult to navigate for patients seeking urgent clinic information',
      'Elevated risk around access control, outdated servers, or unencrypted workflows',
    ],
    opportunities: [
      'Accessible, clear web platforms for clinic services, practitioners, and patient intake',
      'Custom operational portals with strict role-based permissions',
      'Security audits and hardened cloud infrastructure practices',
    ],
    applicableServiceSlugs: ['software-development', 'cybersecurity', 'web-development'],
  },
  {
    id: 'education',
    index: '03',
    name: 'Education',
    shortChallenge:
      'Modern learning portals, institutional websites, and organized academic administration systems.',
    introduction:
      'Schools, training centers, and academic institutions benefit from digital tools that connect students, educators, and administrators cleanly.',
    challenges: [
      'Paper-heavy attendance, enrollment, and administrative tracking',
      'Institutional websites that make program discovery and admissions unclear',
      'Disconnected communication tools across departments',
    ],
    opportunities: [
      'Custom attendance, student record, and administrative portals',
      'Structured institutional websites with clear program directories and admissions inquiries',
      'Cloud-hosted collaboration and knowledge search tools',
    ],
    applicableServiceSlugs: ['software-development', 'web-development', 'cloud-solutions'],
  },
  {
    id: 'financial-services',
    index: '04',
    name: 'Financial Services',
    shortChallenge:
      'High-trust web interfaces, security-focused engineering, and automated reporting workflows.',
    introduction:
      'Financial firms, advisory practices, and fintech teams require clarity, precision, and disciplined security practices across every digital interface.',
    challenges: [
      'Legacy reporting processes that require tedious manual reconciliation',
      'Application security concerns and strict auditability expectations',
      'Generic digital presence that fails to communicate institutional credibility',
    ],
    opportunities: [
      'Bespoke client dashboards, secure APIs, and automated reporting pipelines',
      'Vulnerability assessments and hardened system architectures',
      'Editorial-grade corporate websites designed around clarity and trust',
    ],
    applicableServiceSlugs: ['cybersecurity', 'software-development', 'web-development'],
  },
  {
    id: 'retail-ecommerce',
    index: '05',
    name: 'Retail & E-Commerce',
    shortChallenge:
      'Fast digital storefronts, inventory integrations, and cohesive brand experiences.',
    introduction:
      'Retailers and online merchants depend on fast browsing, friction-free checkout experiences, and accurate synchronization between online stores and inventory.',
    challenges: [
      'Slow storefront performance causing mobile visitors to abandon browsing',
      'Disconnected product catalogs, inventory logs, and order notifications',
      'Weak search visibility and inconsistent product presentation',
    ],
    opportunities: [
      'Custom e-commerce experiences built for speed, clarity, and mobile usability',
      'API bridges linking storefront orders with warehouse or ERP systems',
      'Cohesive brand identity and technical SEO foundations',
    ],
    applicableServiceSlugs: ['web-development', 'software-development', 'branding'],
  },
  {
    id: 'manufacturing-industrial',
    index: '06',
    name: 'Manufacturing & Industrial',
    shortChallenge:
      'Workforce tracking, production visibility dashboards, and modernized B2B presence.',
    introduction:
      'Manufacturing and industrial companies need dependable operational software and clear B2B digital touchpoints for partners and procurement teams.',
    challenges: [
      'Manual shift, attendance, and floor-level reporting across facilities',
      'Outdated B2B websites that obscure technical specifications and capabilities',
      'Isolated spreadsheets tracking equipment, quality checks, or orders',
    ],
    opportunities: [
      'Centralized workforce attendance and operational tracking platforms',
      'Custom B2B product specification portals and RFQ inquiry flows',
      'Modernized cloud data pipelines and management dashboards',
    ],
    applicableServiceSlugs: ['software-development', 'cloud-solutions', 'web-development'],
  },
  {
    id: 'logistics-transportation',
    index: '07',
    name: 'Logistics & Transportation',
    shortChallenge:
      'Dispatch coordination, shipment visibility portals, and real-time operational workflows.',
    introduction:
      'Logistics and transport operations rely on timely data flow between field personnel, dispatchers, and clients.',
    challenges: [
      'Delayed status updates across distributed drivers, warehouses, and partners',
      'Manual dispatch scheduling and paper-based proof-of-delivery logs',
      'Lack of unified operational dashboards for management oversight',
    ],
    opportunities: [
      'Custom web and mobile portals for dispatch, tracking, and status updates',
      'Automated alert workflows and API integrations across partner systems',
      'Reliable cloud architectures built for continuous availability',
    ],
    applicableServiceSlugs: ['software-development', 'ai-automation', 'cloud-solutions'],
  },
  {
    id: 'government-public-sector',
    index: '08',
    name: 'Government & Public Sector',
    shortChallenge:
      'Accessible citizen portals, structured information architecture, and hardened systems.',
    introduction:
      'Public institutions require accessible, dependable digital platforms that serve diverse citizens clearly while upholding security standards.',
    challenges: [
      'Complex public information buried in hard-to-navigate legacy portals',
      'Accessibility barriers for users on older devices or assistive technologies',
      'Need for transparent, auditable internal workflows and security controls',
    ],
    opportunities: [
      'WCAG-conscious public information websites with clear service directories',
      'Digitized public service request workflows and internal tracking systems',
      'Security evaluations and structured infrastructure modernization',
    ],
    applicableServiceSlugs: ['web-development', 'cybersecurity', 'cloud-solutions'],
  },
  {
    id: 'professional-services',
    index: '09',
    name: 'Professional Services',
    shortChallenge:
      'Authoritative brand positioning, client portals, and intelligent knowledge workflows.',
    introduction:
      'Consultancies, legal practices, accounting firms, and advisory organizations compete on expertise, clarity, and responsive client delivery.',
    challenges: [
      'Websites that look generic and fail to articulate specialized capabilities',
      'Time-consuming document intake and repetitive client onboarding steps',
      'Scattered internal reference documents slowing down research',
    ],
    opportunities: [
      'Refined corporate websites and cohesive brand identity systems',
      'Client intake portals and automated document routing workflows',
      'Internal AI-assisted knowledge retrieval over approved firm documentation',
    ],
    applicableServiceSlugs: ['branding', 'web-development', 'ai-automation'],
  },
  {
    id: 'small-medium-businesses',
    index: '10',
    name: 'Small & Medium-Sized Businesses',
    shortChallenge:
      'Practical digital foundations, workflow automation, and scalable growth tools.',
    introduction:
      'Growing businesses need technology that delivers immediate practical value without unnecessary enterprise complexity or wasted spend.',
    challenges: [
      'Manual administrative work pulling leadership away from core operations',
      'Websites that no longer match the quality of the business today',
      'Difficulty choosing and connecting the right software tools',
    ],
    opportunities: [
      'High-impact websites built for clear lead generation and credibility',
      'Targeted process automation and custom lightweight internal apps',
      'Technology advisory to build a clean, scalable digital stack',
    ],
    applicableServiceSlugs: ['web-development', 'software-development', 'cloud-solutions'],
  },
  {
    id: 'ngos-development',
    index: '11',
    name: 'NGOs & Development Organizations',
    shortChallenge:
      'Impactful storytelling platforms, program data tracking, and efficient field tools.',
    introduction:
      'Non-profit and development organizations need transparent communication with stakeholders alongside reliable tools for tracking programs and operations.',
    challenges: [
      'Difficulty communicating program outcomes clearly to donors and communities',
      'Manual field data collection and fragmented attendance or beneficiary logs',
      'Limited technical resources to maintain complex systems',
    ],
    opportunities: [
      'Clear, accessible digital platforms highlighting mission and initiatives',
      'Tailored monitoring, evaluation, and workforce management applications',
      'Maintainable cloud infrastructure with structured administrative training',
    ],
    applicableServiceSlugs: ['web-development', 'software-development', 'branding'],
  },
  {
    id: 'startups-tech',
    index: '12',
    name: 'Startups & Technology Companies',
    shortChallenge:
      'Rapid MVP engineering, scalable SaaS architecture, and distinctive product identity.',
    introduction:
      'Early-stage ventures and technology companies require engineering partners who can move cleanly from concept to reliable, market-ready software.',
    challenges: [
      'Translating product vision into clean, scalable system architecture quickly',
      'Building refined UI/UX and brand identity that earns early user trust',
      'Integrating AI features or cloud pipelines without creating technical debt',
    ],
    opportunities: [
      'End-to-end SaaS product design and full-stack engineering',
      'Distinctive product websites, interactive demos, and brand systems',
      'Scalable cloud deployments and practical AI workflow integration',
    ],
    applicableServiceSlugs: ['software-development', 'ai-automation', 'branding'],
  },
];
