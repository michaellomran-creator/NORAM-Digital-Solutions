export type ProjectCategory =
  | 'All'
  | 'Software Development'
  | 'Website Design & Development';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  technologies: string[];
  previewVariant: 'attendance-saas' | 'hospitality-web';
  /** Populate with verified live URL when ready for public linking, otherwise null */
  liveUrl: string | null;
  /** Populate with verified image path when real screenshots are added */
  imageUrl: string | null;
  statusNote: string;
}

export const projectCategories: ProjectCategory[] = [
  'All',
  'Software Development',
  'Website Design & Development',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'noram-attendance-system',
    slug: 'noram-attendance-management-system',
    title: 'NORAM Attendance Management System',
    category: 'Software Development',
    categoryLabel: 'Software Development / SaaS',
    summary:
      'A multi-organization workforce attendance management platform designed to help organizations manage employee attendance, administrative operations, and workforce records.',
    description:
      'Engineered to replace fragmented manual attendance logs with a unified multi-organization platform. Built around clean role-based administration, structured workforce directories, schedule tracking, and exportable operational records.',
    highlights: [
      'Multi-organization workspace isolation and administrative controls',
      'Structured employee attendance check-in, leave, and record tracking',
      'Clean operational dashboards built for clarity across teams',
      'Modular database schema designed for dependable record integrity',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'REST APIs'],
    previewVariant: 'attendance-saas',
    liveUrl: null,
    imageUrl: null,
    statusNote: 'NORAM Platform Showcase — Full case study assets configurable as public materials are finalized.',
  },
  {
    id: 'hospitality-website-projects',
    slug: 'hospitality-website-projects',
    title: 'Hospitality Website Projects',
    category: 'Website Design & Development',
    categoryLabel: 'Website Design & Development',
    summary:
      'Professional digital experiences for hotels and hospitality businesses, designed to strengthen online presence and improve how visitors explore services and accommodation information.',
    description:
      'Designed specifically for hotels and hospitality properties seeking an atmospheric, mobile-first web presence. Focused on clear accommodation discovery, curated visual storytelling, dining and amenity showcases, and direct guest inquiry flows.',
    highlights: [
      'Responsive, mobile-first accommodation and room category exploration',
      'Editorial typography and refined visual presentation tailored to hospitality',
      'Structured direct inquiry and guest information architecture',
      'Performance-conscious asset loading for visitors on mobile networks',
    ],
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'],
    previewVariant: 'hospitality-web',
    liveUrl: null,
    imageUrl: null,
    statusNote: 'Hospitality Web Architecture — Designed for seamless integration of verified property photography and links.',
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((p) => p.slug === slug);
}
