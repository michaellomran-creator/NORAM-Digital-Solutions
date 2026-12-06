export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceUseCase {
  title: string;
  description: string;
}

export interface ServiceDetail {
  number: string;
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string[];
  capabilities: string[];
  deliverables: string[];
  problemsSolved: string[];
  useCases: ServiceUseCase[];
  approachHighlights: {
    phase: string;
    detail: string;
  }[];
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
  visualType: 'software' | 'web' | 'ai' | 'security' | 'cloud' | 'branding';
}

export const servicesData: ServiceDetail[] = [
  {
    number: '01',
    slug: 'software-development',
    path: '/services/software-development',
    title: 'Software & Application Development',
    shortTitle: 'Software Development',
    tagline: 'Tailored software engineered around operational reality.',
    summary:
      'We develop tailored software and applications designed around specific business requirements, operational challenges, and growth objectives.',
    overview: [
      'Off-the-shelf software often forces organizations to reshape their workflows around rigid templates. When your operations require precision, custom-engineered software provides a direct fit without unnecessary bloat.',
      'At NORAM DIGITAL SOLUTIONS, we architect, build, and maintain web applications, internal platforms, SaaS products, and API ecosystems with clean data models, dependable performance, and long-term maintainability.',
    ],
    capabilities: [
      'Custom Software Development',
      'Web Application Development',
      'Mobile Application Development',
      'Enterprise Software Solutions',
      'SaaS Product Development',
      'Business Process Automation',
      'API Development & Integration',
      'Database Design & Management',
    ],
    deliverables: [
      'System architecture & technical specification documentation',
      'Normalized relational or document database schemas',
      'Modular frontend and backend application codebases',
      'Documented RESTful or service-oriented APIs',
      'Automated testing suites & deployment pipelines',
      'Role-based access controls and administrative dashboards',
    ],
    problemsSolved: [
      'Fragmented spreadsheets and manual tracking slowing down daily operations',
      'Disconnected legacy tools that fail to share data reliably',
      'Rigid off-the-shelf platforms that lack critical business logic',
      'Scaling bottlenecks caused by fragile or poorly structured software',
    ],
    useCases: [
      {
        title: 'Multi-Organization SaaS Platforms',
        description:
          'Multi-tenant applications with isolated organization workspaces, role permissions, and unified administrative reporting.',
      },
      {
        title: 'Workforce & Operations Portals',
        description:
          'Internal systems for attendance tracking, scheduling, approval workflows, and structured record management.',
      },
      {
        title: 'System & API Middleware',
        description:
          'Custom integration layers that synchronize records across accounting, inventory, CRM, and reporting tools.',
      },
    ],
    approachHighlights: [
      {
        phase: '01 — Discover',
        detail: 'Map existing workflows, data structures, edge cases, and user roles before writing code.',
      },
      {
        phase: '02 — Strategize & Design',
        detail: 'Define system architecture, database schemas, API contracts, and intuitive interface flows.',
      },
      {
        phase: '03 — Develop & Implement',
        detail: 'Build in structured milestones with clean TypeScript/Python engineering and iterative testing.',
      },
      {
        phase: '04 — Launch & Support',
        detail: 'Deploy to production environments with monitoring, documentation, and ongoing maintenance options.',
      },
    ],
    relatedSlugs: ['ai-automation', 'cloud-solutions', 'cybersecurity'],
    faqs: [
      {
        question: 'When should an organization choose custom software over an off-the-shelf tool?',
        answer:
          'Custom software makes sense when existing tools require costly workarounds, fail to integrate with your core workflows, or restrict how your organization operates and serves users.',
      },
      {
        question: 'Can you integrate new software with systems we already use?',
        answer:
          'Yes. We design API layers and data connectors so new applications communicate cleanly with your existing databases, payment gateways, or third-party platforms where supported.',
      },
      {
        question: 'How do you handle maintainability after launch?',
        answer:
          'We write modular, well-documented code using established frameworks and provide clear architectural documentation alongside optional ongoing support agreements.',
      },
      {
        question: 'Do we retain ownership of the custom software built for us?',
        answer:
          'Project intellectual property and codebase ownership terms are clearly defined in the project agreement prior to development.',
      },
    ],
    visualType: 'software',
  },
  {
    number: '02',
    slug: 'web-development',
    path: '/services/web-development',
    title: 'Website Design & Development',
    shortTitle: 'Website Development',
    tagline: 'High-performing digital flagships built with craft and precision.',
    summary:
      'We create professional, high-performing websites that combine exceptional design, intuitive experiences, and reliable engineering.',
    overview: [
      'Your website is often the primary touchpoint through which partners, customers, and stakeholders evaluate your organization. A slow, outdated, or generic template undermines credibility before a conversation even begins.',
      'We design and engineer responsive, accessible, search-ready websites tailored to your brand identity and business goals—from corporate platforms and hospitality experiences to e-commerce storefronts.',
    ],
    capabilities: [
      'Website Design & Development',
      'Corporate Website Development',
      'E-Commerce Website Development',
      'Hotel & Hospitality Website Development',
      'Website Redesign & Modernization',
      'Website Maintenance & Support',
      'UI/UX Design',
    ],
    deliverables: [
      'Custom responsive UI/UX design system and interactive prototypes',
      'Semantic, accessible frontend engineering across desktop and mobile',
      'Technical SEO foundation (metadata, structured markup, sitemaps)',
      'Performance optimization for assets, typography, and page load speed',
      'Content management integration where editorial flexibility is required',
    ],
    problemsSolved: [
      'Outdated visual presence that fails to reflect organizational quality',
      'Poor mobile usability and slow page rendering on ordinary connections',
      'Unclear navigation or weak user journeys that lose prospective inquiries',
      'Technical SEO gaps preventing search engines from indexing content cleanly',
    ],
    useCases: [
      {
        title: 'Corporate & Institutional Platforms',
        description:
          'Clear, authoritative multi-page websites communicating capabilities, governance, and inquiry pathways.',
      },
      {
        title: 'Hospitality & Property Experiences',
        description:
          'Atmospheric, mobile-first websites showcasing accommodations, amenities, dining, and booking journeys.',
      },
      {
        title: 'Website Modernization & Re-Architecture',
        description:
          'Transforming legacy sites into fast, accessible, maintainable modern web platforms without losing search equity.',
      },
    ],
    approachHighlights: [
      {
        phase: '01 — Discover',
        detail: 'Audit your audience, messaging priorities, content hierarchy, and existing web performance.',
      },
      {
        phase: '02 — Strategize & Design',
        detail: 'Craft typography, layout grids, interactive states, and responsive wireframes tailored to your brand.',
      },
      {
        phase: '03 — Develop & Implement',
        detail: 'Engineer clean, accessible components with thoughtful motion, fast loading, and strict QA.',
      },
      {
        phase: '04 — Launch & Support',
        detail: 'Configure DNS/deployment, verify indexing and analytics hooks, and support future updates.',
      },
    ],
    relatedSlugs: ['branding', 'software-development', 'cloud-solutions'],
    faqs: [
      {
        question: 'Do you use pre-made website templates?',
        answer:
          'No. Every layout, visual hierarchy, and interactive component is designed around your organization’s specific goals, content structure, and brand personality.',
      },
      {
        question: 'Will our website work smoothly on mobile devices?',
        answer:
          'Yes. Every page is purposefully composed for mobile, tablet, laptop, and wide desktop viewports rather than merely shrinking desktop layouts.',
      },
      {
        question: 'Do you handle website redesigns without losing existing content?',
        answer:
          'Yes. During redesigns we inventory existing pages, preserve valuable content and URL structures or establish clean redirects, and modernize the underlying architecture.',
      },
      {
        question: 'Can we update text and imagery after the website launches?',
        answer:
          'Depending on your workflow preferences, we can structure clean configuration files or integrate an intuitive content management workflow.',
      },
    ],
    visualType: 'web',
  },
  {
    number: '03',
    slug: 'ai-automation',
    path: '/services/ai-automation',
    title: 'Artificial Intelligence & Intelligent Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Practical intelligence integrated into real operational workflows.',
    summary:
      'We help organizations use modern AI technologies and automation to improve processes, make information more accessible, and build smarter digital experiences.',
    overview: [
      'Artificial intelligence delivers real value when applied to concrete bottlenecks—reducing repetitive manual sorting, surfacing answers from internal documentation, and accelerating structured operational workflows.',
      'We integrate proven AI APIs, retrieval pipelines, and deterministic automation into your existing software environment with appropriate guardrails, human review points, and privacy-conscious architecture.',
    ],
    capabilities: [
      'AI-Powered Software Solutions',
      'AI Integration & Implementation',
      'Intelligent Workflow Automation',
      'AI Chatbot Development',
      'Data Analytics & Business Intelligence',
    ],
    deliverables: [
      'Workflow automation audits and AI feasibility assessments',
      'API integrations connecting leading foundation models to business tools',
      'Knowledge-grounded conversational assistants for internal or customer support',
      'Automated document parsing, classification, and routing pipelines',
      'Structured operational dashboards and business intelligence views',
    ],
    problemsSolved: [
      'Teams spending hours manually triaging repetitive requests, forms, or documents',
      'Critical institutional knowledge buried across scattered PDFs and folders',
      'Delayed customer responses outside business hours for common informational queries',
      'Disjointed operational metrics that lack clear visual reporting',
    ],
    useCases: [
      {
        title: 'Knowledge-Grounded Support Assistants',
        description:
          'Conversational interfaces scoped strictly to your approved documentation and policies with clear source references.',
      },
      {
        title: 'Cross-System Workflow Automation',
        description:
          'Automated triggers connecting form submissions, internal approvals, notifications, and database updates.',
      },
      {
        title: 'Operational Reporting & Analytics',
        description:
          'Turning raw transactional logs and operational records into clear, actionable decision-making dashboards.',
      },
    ],
    approachHighlights: [
      {
        phase: '01 — Discover',
        detail: 'Identify high-friction workflows and verify where deterministic automation or AI fits best.',
      },
      {
        phase: '02 — Strategize & Design',
        detail: 'Design data pipelines, access boundaries, fallback behavior, and human-in-the-loop controls.',
      },
      {
        phase: '03 — Develop & Implement',
        detail: 'Integrate AI services, prompt evaluation checks, and reliable automation triggers.',
      },
      {
        phase: '04 — Launch & Support',
        detail: 'Monitor output quality, latency, and usage costs while refining workflows over time.',
      },
    ],
    relatedSlugs: ['software-development', 'cloud-solutions', 'cybersecurity'],
    faqs: [
      {
        question: 'Does NORAM train proprietary foundation models from scratch?',
        answer:
          'No—we focus on practical engineering: integrating established AI APIs, retrieval-augmented generation (RAG), and workflow orchestration tailored safely to your data and business logic.',
      },
      {
        question: 'How do you prevent AI assistants from giving inaccurate answers?',
        answer:
          'We ground responses in verified internal documents, enforce strict system instructions, implement confidence fallbacks, and keep human escalation paths clear.',
      },
      {
        question: 'Can automation work alongside our existing databases and tools?',
        answer:
          'Yes. We design integrations around APIs, webhooks, and scheduled jobs so automation enhances your current environment without forcing a complete rip-and-replace.',
      },
      {
        question: 'How is organizational data protected when using AI integrations?',
        answer:
          'We design architectures that minimize sensitive data exposure, apply strict access controls, and configure provider APIs according to your data-handling requirements.',
      },
    ],
    visualType: 'ai',
  },
  {
    number: '04',
    slug: 'cybersecurity',
    path: '/services/cybersecurity',
    title: 'Cybersecurity & IT Solutions',
    shortTitle: 'Cybersecurity',
    tagline: 'Resilient systems, defensive engineering, and dependable IT foundations.',
    summary:
      'We help organizations strengthen their digital environments through security-focused solutions, technical assessment, and IT consulting.',
    overview: [
      'Digital reliability depends on sound security hygiene and disciplined infrastructure management. Overlooking access controls, unpatched dependencies, or misconfigured networks introduces unnecessary operational risk.',
      'We work with organizations to evaluate application and network exposure, implement practical defensive safeguards, and establish structured IT systems management.',
    ],
    capabilities: [
      'Cybersecurity Solutions',
      'Vulnerability Assessment & Security Auditing',
      'Network Security Solutions',
      'IT Infrastructure & Systems Management',
      'Technical Support & IT Consulting',
    ],
    deliverables: [
      'Application and infrastructure configuration review reports',
      'Prioritized remediation roadmaps based on practical risk severity',
      'Authentication, authorization, and secret-management hardening',
      'Network segmentation, firewall policy, and backup strategy planning',
      'Ongoing systems administration and technical advisory support',
    ],
    problemsSolved: [
      'Uncertainty around hidden vulnerabilities in web apps, APIs, or servers',
      'Over-privileged accounts, weak authentication flows, or exposed configuration secrets',
      'Inconsistent backup routines and lack of recovery readiness',
      'Reactive IT troubleshooting without clear system documentation',
    ],
    useCases: [
      {
        title: 'Pre-Launch Application Security Review',
        description:
          'Evaluating authentication logic, input validation, headers, and API permissions before public release.',
      },
      {
        title: 'Infrastructure Hardening & Backup Readiness',
        description:
          'Implementing least-privilege access, encrypted transport, and verified recovery workflows.',
      },
      {
        title: 'IT Advisory & Systems Oversight',
        description:
          'Helping growing organizations standardize workstations, cloud permissions, and technical documentation.',
      },
    ],
    approachHighlights: [
      {
        phase: '01 — Discover',
        detail: 'Inventory systems, access boundaries, network surfaces, and existing operational practices.',
      },
      {
        phase: '02 — Strategize & Design',
        detail: 'Prioritize vulnerabilities and define practical security controls suited to your environment.',
      },
      {
        phase: '03 — Develop & Implement',
        detail: 'Apply configuration hardening, dependency updates, monitoring hooks, and network safeguards.',
      },
      {
        phase: '04 — Launch & Support',
        detail: 'Document operational procedures and support ongoing patch hygiene and security reviews.',
      },
    ],
    relatedSlugs: ['cloud-solutions', 'software-development', 'web-development'],
    faqs: [
      {
        question: 'Can any provider guarantee 100% immunity from cyber threats?',
        answer:
          'No credible security team promises absolute immunity. Our focus is reducing attack surface, closing common misconfigurations, strengthening access controls, and improving incident readiness.',
      },
      {
        question: 'Do you work with existing internal IT teams or external vendors?',
        answer:
          'Yes. We collaborate constructively with internal staff or existing hosting providers to document findings and implement improvements smoothly.',
      },
      {
        question: 'What is included in a vulnerability assessment?',
        answer:
          'Depending on agreed scope, we review web applications, APIs, authentication flows, server configurations, and dependency risks, delivering clear remediation guidance.',
      },
    ],
    visualType: 'security',
  },
  {
    number: '05',
    slug: 'cloud-solutions',
    path: '/services/cloud-solutions',
    title: 'Cloud Solutions & Digital Transformation',
    shortTitle: 'Cloud Solutions',
    tagline: 'Scalable infrastructure and cohesive digital systems.',
    summary:
      'We help businesses modernize their technology environments, connect digital systems, and adopt scalable infrastructure.',
    overview: [
      'Growing organizations often outgrow ad-hoc hosting setups and isolated software tools. Modernizing your infrastructure creates the stability needed to deploy updates safely, control operating costs, and scale reliably.',
      'We guide teams through cloud architecture planning, deployment automation, legacy migration, and practical digital transformation roadmaps.',
    ],
    capabilities: [
      'Cloud Solutions & Deployment',
      'Digital Transformation Consulting',
      'Business Technology Consulting',
      'Digital Strategy & Planning',
      'Technology Integration Services',
    ],
    deliverables: [
      'Cloud architecture blueprints aligned with workload and budget requirements',
      'Automated CI/CD deployment pipelines and environment separation',
      'Managed database hosting, storage configuration, and observability',
      'Phased digital transformation roadmaps prioritizing operational impact',
      'Cross-platform system integration plans and documentation',
    ],
    problemsSolved: [
      'Fragile manual server deployments prone to downtime and configuration drift',
      'High or unpredictable infrastructure costs from unoptimized cloud resources',
      'Siloed departments operating on incompatible digital tools',
      'Uncertainty over which technologies to adopt and in what sequence',
    ],
    useCases: [
      {
        title: 'Modern Cloud Deployment & CI/CD',
        description:
          'Transitioning manual deployments into repeatable, version-controlled staging and production pipelines.',
      },
      {
        title: 'Digital Modernization Roadmaps',
        description:
          'Evaluating existing workflows and phasing in modern software without disrupting ongoing operations.',
      },
      {
        title: 'Integrated Operations Stack',
        description:
          'Connecting cloud storage, authentication, reporting, and application services under clean governance.',
      },
    ],
    approachHighlights: [
      {
        phase: '01 — Discover',
        detail: 'Assess current infrastructure, operational bottlenecks, compliance needs, and team capacity.',
      },
      {
        phase: '02 — Strategize & Design',
        detail: 'Architect scalable cloud topologies and realistic, phased modernization milestones.',
      },
      {
        phase: '03 — Develop & Implement',
        detail: 'Provision environments, configure CI/CD automation, and execute controlled migrations.',
      },
      {
        phase: '04 — Launch & Support',
        detail: 'Monitor system health, refine resource utilization, and assist teams post-transition.',
      },
    ],
    relatedSlugs: ['software-development', 'cybersecurity', 'ai-automation'],
    faqs: [
      {
        question: 'How do you decide which cloud platform fits our organization?',
        answer:
          'We evaluate workload architecture, team familiarity, regional availability, data requirements, and total operating cost before recommending specific platforms.',
      },
      {
        question: 'Can digital transformation happen in stages without halting daily work?',
        answer:
          'Yes. We structure phased rollouts with parallel validation and clear cutover plans so day-to-day business operations remain uninterrupted.',
      },
      {
        question: 'Do you help organizations plan technology strategy before writing code?',
        answer:
          'Yes. Business technology consulting and digital strategy engagements help clarify priorities, budgets, and technical trade-offs before implementation begins.',
      },
    ],
    visualType: 'cloud',
  },
  {
    number: '06',
    slug: 'branding',
    path: '/services/branding',
    title: 'Branding & Digital Experience',
    shortTitle: 'Branding & Experience',
    tagline: 'Cohesive visual identities built to perform across digital channels.',
    summary:
      'We help businesses establish a distinctive visual identity and create consistent digital experiences across their communication channels.',
    overview: [
      'Strong engineering reaches its full potential when paired with clear visual identity and thoughtful communication. Disconnected graphics, inconsistent typography, and unclear messaging dilute trust.',
      'We craft cohesive brand systems, editorial layouts, SEO-aligned digital presence, and visual assets designed specifically to work seamlessly across modern screens and print.',
    ],
    capabilities: [
      'Brand Identity Design',
      'Graphic Design & Visual Communication',
      'Digital Marketing Solutions',
      'Search Engine Optimization (SEO)',
      'Social Media Management',
    ],
    deliverables: [
      'Logo systems, typography pairings, color palettes, and brand usage guidelines',
      'Digital marketing collateral, presentation decks, and social templates',
      'On-page and technical SEO structure and content recommendations',
      'Cohesive visual direction aligned with web and product UI systems',
    ],
    problemsSolved: [
      'Inconsistent visual presentation across websites, documents, and social channels',
      'Generic brand appearance that fails to differentiate an organization',
      'Low organic search visibility due to poorly structured web content',
      'Disconnected marketing materials that look unrelated to the core product',
    ],
    useCases: [
      {
        title: 'Brand Identity Creation & Refresh',
        description:
          'Establishing a clean, contemporary visual system ready for web platforms, documents, and campaigns.',
      },
      {
        title: 'Digital Campaign & Social Systems',
        description:
          'Structured visual templates and communication assets that keep channels consistent and recognizable.',
      },
      {
        title: 'Search-Focused Content Architecture',
        description:
          'Aligning site structure, metadata, and clear copy so prospective clients find relevant services organically.',
      },
    ],
    approachHighlights: [
      {
        phase: '01 — Discover',
        detail: 'Study organizational positioning, audience expectations, and competitive visual landscape.',
      },
      {
        phase: '02 — Strategize & Design',
        detail: 'Develop identity concepts, typographic systems, color restraint, and digital visual rules.',
      },
      {
        phase: '03 — Develop & Implement',
        detail: 'Translate the brand system across web interfaces, templates, SEO metadata, and assets.',
      },
      {
        phase: '04 — Launch & Support',
        detail: 'Deliver organized brand kits and provide ongoing creative or digital campaign support.',
      },
    ],
    relatedSlugs: ['web-development', 'software-development', 'cloud-solutions'],
    faqs: [
      {
        question: 'Can branding be bundled with a new website build?',
        answer:
          'Yes. Combining brand identity and website development ensures typography, color systems, motion language, and interface components work together from day one.',
      },
      {
        question: 'What is included in your SEO work?',
        answer:
          'We focus on clean semantic HTML, crawlable architecture, page speed, structured metadata, and clear content organization rather than artificial keyword stuffing.',
      },
      {
        question: 'Do we receive source files and usage guidelines?',
        answer:
          'Yes. Completed identity engagements include organized vector and digital asset packages alongside clear guidance on colors, typography, and spacing.',
      },
    ],
    visualType: 'branding',
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((service) => service.slug === slug);
}
