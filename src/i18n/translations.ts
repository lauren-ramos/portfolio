export type Lang = 'pt' | 'en' | 'es'

const pt = {
  nav: {
    home: '#inicio',
    projects: '#projetos',
    skills: '#habilidades',
    about: '#sobre mim',
    contacts: '#contatos',
  },
  hero: {
    desc: 'Desenvolvendo aplicações web completas, do banco de dados à interface, utilizando React, TypeScript, JavaScript, Supabase e Vercel.',
    cta: 'Entre em contato',
    badge: 'Atualmente desenvolvendo aplicações Full Stack',
  },
  projects: {
    sectionTitle: '#projetos',
    seeAll: 'ver tudo',
    site: 'Site',
    repo: 'Repositório',
    demo: 'Demo',
    replica: 'Testar réplica',
    replicaNote: 'réplica com dados fictícios',
    fullscreen: 'tela cheia',
    close: 'Fechar',
    screens: 'Ver telas',
    screensNote: 'telas com dados fictícios',
    previous: 'Anterior',
    next: 'Próxima',
    pageTitle: '/Projetos',
    pageSubtitle: 'Lista dos meus projetos',
    completeApps: '#aplicações completas',
    smallProjects: '#pequenos projetos',
  },
  skills: {
    sectionTitle: '#habilidades',
    categories: {
      languages: 'Idiomas',
      databases: 'Banco de dados',
      devLanguages: 'Linguagens',
      tools: 'Ferramentas',
      frameworks: 'Frameworks',
    },
    spokenLanguages: ['português — nativo', 'inglês — avançado', 'espanhol — intermediário'],
  },
  about: {
    sectionTitle: '#sobre mim',
    experiences: [
      {
        period: 'Mai 2026 — Atual',
        role: 'Auxiliar de TI',
        company: 'Pré Infra Pré Fabricados',
        bullets: [
          'Desenvolvimento de aplicações web utilizando React, TypeScript e JavaScript',
          'Implementação de funcionalidades no front-end e back-end',
          'Utilização de Supabase para autenticação, banco de dados e integração entre aplicação e API',
          'Deploy, monitoramento e gerenciamento de aplicações no Vercel',
        ],
      },
      {
        period: 'Abr 2026 — Abr 2026',
        role: 'Estagiária de TI',
        company: 'Pré Infra Pré Fabricados',
        bullets: [
          'Desenvolvimento e manutenção de aplicações web',
          'Criação e implementação de novas funcionalidades',
          'Suporte na integração entre front-end, back-end e banco de dados',
          'Testes, validação e correção de erros para garantir a qualidade das aplicações',
        ],
      },
      {
        period: 'Mai 2025 — Abr 2026',
        role: 'Jovem aprendiz',
        company: 'SupergasBras',
        bullets: [
          'Suporte ao setor financeiro com organização e controle de planilhas',
          'Auxílio no lançamento e conferência de notas fiscais',
          'Organização e digitalização de documentos',
          'Cadastro e atualização de dados de clientes',
        ],
      },
    ],
    bio: [
      "Olá! Meu nome é Lauren D'Oliveira Ramos e sou estudante de Ciência da Computação e Desenvolvedora Full Stack.",
      'Atualmente desenvolvo aplicações web completas, participando de todas as etapas do desenvolvimento, desde a modelagem do banco de dados e criação das regras de negócio até a construção de interfaces modernas e responsivas.',
      'Trabalho diariamente com React, TypeScript, JavaScript, Supabase e Vercel, desenvolvendo funcionalidades, integrações, autenticação de usuários, APIs, banco de dados e deploy das aplicações.',
      'Estou sempre buscando aprender novas tecnologias e boas práticas para criar sistemas escaláveis, performáticos e com uma excelente experiência para o usuário.',
    ],
  },
  contacts: {
    sectionTitle: '#contatos',
    intro: 'Estou disponível para novas oportunidades, projetos freelance ou apenas para trocar uma ideia sobre tecnologia.',
    cardTitle: 'Me envie uma mensagem',
    phone: 'Meu telefone',
  },
  footer: {
    role: 'Estudante de CC e Desenvolvedora Full Stack',
    socialLabel: 'Redes Sociais',
    copy: '© Copyright 2026. Feito por Lauren',
  },
}

