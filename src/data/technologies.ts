export interface TechnologyItem {
  name: string;
  role: string;
  mark: string;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  description: string;
  items: TechnologyItem[];
}

export const technologyCategories: TechnologyCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Accessible, responsive interfaces engineered with modern web standards and refined motion.',
    items: [
      { name: 'HTML', role: 'Semantic document structure & accessibility', mark: 'HTML5' },
      { name: 'CSS', role: 'Precision layout systems & motion', mark: 'CSS3' },
      { name: 'JavaScript', role: 'Interactive client & runtime logic', mark: 'JS' },
      { name: 'TypeScript', role: 'Type-safe application architecture', mark: 'TS' },
      { name: 'React', role: 'Component-driven user interfaces', mark: 'React' },
      { name: 'Next.js', role: 'Full-stack rendering & routing', mark: 'Next' },
      { name: 'Tailwind CSS', role: 'Systematic design-token styling', mark: 'TW' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Dependable server architectures, business logic, and well-structured API contracts.',
    items: [
      { name: 'Python', role: 'Backend services & automation pipelines', mark: 'Py' },
      { name: 'FastAPI', role: 'High-speed typed Python APIs', mark: 'FA' },
      { name: 'Node.js', role: 'Event-driven server applications', mark: 'Node' },
      { name: 'REST APIs', role: 'Clean, documented service interfaces', mark: 'API' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Structured relational and document data stores chosen for integrity and query clarity.',
    items: [
      { name: 'PostgreSQL', role: 'Relational integrity & complex queries', mark: 'PG' },
      { name: 'MySQL', role: 'Reliable transactional data storage', mark: 'SQL' },
      { name: 'MongoDB', role: 'Flexible document-oriented models', mark: 'MDB' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    description: 'Repeatable delivery workflows, environment isolation, and scalable hosting foundations.',
    items: [
      { name: 'Vercel', role: 'Edge-accelerated web deployments', mark: 'VCL' },
      { name: 'Cloud Platforms', role: 'Managed compute, storage & networking', mark: 'CLD' },
      { name: 'Git', role: 'Version control & collaborative review', mark: 'GIT' },
      { name: 'CI/CD', role: 'Automated testing & release pipelines', mark: 'CI' },
    ],
  },
  {
    id: 'intelligence',
    title: 'Intelligence & Analytics',
    description: 'Practical automation, AI integration, and clear visibility into operational data.',
    items: [
      { name: 'AI Integration', role: 'Model APIs & grounded retrieval', mark: 'AI' },
      { name: 'Workflow Automation', role: 'Cross-system triggers & orchestration', mark: 'AUTO' },
      { name: 'Data Analytics', role: 'Structured operational insights', mark: 'DATA' },
      { name: 'Business Intelligence', role: 'Executive & operational dashboards', mark: 'BI' },
    ],
  },
];
