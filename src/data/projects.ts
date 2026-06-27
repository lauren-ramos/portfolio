export interface Project {
  image?: string
  tags: string[]
  title: string
  description: { pt: string; en: string; es: string }
  siteUrl?: string
  repoUrl?: string
  category: 'complete' | 'small'
  featured: boolean
}

export const projects: Project[] = [
  {
    tags: ['React', 'TypeScript', 'Supabase', 'Vercel'],
    title: 'Projeto exemplo 1',
    description: {
      pt: 'Descrição breve do projeto e o problema que ele resolve',
      en: 'Brief description of the project and the problem it solves',
      es: 'Breve descripción del proyecto y el problema que resuelve',
    },
    siteUrl: '#',
    repoUrl: '#',
    category: 'complete',
    featured: true,
  },
  {
    tags: ['React', 'Node.js', 'PostgreSQL'],
    title: 'Projeto exemplo 2',
    description: {
      pt: 'Aplicação full stack com autenticação e banco de dados relacional',
      en: 'Full stack application with authentication and relational database',
      es: 'Aplicación full stack con autenticación y base de datos relacional',
    },
    siteUrl: '#',
    category: 'complete',
    featured: true,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Vercel'],
    title: 'Projeto exemplo 3',
    description: {
      pt: 'Landing page com deploy automatizado na Vercel',
      en: 'Landing page with automated deploy on Vercel',
      es: 'Landing page con deploy automatizado en Vercel',
    },
    siteUrl: '#',
    category: 'complete',
    featured: true,
  },
  {
    tags: ['React', 'CSS'],
    title: 'Projeto exemplo 4',
    description: {
      pt: 'Componente de UI reutilizável com animações',
      en: 'Reusable UI component with animations',
      es: 'Componente UI reutilizable con animaciones',
    },
    repoUrl: '#',
    category: 'complete',
    featured: false,
  },
  {
    tags: ['TypeScript', 'Node.js'],
    title: 'Pequeno projeto 1',
    description: {
      pt: 'Script de automação para tarefas repetitivas',
      en: 'Automation script for repetitive tasks',
      es: 'Script de automatización para tareas repetitivas',
    },
    repoUrl: '#',
    category: 'small',
    featured: false,
  },
  {
    tags: ['HTML', 'CSS'],
    title: 'Pequeno projeto 2',
    description: {
      pt: 'Experimentos com CSS moderno e animações',
      en: 'Experiments with modern CSS and animations',
      es: 'Experimentos con CSS moderno y animaciones',
    },
    siteUrl: '#',
    category: 'small',
    featured: false,
  },
  {
    tags: ['JavaScript'],
    title: 'Pequeno projeto 3',
    description: {
      pt: 'Utilitário JavaScript para manipulação de datas',
      en: 'JavaScript utility for date manipulation',
      es: 'Utilidad JavaScript para manipulación de fechas',
    },
    repoUrl: '#',
    category: 'small',
    featured: false,
  },
]
