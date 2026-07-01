export interface Project {
  image?: string
  tags: string[]
  title: string
  description: { pt: string; en: string; es: string }
  demoUrl?: string
  siteUrl?: string
  repoUrl?: string
  category: 'complete' | 'small'
  featured: boolean
}

export const projects: Project[] = [
  {
    image: '/obrabot.png',
    tags: ['Next.js 14', 'TypeScript', 'Groq AI', 'Supabase', 'Prisma'],
    title: 'ObraBot',
    description: {
      pt: 'Gestão de obras com IA (Groq): acompanhamento de etapas, previsão de conclusão, análise automática por IA e exportação de relatórios PDF.',
      en: 'Construction management with AI (Groq): stage tracking, completion forecasting, automatic AI analysis and PDF report export.',
      es: 'Gestión de obras con IA (Groq): seguimiento de etapas, previsión de finalización, análisis automático por IA y exportación de PDF.',
    },
    siteUrl: 'https://obrabot-demo.vercel.app/',
    repoUrl: 'https://github.com/lauren-ramos/obrabot',
    category: 'complete',
    featured: true,
  },
  {
    image: '/analise-curriculo.png',
    tags: ['Next.js 16', 'TypeScript', 'Prisma', 'IA', 'Supabase'],
    title: 'Análise de Currículo com IA',
    description: {
      pt: 'Sistema de recrutamento com matching candidatos × vagas por IA, parsing de PDF/Word, scoring de compatibilidade e verificação jurídica.',
      en: 'Recruitment system with AI-powered candidate × job matching, PDF/Word parsing, compatibility scoring and legal verification.',
      es: 'Sistema de reclutamiento con matching candidatos × vacantes por IA, parsing de PDF/Word, puntuación de compatibilidad y verificación jurídica.',
    },
    siteUrl: 'https://analise-de-curriculo-demo.vercel.app/',
    repoUrl: 'https://github.com/lauren-ramos/analise-curriculo',
    category: 'complete',
    featured: true,
  },
  {
    image: '/relatorio-semanal.png',
    tags: ['Next.js 14', 'TypeScript', 'Supabase', 'Recharts', 'Zustand'],
    title: 'War Room — Relatórios Semanais',
    description: {
      pt: 'Dashboard consolidado de PCP, Logística e Obras com navegação semanal, métricas em tempo real e RLS de segurança no Supabase.',
      en: 'Consolidated PCP, Logistics and Construction dashboard with weekly navigation, real-time metrics and Supabase RLS security.',
      es: 'Dashboard consolidado de PCP, Logística y Obras con navegación semanal, métricas en tiempo real y seguridad RLS en Supabase.',
    },
    siteUrl: 'https://relatorios-semanais-demo.vercel.app/',
    repoUrl: 'https://github.com/lauren-ramos/relat-rios-semanais',
    category: 'small',
    featured: true,
  },
  {
    image: '/rdf.png',
    tags: ['React 19', 'Vite', 'Node.js', 'Supabase'],
    title: 'RDF — Diário de Fábrica',
    description: {
      pt: 'Dashboard de acompanhamento de produção fabril com eficácia por setor, comparativo planejado vs realizado e registros diários de ordens.',
      en: 'Factory production tracking dashboard with sector efficiency, planned vs actual comparison and daily order records.',
      es: 'Dashboard de seguimiento de producción fabril con eficacia por sector, comparativo planificado vs real y registros diarios de órdenes.',
    },
    siteUrl: 'https://rdf-demo.vercel.app/dashboard',
    repoUrl: 'https://github.com/lauren-ramos/RDF',
    category: 'complete',
    featured: false,
  },
  {
    image: '/planejamento.png',
    tags: ['Next.js 16', 'TypeScript', 'Shadcn/ui', 'PostgreSQL', 'Recharts'],
    title: 'Planejamento de Produção',
    description: {
      pt: 'Dashboard PCP com programação mensal por obra, análise de tipologias, visualização de metas e sincronização com Plannix API.',
      en: 'PCP dashboard with monthly scheduling by project, typology analysis, goal visualization and Plannix API synchronization.',
      es: 'Dashboard PCP con programación mensual por obra, análisis de tipologías, visualización de metas y sincronización con Plannix API.',
    },
    siteUrl: 'https://planejamento-de-producao-demo.vercel.app/obras',
    repoUrl: 'https://github.com/lauren-ramos/planejamento-de-producao',
    category: 'complete',
    featured: false,
  },
  {
    image: '/checklist.png',
    tags: ['React 19', 'Vite', 'Node.js', 'PostgreSQL', 'Vercel'],
    title: 'Checklist de Alojamento',
    description: {
      pt: 'Formulário de vistoria e conformidade de alojamentos de trabalhadores com geração de PDF, autenticação e armazenamento em PostgreSQL.',
      en: 'Worker accommodation inspection and compliance form with PDF generation, authentication and PostgreSQL storage.',
      es: 'Formulario de inspección y conformidad de alojamientos de trabajadores con generación de PDF, autenticación y PostgreSQL.',
    },
    siteUrl: 'https://checklist-alojamento-frandolozo-dem.vercel.app/',
    repoUrl: 'https://github.com/lauren-ramos/checklist-alojamento-frandolozo',
    category: 'small',
    featured: false,
  },
  {
    image: '/relatorio-desempenho.png',
    tags: ['React 18', 'Vite', 'PostgreSQL', 'Neon'],
    title: 'Relatório de Desempenho',
    description: {
      pt: 'Avaliação de funcionários com scoring multidimensional (assiduidade, produtividade, atitude), destaque do funcionário do mês e dashboards.',
      en: 'Employee evaluation with multidimensional scoring (attendance, productivity, attitude), employee of the month highlight and dashboards.',
      es: 'Evaluación de empleados con puntuación multidimensional, destaque del empleado del mes y dashboards.',
    },
    siteUrl: 'https://relatorio-de-desempenho-demo.vercel.app/',
    repoUrl: 'https://github.com/lauren-ramos/relatorio-de-desempenho',
    category: 'complete',
    featured: false,
  },
  {
    tags: ['React 18', 'Vite', 'Supabase', 'jsPDF', 'Resend'],
    title: 'Segurança do Trabalho',
    description: {
      pt: 'Registro e gestão de incidentes de trabalho por setor com geração de relatório PDF, envio de e-mail via Resend e histórico no Supabase.',
      en: 'Workplace incident registration and management with PDF report generation, email sending via Resend and Supabase history.',
      es: 'Registro y gestión de incidentes laborales con generación de PDF, envío de correo vía Resend e historial en Supabase.',
    },
    siteUrl: 'https://seguranca-do-trabalho-demo.vercel.app/',
    repoUrl: 'https://github.com/lauren-ramos/seguranca-do-trabalho',
    category: 'small',
    featured: false,
  },
  /** {
    tags: ['Expo', 'React Native', 'TypeScript', 'Supabase'],
    title: 'Gestão de Estoque',
    description: {
      pt: 'App mobile cross-platform (Android/iOS/Web) para controle de inventário offline-first com movimentações, alertas e integração Sienge API.',
      en: 'Cross-platform mobile app (Android/iOS/Web) for offline-first inventory control with movements, alerts and Sienge API integration.',
      es: 'App móvil cross-platform (Android/iOS/Web) para control de inventario offline-first con movimientos, alertas e integración Sienge API.',
    },
    siteUrl: '#',
    repoUrl: 'https://github.com/lauren-ramos/relat-rios-semanais',
    category: 'complete',
    featured: false,
  },
  **/
  {
    tags: ['Node.js', 'WAHA API', 'Supabase'],
    title: 'ChatBot WhatsApp — Produção',
    description: {
      pt: 'Bot de WhatsApp para consultas de volume de produção por setor e data, com relatórios programado vs realizado e sync automático via Supabase.',
      en: 'WhatsApp bot for production volume queries by sector and date, with planned vs actual reports and automatic Supabase sync.',
      es: 'Bot de WhatsApp para consultas de volumen de producción por sector y fecha, con informes programado vs real y sync automático.',
    },
    repoUrl: 'https://github.com/lauren-ramos/chatbot',
    category: 'small',
    featured: false,
  },
]
