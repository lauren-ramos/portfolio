export interface Project {
  image?: string
  tags: string[]
  title: string
  description: { pt: string; en: string; es: string }
  demoUrl?: string
  replicaUrl?: string
  gallery?: string[]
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
    featured: false,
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
    featured: false,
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
    featured: false,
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
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Leaflet', 'Web Push'],
    title: 'ERP de Locação de Equipamentos',
    image: '/prints/erp/01-painel.jpg',
    gallery: ['/prints/erp/01-painel.jpg', '/prints/erp/02-equipamentos.jpg', '/prints/erp/03-manutencao.jpg', '/prints/erp/04-suprimentos.jpg', '/prints/erp/05-financeiro.jpg', '/prints/erp/06-aprovacoes.jpg'],
    description: {
      pt: 'ERP para locação de equipamentos: clientes, propostas e contratos, frota e ferramentas, cotações, ordens de compra, financeiro e aprovações.',
      en: 'Equipment rental ERP: customers, proposals and contracts, fleet and tools, quotes, purchase orders, finance and approvals.',
      es: 'ERP de alquiler de equipos: clientes, propuestas y contratos, flota y herramientas, cotizaciones, órdenes de compra, finanzas y aprobaciones.',
    },
    category: 'complete',
    featured: true,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'React Flow'],
    title: 'Gestão de Postos de Trabalho',
    image: '/prints/postos/01-cargos.jpg',
    gallery: ['/prints/postos/01-cargos.jpg', '/prints/postos/02-organograma.jpg'],
    description: {
      pt: 'Plataforma de gestão de postos, vagas e colaboradores, com controle de permissões e exportação em PDF e Excel.',
      en: 'Platform to manage workstations, openings and employees, with permission control and PDF and Excel export.',
      es: 'Plataforma de gestión de puestos, vacantes y colaboradores, con control de permisos y exportación a PDF y Excel.',
    },
    category: 'complete',
    featured: true,
  },
  {
    tags: ['React', 'Vite', 'Supabase', 'dnd-kit', 'ExcelJS'],
    title: 'Programação Industrial',
    replicaUrl: '/demos/programacao-industrial/index.html',
    image: '/prints/capas/programacao-industrial.jpg',
    description: {
      pt: 'Programação de produção por setor, com quadros de arrastar e soltar, metas diárias, justificativas e plano de corte de aço.',
      en: 'Production scheduling by sector, with drag-and-drop boards, daily targets, delay justifications and steel cutting plans.',
      es: 'Programación de producción por sector, con tableros de arrastrar y soltar, metas diarias, justificaciones y plan de corte de acero.',
    },
    category: 'complete',
    featured: true,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Leaflet', 'FullCalendar'],
    title: 'Gestão de Frota e Ativos',
    replicaUrl: '/demos/frota/index.html',
    image: '/prints/capas/frota.jpg',
    description: {
      pt: 'Gestão de frota e obras: agenda de atividades, vistorias com fotos e assinatura, manutenção, rastreamento em mapa e relatórios.',
      en: 'Fleet and site management: activity calendar, inspections with photos and signature, maintenance, map tracking and reports.',
      es: 'Gestión de flota y obras: agenda de actividades, inspecciones con fotos y firma, mantenimiento, rastreo en mapa e informes.',
    },
    category: 'complete',
    featured: true,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'ECharts', 'jsPDF'],
    title: 'RDO — Relatório Diário de Obra',
    replicaUrl: '/demos/rdo/index.html',
    image: '/prints/capas/rdo.jpg',
    description: {
      pt: 'Registro diário de obra com equipe, atividades e clima, assinatura digital, fluxo de aprovação, indicadores e geração de PDF.',
      en: 'Daily construction log with crew, activities and weather, digital signature, approval flow, indicators and PDF generation.',
      es: 'Registro diario de obra con equipo, actividades y clima, firma digital, flujo de aprobación, indicadores y generación de PDF.',
    },
    category: 'complete',
    featured: true,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Recharts'],
    title: 'Gestão de Não Conformidades',
    description: {
      pt: 'Abertura e acompanhamento de não conformidades, com indicadores, gestão de usuários e relatório mensal por e-mail.',
      en: 'Non-conformity reporting and tracking, with indicators, user management and a monthly email report.',
      es: 'Registro y seguimiento de no conformidades, con indicadores, gestión de usuarios e informe mensual por correo.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Recharts', 'pdf-lib'],
    title: 'Sistema de Compras e Suprimentos',
    description: {
      pt: 'Solicitações, cotações, pedidos, notas fiscais, estoque e faturas em um só sistema, com painéis e relatórios.',
      en: 'Requests, quotes, orders, invoices, inventory and billing in one system, with dashboards and reports.',
      es: 'Solicitudes, cotizaciones, pedidos, facturas e inventario en un solo sistema, con paneles e informes.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Next.js', 'API Sienge', 'Vercel Blob'],
    title: 'Painel de Compras',
    description: {
      pt: 'Acompanhamento das compras de obras, da solicitação à entrega, com dados integrados ao ERP Sienge.',
      en: 'Tracking of construction purchases from request to delivery, with data from the Sienge ERP.',
      es: 'Seguimiento de compras de obra desde la solicitud hasta la entrega, con datos del ERP Sienge.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'API Sienge', 'Puppeteer'],
    title: 'Controle de Medições',
    description: {
      pt: 'Controle de medições integrado a ordens de compra, com cálculo de valor medido, saldo e percentual medido.',
      en: 'Contract measurement control integrated with purchase orders, calculating measured value, balance and percentage.',
      es: 'Control de mediciones integrado con órdenes de compra, con valor medido, saldo y porcentaje medido.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'ExcelJS'],
    title: 'BI de Orçamento de Obras',
    description: {
      pt: 'Painel de gestão orçamentária com visão de orçado, comprometido e realizado por obra.',
      en: 'Budget management dashboard showing budgeted, committed and actual costs per project.',
      es: 'Panel de gestión presupuestaria con lo presupuestado, comprometido y ejecutado por obra.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Python', 'JavaScript', 'Clerk', 'Vercel'],
    title: 'Controle de Contratos',
    description: {
      pt: 'Painel de acompanhamento de contratos com visões de controle e operação, anotações e login.',
      en: 'Contract tracking dashboard with control and operator views, notes and sign-in.',
      es: 'Panel de seguimiento de contratos con vistas de control y operación, notas e inicio de sesión.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Node.js', 'Express', 'Claude API', 'DOCX'],
    title: 'Preenchimento de Contratos com IA',
    description: {
      pt: 'Lê uma minuta em Word, transforma os trechos em branco em campos e usa IA para preenchê-los a partir de documentos anexados.',
      en: 'Reads a Word draft, turns blanks into fields and uses AI to fill them from attached documents.',
      es: 'Lee un borrador en Word, convierte los espacios en blanco en campos y los completa con IA a partir de documentos adjuntos.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    title: 'Propostas Comerciais e CRM',
    description: {
      pt: 'Geração de propostas comerciais e CRM com etapas de negócios, atividades, documentos e avisos por e-mail.',
      en: 'Commercial proposal generator and CRM with deal stages, activities, documents and email alerts.',
      es: 'Generación de propuestas comerciales y CRM con etapas de negocios, actividades, documentos y avisos por correo.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'XML Signing'],
    title: 'Notas Fiscais de Remessa',
    description: {
      pt: 'Emissão e gestão de notas fiscais de remessa, com assinatura de XML, código de barras e PDF.',
      en: 'Issuing and management of shipment invoices, with XML signing, barcodes and PDF.',
      es: 'Emisión y gestión de facturas de remisión, con firma XML, código de barras y PDF.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['React', 'Express', 'Supabase', 'Clerk'],
    title: 'Controle de EPI',
    description: {
      pt: 'Controle de entrega de equipamentos de proteção individual, com termo, assinatura eletrônica e fichas.',
      en: 'Personal protective equipment delivery control, with consent term, electronic signature and records.',
      es: 'Control de entrega de equipos de protección personal, con término, firma electrónica y fichas.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Expo', 'React Native', 'Supabase', 'Clerk'],
    title: 'App de RH',
    description: {
      pt: 'App para tablet e celular que reúne avaliação de desempenho e controle de EPI, com API para integração com o sistema de RH.',
      en: 'Tablet and phone app combining performance reviews and protective equipment control, with an API for HR system integration.',
      es: 'App para tablet y celular con evaluación de desempeño y control de EPP, con API para integrar con el sistema de RR. HH.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Kotlin', 'Android', 'Supabase'],
    title: 'Ponto com Reconhecimento Facial',
    description: {
      pt: 'App Android em modo quiosque para registro de ponto por reconhecimento facial, offline e com sincronização quando há rede.',
      en: 'Kiosk-mode Android app for time clocking with face recognition, working offline and syncing when online.',
      es: 'App Android en modo quiosco para fichaje con reconocimiento facial, offline y con sincronización al haber red.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Clerk', 'dnd-kit'],
    title: 'Planner de Tarefas Multiempresa',
    description: {
      pt: 'Quadros de tarefas compartilhados entre empresas, privados por participação, com arrastar e soltar e gráficos.',
      en: 'Task boards shared across companies, private by membership, with drag and drop and charts.',
      es: 'Tableros de tareas compartidos entre empresas, privados por membresía, con arrastrar y soltar y gráficos.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['React', 'Vite', 'Supabase', 'Clerk', 'Recharts'],
    title: 'Reunião de Prazos',
    description: {
      pt: 'Painel para acompanhamento de prazos em reuniões, com gráficos e dados de planilhas.',
      en: 'Dashboard to follow deadlines in meetings, with charts and spreadsheet data.',
      es: 'Panel para seguimiento de plazos en reuniones, con gráficos y datos de planillas.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['React', 'TypeScript', 'Vite', 'Supabase'],
    title: 'Liberações para a Qualidade',
    description: {
      pt: 'Controle de liberações para a equipe de qualidade.',
      en: 'Control of releases to the quality team.',
      es: 'Control de liberaciones para el equipo de calidad.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['JavaScript', 'Three.js', 'Vite', 'API Plannix'],
    title: 'CargoFlow 3D',
    replicaUrl: '/demos/cargoflow/index.html',
    image: '/prints/capas/cargoflow.jpg',
    description: {
      pt: 'Planejador de cargas 3D para peças pré-moldadas, das obras até a montagem da carga no caminhão.',
      en: '3D load planner for precast parts, from project data to arranging the truck load.',
      es: 'Planificador de cargas 3D para piezas prefabricadas, desde las obras hasta el armado de la carga en el camión.',
    },
    category: 'complete',
    featured: true,
  },
  {
    tags: ['Python', 'AutoLISP', 'ZWCAD', 'API Plannix'],
    title: 'Automação de Armaduras (CAD)',
    description: {
      pt: 'Ferramentas que automatizam o detalhamento de armaduras no CAD e o cadastro em lote a partir de pranchas em PDF.',
      en: 'Tools that automate rebar detailing in CAD and batch registration from PDF drawings.',
      es: 'Herramientas que automatizan el detallado de armaduras en CAD y el registro por lotes desde planos en PDF.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Python', 'JavaScript', 'API Plannix'],
    title: 'Plano de Corte de Aço',
    description: {
      pt: 'Gera listas de corte de barras e bobinas de aço a partir das posições das peças.',
      en: 'Generates cutting lists for steel bars and coils from part positions.',
      es: 'Genera listas de corte de barras y bobinas de acero a partir de las posiciones de las piezas.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Python', 'SQLite', 'API Sienge'],
    title: 'Controle de Estoque de Aço',
    description: {
      pt: 'Controle de aço com importação de notas fiscais em PDF e sincronização com sistemas de gestão.',
      en: 'Steel inventory control with PDF invoice import and sync with management systems.',
      es: 'Control de acero con importación de facturas en PDF y sincronización con sistemas de gestión.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Node.js', 'IA', 'API Plannix', 'Vercel Blob'],
    title: 'Assistente Industrial com IA',
    description: {
      pt: 'Chat com IA que responde perguntas sobre a produção usando dados vindos das APIs dos sistemas.',
      en: 'AI chat that answers production questions using data from system APIs.',
      es: 'Chat con IA que responde preguntas de producción con datos de las API de los sistemas.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['JavaScript', 'HTML', 'CSS', 'Supabase'],
    title: 'Agenda de Topografia',
    description: {
      pt: 'Agenda e reservas de topografia, com área administrativa.',
      en: 'Surveying schedule and bookings, with an admin area.',
      es: 'Agenda y reservas de topografía, con área administrativa.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['JavaScript', 'Serverless', 'ExcelJS', 'Resend'],
    title: 'Solicitação de Orçamento',
    description: {
      pt: 'Formulário de orçamento que envia PDF e Excel por e-mail e armazena os dados para indicadores.',
      en: 'Quote request form that emails PDF and Excel files and stores data for indicators.',
      es: 'Formulario de presupuesto que envía PDF y Excel por correo y guarda los datos para indicadores.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Clerk', 'Framer Motion'],
    title: 'Portal Corporativo de Sistemas',
    description: {
      pt: 'Portal único de acesso aos sistemas da empresa, com login e área de administração.',
      en: 'Single access portal for company systems, with sign-in and an admin area.',
      es: 'Portal único de acceso a los sistemas de la empresa, con login y área de administración.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Vercel'],
    title: 'Indicadores de Uso de Sistemas',
    description: {
      pt: 'Painel que acompanha o uso dos sistemas publicados, com resumo semanal.',
      en: 'Dashboard tracking usage of deployed systems, with a weekly summary.',
      es: 'Panel que sigue el uso de los sistemas publicados, con resumen semanal.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Node.js', 'API Sienge', 'ExcelJS'],
    title: 'Padronização de Insumos',
    description: {
      pt: 'Sincroniza o cadastro de insumos do ERP, verifica a qualidade e padroniza os dados, com exportação em Excel.',
      en: 'Syncs the ERP supply catalog, checks data quality and standardizes records, with Excel export.',
      es: 'Sincroniza el catálogo de insumos del ERP, revisa la calidad y estandariza los datos, con exportación a Excel.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'Supabase'],
    title: 'Vistorias e Checklists',
    description: {
      pt: 'Checklists de vistoria com fotos e assinatura na tela.',
      en: 'Inspection checklists with photos and on-screen signature.',
      es: 'Checklists de inspección con fotos y firma en pantalla.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
    title: 'Catálogo de Desenhos 3D',
    description: {
      pt: 'Catálogo de desenhos com visualizador 3D no navegador.',
      en: 'Drawing catalog with an in-browser 3D viewer.',
      es: 'Catálogo de planos con visor 3D en el navegador.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['React', 'Vite', 'React Router', 'Material UI'],
    title: 'Sites Institucionais',
    description: {
      pt: 'Sites institucionais para empresas de engenharia e pré-fabricados, com apresentação de obras e serviços.',
      en: 'Corporate websites for engineering and precast companies, showcasing projects and services.',
      es: 'Sitios institucionales para empresas de ingeniería y prefabricados, con obras y servicios.',
    },
    category: 'small',
    featured: false,
  },
  {
    tags: ['Next.js', 'TypeScript', 'IA', 'PWA'],
    title: 'Trilha — Plano de Estudos',
    description: {
      pt: 'Plano de estudos para concursos, com gerador de cronograma, cadernos, flashcards com repetição espaçada, gamificação e uso offline.',
      en: 'Exam study planner with schedule generator, notebooks, spaced-repetition flashcards, gamification and offline use.',
      es: 'Plan de estudios para oposiciones, con generador de cronograma, cuadernos, flashcards con repetición espaciada, gamificación y uso offline.',
    },
    category: 'complete',
    featured: false,
  },
  {
    tags: ['React', 'TypeScript', 'Supabase', 'Dexie', 'PWA'],
    title: 'Meu Treino',
    description: {
      pt: 'App de treinos com planejamento semanal, biblioteca de exercícios, cronômetro, histórico de cargas e funcionamento offline.',
      en: 'Workout app with weekly planning, exercise library, timer, load history and offline support.',
      es: 'App de entrenamiento con plan semanal, biblioteca de ejercicios, cronómetro, historial de cargas y uso offline.',
    },
    category: 'complete',
    featured: false,
  },
]

// maiores sistemas, na ordem em que aparecem em destaque
const featuredOrder = [
  'Gestão de Postos de Trabalho',
  'ERP de Locação de Equipamentos',
  'Gestão de Frota e Ativos',
  'Programação Industrial',
  'RDO — Relatório Diário de Obra',
  'CargoFlow 3D',
]

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => featuredOrder.indexOf(a.title) - featuredOrder.indexOf(b.title))
