export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location?: string;
  period: string;
  track: 'Software Development' | 'IT Support & Operations';
  responsibilities: string[];
  technologies: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'nurofin',
    role: 'Full Stack Developer Intern',
    organization: 'NUROFIN',
    period: 'MAY 2026 – SEP 2026',
    track: 'Software Development',
    responsibilities: [
      'Developing full-stack applications using React, Next.js and Django.',
      'Building REST APIs, authentication and database-driven features.',
      'Collaborating using Git and Agile development practices.',
    ],
    technologies: ['React', 'Next.js', 'Django', 'REST APIs', 'Authentication', 'Git'],
  },
  {
    id: 'exposys',
    role: 'Web Developer Intern',
    organization: 'Exposys Data Labs',
    location: 'Bengaluru',
    period: 'JAN 2026 – APR 2026',
    track: 'Software Development',
    responsibilities: [
      'Developed responsive web applications using React JS, MongoDB and JavaScript.',
      'Assisted with backend integration, debugging and database operations.',
      'Improved application performance and usability.',
    ],
    technologies: ['React.js', 'JavaScript', 'MongoDB', 'Backend Integration', 'Debugging'],
  },
  {
    id: 'murdeshwar-photo-lab',
    role: 'IT Support and Technical Assistant',
    organization: 'Murdeshwar Photo Lab',
    period: 'MAY 2026 – SEP 2026',
    track: 'IT Support & Operations',
    responsibilities: [
      'Provided technical support for computers, printers and peripheral devices.',
      'Assisted with printer maintenance, driver installation and software troubleshooting.',
      'Performed basic hardware and software troubleshooting and system maintenance.',
      'Supported users in resolving day-to-day technical and software-related issues.',
    ],
    technologies: [
      'Hardware Troubleshooting',
      'Software Troubleshooting',
      'Printer Maintenance',
      'Driver Installation',
      'System Maintenance',
    ],
  },
];