const en: typeof pt = {
  nav: {
    home: '#home',
    projects: '#projects',
    skills: '#skills',
    about: '#about me',
    contacts: '#contacts',
  },
  hero: {
    desc: 'Building complete web applications, from database to interface, using React, TypeScript, JavaScript, Supabase and Vercel.',
    cta: 'Get in touch',
    badge: 'Currently developing Full Stack applications',
  },
  projects: {
    sectionTitle: '#projects',
    seeAll: 'see all',
    site: 'Site',
    repo: 'Repository',
    demo: 'Demo',
    replica: 'Try replica',
    replicaNote: 'replica with fictional data',
    fullscreen: 'full screen',
    close: 'Close',
    screens: 'Screenshots',
    screensNote: 'screens with fictional data',
    previous: 'Previous',
    next: 'Next',
    pageTitle: '/projects',
    pageSubtitle: 'List of my projects',
    completeApps: '#complete-apps',
    smallProjects: '#small-projects',
  },
  skills: {
    sectionTitle: '#skills',
    categories: {
      languages: 'Languages',
      databases: 'Databases',
      devLanguages: 'Dev Languages',
      tools: 'Tools',
      frameworks: 'Frameworks',
    },
    spokenLanguages: ['portuguese — native', 'english — advanced', 'spanish — intermediate'],
  },
  about: {
    sectionTitle: '#about me',
    experiences: [
      {
        period: 'May 2026 — Present',
        role: 'IT Assistant',
        company: 'Pré Infra Pré Fabricados',
        bullets: [
          'Web application development using React, TypeScript and JavaScript',
          'Implementation of front-end and back-end features',
          'Use of Supabase for authentication, database and API integration',
          'Deploy, monitoring and management of applications on Vercel',
        ],
      },
      {
        period: 'Apr 2026 — Apr 2026',
        role: 'IT Intern',
        company: 'Pré Infra Pré Fabricados',
        bullets: [
          'Development and maintenance of web applications',
          'Creation and implementation of new features',
          'Support for front-end, back-end and database integration',
          'Testing, validation and bug fixing to ensure application quality',
        ],
      },
      {
        period: 'May 2025 — Apr 2026',
        role: 'Young apprentice',
        company: 'SupergasBras',
        bullets: [
          'Financial sector support with spreadsheet organization and control',
          'Assistance with issuing and verifying invoices',
          'Organization and digitization of documents',
          'Customer data registration and updates',
        ],
      },
    ],
    bio: [
      "Hi! My name is Lauren D'Oliveira Ramos and I am a Computer Science student and Full Stack Developer.",
      'I currently develop complete web applications, participating in all stages of development, from database modeling and business logic to building modern and responsive interfaces.',
      'I work daily with React, TypeScript, JavaScript, Supabase and Vercel, developing features, integrations, user authentication, APIs, databases and application deployment.',
      'I am always looking to learn new technologies and best practices to create scalable, high-performance systems with an excellent user experience.',
    ],
  },
  contacts: {
    sectionTitle: '#contacts',
    intro: "I'm available for new opportunities, freelance projects, or just to chat about technology.",
    cardTitle: 'Send me a message',
    phone: 'My phone',
  },
  footer: {
    role: 'CS Student and Full Stack Developer',
    socialLabel: 'Social Media',
    copy: '© Copyright 2026. Made by Lauren',
  },
}

