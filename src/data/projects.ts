export type ProjectBlueprintType = 'fintech' | 'construction' | 'executive' | 'examination';

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  detailedDescription: string;
  techStack: string[];
  stackLabel: string;
  features: string[];
  highlights: string[];
  blueprint: ProjectBlueprintType;
  accentHex: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gmdi',
    code: 'SYS-01',
    title: 'GMDI',
    subtitle: 'Global Money Decision Infrastructure',
    category: 'Financial Infrastructure Platform',
    summary:
      'A financial infrastructure platform designed to manage and orchestrate money movement workflows with scalable API integration.',
    detailedDescription:
      'Developed as a structured financial infrastructure platform focused on orchestrating end-to-end money movement workflows. Integrates core operational modules for payouts, collections, escrow management, and virtual accounts alongside scalable APIs and user-focused interfaces built for dependable financial operations.',
    techStack: [
      'Financial Workflows',
      'Scalable API Integration',
      'Escrow & Virtual Accounts',
      'User-Focused Interfaces',
    ],
    stackLabel: 'Core Architecture & Capabilities',
    features: [
      'Payouts orchestration and settlement workflows',
      'Collections tracking and reconciliation flows',
      'Escrow management for controlled fund handling',
      'Virtual accounts management',
      'End-to-end financial workflow orchestration',
      'Scalable API integration and user-focused interfaces',
    ],
    highlights: [
      'Orchestrates multi-stage money movement workflows cleanly in one platform.',
      'Pairs scalable backend API integration with intuitive interfaces for operational clarity.',
    ],
    blueprint: 'fintech',
    accentHex: '#22D3EE',
  },
  {
    id: 'buildtrack',
    code: 'SYS-02',
    title: 'BuildTrack',
    subtitle: 'Construction Management Platform',
    category: 'Operations & Resource Platform',
    summary:
      'A construction management platform engineered to streamline project operations and coordinate materials, labour, and equipment.',
    detailedDescription:
      'Built to centralize construction site operations and multi-project resource tracking. Coordinates core operational inputs—materials, labour, and equipment—within unified project tracking workflows designed to improve day-to-day operational efficiency across active construction sites.',
    techStack: [
      'Project Tracking',
      'Resource Management',
      'Material & Labour Ops',
      'Operational Workflows',
    ],
    stackLabel: 'Core Architecture & Capabilities',
    features: [
      'Real-time project operations tracking',
      'Material inventory and allocation management',
      'Labour coordination and workforce tracking',
      'Equipment utilization and asset tracking',
      'Unified resource visibility across construction projects',
      'Streamlined operational workflow management',
    ],
    highlights: [
      'Brings materials, labour, and equipment management into a single tracking framework.',
      'Reduces operational friction by aligning site resources with project milestones.',
    ],
    blueprint: 'construction',
    accentHex: '#60A5FA',
  },
  {
    id: 'chief-of-staff',
    code: 'SYS-03',
    title: 'Chief of Staff',
    subtitle: 'Executive Operations Platform',
    category: 'Workspace & Productivity System',
    summary:
      'An integrated executive operations platform combining tasks, meetings, team chat, planning, calendars, and document storage.',
    detailedDescription:
      'Designed as an all-in-one executive workspace to streamline organizational planning, communication, and execution. Brings together task tracking, meeting coordination, real-time chat, calendars, user management, and centralized document storage into a cohesive productivity workflow.',
    techStack: [
      'Workspace Architecture',
      'User Management',
      'Document Storage',
      'Productivity Workflows',
    ],
    stackLabel: 'Core Architecture & Capabilities',
    features: [
      'Unified task management and execution tracking',
      'Meeting scheduling and calendar synchronization',
      'Integrated team communication and chat',
      'Strategic planning workflows',
      'User management and access organization',
      'Centralized document storage for team collaboration',
    ],
    highlights: [
      'Consolidates fragmented executive planning, meetings, and messaging into one workspace.',
      'Supports structured team collaboration through centralized document storage and user management.',
    ],
    blueprint: 'executive',
    accentHex: '#8B5CF6',
  },
  {
    id: 'digital-exam-system',
    code: 'SYS-04',
    title: 'Digital Examination Evaluation System',
    subtitle: 'Role-Based Online Examination Platform',
    category: 'Assessment & Analytics Platform',
    summary:
      'A role-based online examination platform built with React.js and Django REST Framework to automate exams, evaluation, and analytics.',
    detailedDescription:
      'Built a full-stack, role-based online examination and evaluation platform using React.js and Django REST Framework. Automates examination lifecycle workflows including role-segregated access, exam administration, automated answer evaluation, result generation, and performance analytics.',
    techStack: [
      'React.js',
      'Django REST Framework',
      'REST APIs',
      'Role-Based Access Control',
    ],
    stackLabel: 'Verified Technology Stack',
    features: [
      'Role-based access control across user roles',
      'Structured online exam management',
      'Automated examination evaluation',
      'Instant result generation workflows',
      'Performance analytics reporting',
    ],
    highlights: [
      'Eliminates manual grading overhead with automated evaluation and result generation.',
      'Combines a responsive React.js interface with a secure Django REST Framework API backend.',
    ],
    blueprint: 'examination',
    accentHex: '#A855F7',
  },
];
