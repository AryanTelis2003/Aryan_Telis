export interface NavItem {
  id: string;
  label: string;
  code: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  positioning: string;
  heroBadge: string;
  rotatingRoles: string[];
  heroDescription: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  careerInterests: string[];
  languages: string[];
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  resumeFileName: string;
  /**
   * Optional remote form endpoint (e.g. Formspree URL configured via VITE_CONTACT_ENDPOINT).
   * Keep secrets out of frontend source code. When empty, the contact form cleanly opens
   * a pre-populated mailto draft and provides a copy-to-clipboard fallback.
   */
  contactEndpoint: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', code: '01' },
  { id: 'about', label: 'About', code: '02' },
  { id: 'skills', label: 'Skills', code: '03' },
  { id: 'projects', label: 'Projects', code: '04' },
  { id: 'experience', label: 'Experience', code: '05' },
  { id: 'education', label: 'Education', code: '06' },
  { id: 'certifications', label: 'Certifications', code: '07' },
  { id: 'contact', label: 'Contact', code: '08' },
];

export const PROFILE: ProfileData = {
  name: 'Aryan Telis',
  initials: 'AT',
  title: 'IT & Software Engineer',
  positioning:
    'Full Stack Developer | Software Development | IT Support | Technical Operations',
  heroBadge: 'SYSTEM ONLINE // DEVELOPER PROFILE',
  rotatingRoles: [
    'Full Stack Developer',
    'Software Engineer',
    'IT Professional',
    'Python Developer',
  ],
  heroDescription:
    'MCA graduate with experience in full-stack development, software engineering, IT support, troubleshooting, and technology operations.',
  aboutHeading: 'Building technology. Solving real problems.',
  aboutParagraphs: [
    'I am an MCA graduate with practical experience across full-stack software development, REST API engineering, database management, and hands-on IT support & technical operations.',
    'On the engineering side, I build responsive interfaces and backend services using Python, JavaScript, React, Next.js, Django, and relational/NoSQL databases including MySQL, MongoDB, and SQLite.',
    'On the operations side, I have hands-on experience supporting computers, printers, peripheral devices, driver installations, hardware and software troubleshooting, and day-to-day system maintenance—enabling me to contribute effectively across both software teams and institutional IT environments.',
  ],
  careerInterests: [
    'Full Stack Development',
    'Software Engineering',
    'Python Development',
    'IT Support',
    'Technical Support',
    'System Administration',
    'IT Operations',
  ],
  languages: ['English', 'Hindi', 'Kannada', 'Konkani'],
  location: 'Uttara Kannada, Karnataka, India',
  email: 'aryantls2024@gmail.com',
  linkedin: 'https://linkedin.com/in/aryan-telis-6980552a6',
  github: 'https://github.com/AryanTelis2003',
  resumeUrl: '/Aryan_resume.pdf',
  resumeFileName: 'Aryan_Telis_Resume.pdf',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
};
