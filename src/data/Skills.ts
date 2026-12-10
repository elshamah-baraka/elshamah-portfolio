
export const skillGroups = [
  {
    id: 'backend',
    number: '01',
    title: 'Backend & Systems',
    description: 'Building application logic and backend services.',
    skills: [
      'Node.js',
      'Express.js',
      'TypeScript',
      'REST API Design',
      'Authentication',
      'Modular Architecture',
    ],
  },
  {
    id: 'databases',
    number: '02',
    title: 'Data & Storage',
    description: 'Structuring, querying and managing application data.',
    skills: [
      'PostgreSQL',
      'SQL',
      'Prisma ORM',
      'Redis',
      'Data Modeling',
    ],
  },
  {
    id: 'frontend',
    number: '03',
    title: 'Frontend Development',
    description: 'Building responsive and maintainable user interfaces.',
    skills: [
      'React',
      'Next.js',
      'Vite',
      'Tailwind CSS',
    ],
  },
  {
    id: 'languages',
    number: '04',
    title: 'Programming Languages',
    description: 'Languages used across development and problem solving.',
    skills: [
      'TypeScript',
      'JavaScript',
      'Python',
    ],
  },
  {
    id: 'infrastructure',
    number: '05',
    title: 'Infrastructure & Foundations',
    description: 'Understanding the environments that support software systems.',
    skills: [
      'Linux Fundamentals',
      'Computer Networking',
      'Cloud Fundamentals',
      'Git & GitHub',
    ],
  },
  {
    id: 'additional',
    number: '06',
    title: 'Additional Technical Areas',
    description: 'Complementary areas of technical interest and exposure.',
    skills: [
      'AI Systems Evaluation',
      'IT Risk Awareness',
    ],
  },
] as const
