export interface EducationItem {
  id: string;
  degree: string;
  shortCode: string;
  institution: string;
  metricLabel: string;
  metricValue: string;
  focusAreas: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    shortCode: 'MCA',
    institution: 'St. Aloysius (Deemed to be University), Mangalore',
    metricLabel: 'SGPA',
    metricValue: '9.2',
    focusAreas: [
      'Full Stack Software Engineering',
      'Database Management & REST APIs',
      'System & Technology Operations',
    ],
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    shortCode: 'BCA',
    institution: 'RNS First Grade College, Murdeshwar',
    metricLabel: 'CGPA',
    metricValue: '8.16',
    focusAreas: [
      'Programming Foundations',
      'Web Technologies & Databases',
      'Computer Systems & Applications',
    ],
  },
];
