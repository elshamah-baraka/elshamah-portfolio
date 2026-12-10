
export type WritingItem = {
  id: string
  number: string
  title: string
  description: string
  category: string
  icon: 'network' | 'book-open' | 'database'
  status: 'in-progress' | 'published'
  platform?: 'Medium' | 'DEV Community'
  url?: string
  publishedAt?: string
}

export const articles: WritingItem[] = [
  {
    id: 'backend-architecture',
    number: '01',
    icon: 'network',
    title: 'Backend Architecture',
    description:
      'Exploring modular application design, service boundaries, separation of concerns and the decisions behind maintainable backend systems.',
    category: 'Architecture & systems',
    status: 'in-progress',
  },
  {
    id: 'api-design',
    number: '02',
    icon: 'book-open',
    title: 'API Design & Development',
    description:
      'Thinking through REST APIs, request lifecycles, application contracts, validation and the relationship between frontend and backend systems.',
    category: 'Software engineering',
    status: 'in-progress',
  },
  {
    id: 'data-engineering',
    number: '03',
    icon: 'database',
    title: 'Data & Engineering Decisions',
    description:
      'Examining data modeling, relational databases, persistence strategies and the trade-offs involved in building reliable applications.',
    category: 'Data engineering',
    status: 'in-progress',
  },
]
