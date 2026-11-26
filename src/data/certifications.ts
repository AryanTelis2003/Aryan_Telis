export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: 'Programming' | 'Cybersecurity' | 'AI & ML' | 'Leadership';
  code: string;
}

export interface LeadershipItem {
  id: string;
  title: string;
  context: string;
  code: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'python-beasant',
    title: 'Python',
    issuer: 'Beasant Technologies',
    domain: 'Programming',
    code: 'CERT-01',
  },
  {
    id: 'python-infosys',
    title: 'Python Foundation',
    issuer: 'Infosys Springboard',
    domain: 'Programming',
    code: 'CERT-02',
  },
  {
    id: 'nptel-cybersecurity',
    title: 'Cyber Security and Privacy',
    issuer: 'NPTEL',
    domain: 'Cybersecurity',
    code: 'CERT-03',
  },
  {
    id: 'nptel-social-media-privacy',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL',
    domain: 'Cybersecurity',
    code: 'CERT-04',
  },
  {
    id: 'nasscom-aiml',
    title: 'AI and ML',
    issuer: 'NASSCOM',
    domain: 'AI & ML',
    code: 'CERT-05',
  },
  {
    id: 'nss-leadership',
    title: 'NSS Leadership Certificate',
    issuer: 'National Service Scheme (NSS)',
    domain: 'Leadership',
    code: 'CERT-06',
  },
];

export const LEADERSHIP_ACTIVITIES: LeadershipItem[] = [
  {
    id: 'class-rep',
    title: 'Class Representative, MCA Batch, AIMIT',
    context: 'Academic coordination and student-faculty communication',
    code: 'ACT-01',
  },
  {
    id: 'nss-training',
    title: 'University Level NSS Leadership Training',
    context: 'Leadership, team coordination, and community engagement',
    code: 'ACT-02',
  },
  {
    id: 'research-paper',
    title: 'Presented Research Paper Work',
    context: 'Technical research communication and academic presentation',
    code: 'ACT-03',
  },
  {
    id: 'college-events',
    title: 'College Event Team Participation',
    context: 'Collaborative event execution and institutional teamwork',
    code: 'ACT-04',
  },
];