const es: typeof pt = {
  nav: {
    home: '#inicio',
    projects: '#proyectos',
    skills: '#habilidades',
    about: '#sobre mí',
    contacts: '#contactos',
  },
  hero: {
    desc: 'Desarrollando aplicaciones web completas, desde la base de datos hasta la interfaz, usando React, TypeScript, JavaScript, Supabase y Vercel.',
    cta: 'Contáctame',
    badge: 'Actualmente desarrollando aplicaciones Full Stack',
  },
  projects: {
    sectionTitle: '#proyectos',
    seeAll: 'ver todo',
    site: 'Sitio',
    repo: 'Repositorio',
    demo: 'Demo',
    replica: 'Probar réplica',
    replicaNote: 'réplica con datos ficticios',
    fullscreen: 'pantalla completa',
    close: 'Cerrar',
    screens: 'Ver pantallas',
    screensNote: 'pantallas con datos ficticios',
    previous: 'Anterior',
    next: 'Siguiente',
    pageTitle: '/projects',
    pageSubtitle: 'Lista de mis proyectos',
    completeApps: '#complete-apps',
    smallProjects: '#small-projects',
  },
  skills: {
    sectionTitle: '#habilidades',
    categories: {
      languages: 'Idiomas',
      databases: 'Base de datos',
      devLanguages: 'Lenguajes',
      tools: 'Herramientas',
      frameworks: 'Frameworks',
    },
    spokenLanguages: ['portugués — nativo', 'inglés — avanzado', 'español — intermedio'],
  },
  about: {
    sectionTitle: '#sobre mí',
    experiences: [
      {
        period: 'May 2026 — Actual',
        role: 'Auxiliar de TI',
        company: 'Pré Infra Pré Fabricados',
        bullets: [
          'Desarrollo de aplicaciones web usando React, TypeScript y JavaScript',
          'Implementación de funcionalidades en front-end y back-end',
          'Uso de Supabase para autenticación, base de datos e integración con API',
          'Deploy, monitoreo y gestión de aplicaciones en Vercel',
        ],
      },
      {
        period: 'Abr 2026 — Abr 2026',
        role: 'Pasante de TI',
        company: 'Pré Infra Pré Fabricados',
        bullets: [
          'Desarrollo y mantenimiento de aplicaciones web',
          'Creación e implementación de nuevas funcionalidades',
          'Soporte en la integración entre front-end, back-end y base de datos',
          'Pruebas, validación y corrección de errores para garantizar la calidad',
        ],
      },
      {
        period: 'May 2025 — Abr 2026',
        role: 'Joven aprendiz',
        company: 'SupergasBras',
        bullets: [
          'Soporte al sector financiero con organización y control de planillas',
          'Asistencia en el lanzamiento y verificación de facturas',
          'Organización y digitalización de documentos',
          'Registro y actualización de datos de clientes',
        ],
      },
    ],
    bio: [
      "¡Hola! Me llamo Lauren D'Oliveira Ramos y soy estudiante de Ciencias de la Computación y Desarrolladora Full Stack.",
      'Actualmente desarrollo aplicaciones web completas, participando en todas las etapas del desarrollo, desde el modelado de la base de datos y las reglas de negocio hasta la construcción de interfaces modernas y responsivas.',
      'Trabajo diariamente con React, TypeScript, JavaScript, Supabase y Vercel, desarrollando funcionalidades, integraciones, autenticación de usuarios, APIs, bases de datos y deploy de aplicaciones.',
      'Siempre busco aprender nuevas tecnologías y buenas prácticas para crear sistemas escalables, de alto rendimiento y con una excelente experiencia para el usuario.',
    ],
  },
  contacts: {
    sectionTitle: '#contactos',
    intro: 'Estoy disponible para nuevas oportunidades, proyectos freelance o simplemente para charlar sobre tecnología.',
    cardTitle: 'Envíame un mensaje',
    phone: 'Mi teléfono',
  },
  footer: {
    role: 'Estudiante de CC y Desarrolladora Full Stack',
    socialLabel: 'Redes Sociales',
    copy: '© Copyright 2026. Hecho por Lauren',
  },
}

export const translations: Record<Lang, typeof pt> = { pt, en, es }
