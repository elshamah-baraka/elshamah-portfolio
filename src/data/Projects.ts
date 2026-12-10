
export const projects = [
  {
    id: 'mosel',
    number: '01',
    name: 'MOSEL',
    category: 'Marketplace platform',
    status: 'In development',
    description:
      'A web-first marketplace for discovering and accessing local business services. The platform is being developed with a focus on modular architecture, structured business logic and a foundation that can support future commerce capabilities.',
    engineering:
      'Designed around a modular monolith, with clear separation between routes, controllers, services and data access.',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
    featured: true,
  },
  

{
  id: 'storyforge',
  number: '02',
  name: 'StoryForge',
  category: 'Creator platform & media infrastructure',
  status: 'In development',
  description:
    'A creator-focused platform designed to manage the end-to-end content lifecycle, from research and ideation to scripting, media asset management and publishing. Initially conceived to power an independent digital media brand, with a longer-term vision of supporting multiple creators through a shared platform.',
  engineering:
    'Planned around modular content workflows, workspace-based architecture and hybrid media infrastructure, combining object storage for general assets with dedicated video streaming services. Designed with a future path towards multi-tenant SaaS.',
  stack: [
    'React',
    'TypeScript',
    'Node.js',
    'Express',
    'PostgreSQL',
    'Prisma',
    'Cloudflare R2',
    'Cloudflare Stream',
  ],
  featured: false,
},

] as const