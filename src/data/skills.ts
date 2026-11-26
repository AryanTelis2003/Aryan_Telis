export type SkillCategory =
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'IT Support'
  | 'Tools'
  | 'Concepts';

export type SkillAccent = 'cyan' | 'violet' | 'blue' | 'purple';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  iconKey: string;
  description: string;
  accent: SkillAccent;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming',
  'Frontend',
  'Backend',
  'Databases',
  'IT Support',
  'Tools',
  'Concepts',
];

export const SKILLS: SkillItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    iconKey: 'python',
    description: 'Backend logic, REST services, scripting, and clean OOP workflows.',
    accent: 'cyan',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming',
    iconKey: 'javascript',
    description: 'Interactive web applications, asynchronous flows, and client logic.',
    accent: 'blue',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming',
    iconKey: 'sql',
    description: 'Structured queries, relational schema modeling, and data integrity.',
    accent: 'violet',
  },

  // Frontend
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    iconKey: 'react',
    description: 'Component-driven user interfaces and responsive web applications.',
    accent: 'cyan',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'Frontend',
    iconKey: 'nextjs',
    description: 'Structured full-stack React routing and modern web delivery.',
    accent: 'blue',
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'Frontend',
    iconKey: 'angular',
    description: 'Modular frontend architecture with structured TypeScript workflows.',
    accent: 'purple',
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    iconKey: 'html5',
    description: 'Semantic, accessible document structure for modern web platforms.',
    accent: 'cyan',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    iconKey: 'css3',
    description: 'Responsive layouts, visual hierarchy, and adaptive styling.',
    accent: 'blue',
  },

  // Backend
  {
    id: 'django',
    name: 'Django',
    category: 'Backend',
    iconKey: 'django',
    description: 'Database-driven web backends, models, and secure server workflows.',
    accent: 'violet',
  },
  {
    id: 'drf',
    name: 'Django REST Framework',
    category: 'Backend',
    iconKey: 'drf',
    description: 'Scalable RESTful APIs, serialization, and role-based endpoints.',
    accent: 'cyan',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    iconKey: 'nodejs',
    description: 'Server-side JavaScript runtime for APIs and backend integration.',
    accent: 'blue',
  },
  {
    id: 'expressjs',
    name: 'Express.js',
    category: 'Backend',
    iconKey: 'expressjs',
    description: 'Lightweight routing and middleware architecture for web APIs.',
    accent: 'purple',
  },

  // Databases
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Databases',
    iconKey: 'mongodb',
    description: 'Document-oriented storage for flexible application data models.',
    accent: 'cyan',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Databases',
    iconKey: 'mysql',
    description: 'Reliable relational data persistence and structured operations.',
    accent: 'blue',
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'Databases',
    iconKey: 'sqlite',
    description: 'Lightweight embedded SQL storage for rapid development workflows.',
    accent: 'violet',
  },

  // IT Support
  {
    id: 'troubleshooting',
    name: 'Hardware & Software Troubleshooting',
    category: 'IT Support',
    iconKey: 'troubleshooting',
    description: 'Diagnosing and resolving day-to-day workstation and OS issues.',
    accent: 'cyan',
  },
  {
    id: 'printer-support',
    name: 'Printer Support',
    category: 'IT Support',
    iconKey: 'printer',
    description: 'Printer setup, maintenance, queue diagnostics, and peripherals.',
    accent: 'blue',
  },
  {
    id: 'driver-installation',
    name: 'Driver Installation',
    category: 'IT Support',
    iconKey: 'driver',
    description: 'Peripheral device configuration, driver updates, and compatibility.',
    accent: 'violet',
  },
  {
    id: 'system-maintenance',
    name: 'System Maintenance',
    category: 'IT Support',
    iconKey: 'maintenance',
    description: 'Routine system health checks, updates, and operational readiness.',
    accent: 'purple',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    iconKey: 'git',
    description: 'Version control, branching workflows, and collaborative delivery.',
    accent: 'cyan',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    iconKey: 'github',
    description: 'Repository management, code collaboration, and Agile tracking.',
    accent: 'blue',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    iconKey: 'vscode',
    description: 'Primary engineering environment for debugging and full-stack work.',
    accent: 'violet',
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'Tools',
    iconKey: 'postman',
    description: 'REST API verification, endpoint testing, and payload inspection.',
    accent: 'purple',
  },

  // Concepts
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'Concepts',
    iconKey: 'api',
    description: 'Clean client-server contracts and structured data exchange.',
    accent: 'cyan',
  },
  {
    id: 'authentication',
    name: 'Authentication',
    category: 'Concepts',
    iconKey: 'auth',
    description: 'Secure identity verification and role-based access control.',
    accent: 'violet',
  },
  {
    id: 'oop',
    name: 'Object-Oriented Programming',
    category: 'Concepts',
    iconKey: 'oop',
    description: 'Modular, maintainable software design patterns and abstractions.',
    accent: 'blue',
  },
  {
    id: 'db-management',
    name: 'Database Management',
    category: 'Concepts',
    iconKey: 'dbm',
    description: 'Schema design, query optimization, and reliable data operations.',
    accent: 'purple',
  },
];
