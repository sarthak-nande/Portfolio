// Centralized portfolio data file — populated from Sarthak Nande's resume.

export const portfolioData = {
  site: {
    name: 'Sarthak Nande',
    monogram: 'SN',
    title: 'Sarthak Nande — Software Engineer (Java, Spring Boot & React)',
    description:
      'Portfolio of Sarthak Nande, a Software Engineer with 1+ years of experience building scalable Java & Spring Boot backends, React.js interfaces, and cloud-native applications.',
    url: 'https://sarthaknande.dev',
    email: 'sarthaknande19@gmail.com',
    phone: '+91 9021271962',
    location: 'Pune, India',
    timezone: 'IST (UTC+5:30)',
    availability: {
      active: true,
      label: 'Jr. Software Engineer @ Cognizant · Open to connect',
    },
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Sarthak-Nande-Resume.pdf',
  },

  navigation: [
    { id: 'skills', index: '01', label: 'Skills', href: '#skills' },
    { id: 'projects', index: '02', label: 'Projects', href: '#projects' },
    { id: 'elsewhere', index: '03', label: 'Elsewhere', href: '#elsewhere' },
    { id: 'experience', index: '04', label: 'Experience', href: '#experience' },
    { id: 'highlights', index: '05', label: 'Highlights', href: '#highlights' },
    { id: 'contact', index: '06', label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Software Engineer // Java · Spring Boot · React.js',
    headlineLines: [
      'Building scalable backends,',
      'fast interfaces, and',
      'cloud-native systems.',
    ],
    summary:
      'Results-driven Software Engineer with 1+ years of professional experience specializing in Java, Spring Boot, and React.js—focused on clean architecture, microservices, frontend performance, and secure cloud-native delivery.',
    primaryCta: {
      label: 'Selected Work',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in Touch',
      href: '#contact',
    },
    metadata: [
      { label: 'Current Role', value: 'Jr. Software Engineer @ Cognizant' },
      { label: 'Core Stack', value: 'Java · Spring Boot · React.js · TypeScript' },
      { label: 'Education', value: 'B.Tech CSE · GPA 9.43 / 10' },
    ],
  },

  skills: {
    index: '01',
    eyebrow: '01 // SKILLS & ABILITIES',
    title: 'Technical Stack',
    description:
      'Languages, frameworks, cloud tooling, and architectural fundamentals applied across production enterprise systems and independent builds.',
    categories: [
      {
        code: 'LANGUAGES',
        title: 'Coding Languages',
        items: ['Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
      },
      {
        code: 'FRAMEWORKS',
        title: 'Frameworks & Libraries',
        items: [
          'Spring',
          'Spring Boot',
          'Spring AI',
          'React.js',
          'Next.js',
          'Angular',
          'Node.js',
          'Express.js',
          'Tailwind CSS',
          'Bootstrap',
          'Redux.js',
        ],
      },
      {
        code: 'INFRA & AI',
        title: 'Databases, Cloud & Tools',
        items: [
          'PostgreSQL',
          'MongoDB',
          'MySQL',
          'Redis',
          'Docker',
          'AWS Services',
          'Azure DevOps',
          'Git & GitHub',
          'Postman',
          'Antigravity',
          'Claude / ChatGPT / Gemini',
        ],
      },
      {
        code: 'CONCEPTS',
        title: 'Architecture & Engineering',
        items: [
          'REST APIs',
          'Microservices',
          'MVC & OOP',
          'Data Structures & Algorithms',
          'MCP & RAG',
          'UI/UX',
        ],
      },
    ],
  },

  projects: {
    index: '02',
    eyebrow: '02 // SELECTED WORK',
    title: 'Projects',
    description:
      'End-to-end engineering builds focused on offline reliability, cryptographic verification, and structured enterprise workflows.',
    items: [
      {
        id: 'credifyu',
        index: '001',
        year: '2025',
        category: 'Digital Identity Platform',
        name: 'CredifyU — Digital Identity Platform',
        description:
          'Offline-first PWA/TWA academic credential verification platform built with Service Workers and QR-based digital signatures—eliminating active server dependency while securing student records via JWT session management, OTP verification, and sub-2-second load times through lazy loading and asset caching.',
        stack: ['PWA / TWA', 'Service Workers', 'QR Signatures', 'JWT', 'OTP Auth'],
        liveUrl: 'https://github.com/sarthak-nande',
        githubUrl: 'https://github.com/sarthak-nande',
      },
      {
        id: 'realestate-crm',
        index: '002',
        year: '2025',
        category: 'Enterprise CRM',
        name: 'RealEstate CRM',
        description:
          'Scalable property and client management system built with Spring Boot, Spring MVC, and Thymeleaf. Consolidates fragmented property listings, lead pipelines, and team actions into a centralized hub backed by rigorous edge-case validation and secure authentication flows.',
        stack: ['Java', 'Spring Boot', 'Spring MVC', 'Thymeleaf', 'Auth'],
        liveUrl: 'https://github.com/sarthak-nande',
        githubUrl: 'https://github.com/sarthak-nande',
      },
    ],
  },

  social: {
    index: '03',
    eyebrow: '03 // DIGITAL FOOTPRINT',
    title: 'Elsewhere',
    description:
      'Source repositories, professional history, algorithmic practice, and direct contact channels.',
    profiles: [
      {
        id: 'github',
        name: 'GitHub',
        handle: '@sarthak-nande',
        metric: 'Repositories & Source Code',
        description:
          'Full-stack Java, Spring Boot, React.js, and offline-first PWA projects.',
        url: 'https://github.com/sarthak-nande',
        icon: 'github',
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        handle: 'in/sarthak-nande',
        metric: 'Career & Certifications',
        description:
          'Professional experience at Cognizant, certifications, and engineering network.',
        url: 'https://www.linkedin.com/in/sarthak-nande/',
        icon: 'linkedin',
      },
      {
        id: 'leetcode',
        name: 'LeetCode',
        handle: 'u/sarthak_nande_',
        metric: 'DSA & Problem Solving',
        description:
          'Consistent practice across data structures, algorithms, and optimization.',
        url: 'https://leetcode.com/u/sarthak_nande_/',
        icon: 'code',
      },
      {
        id: 'email',
        name: 'Email',
        handle: 'sarthaknande19@gmail.com',
        metric: 'Direct Channel · +91 9021271962',
        description:
          'Reach out directly for engineering collaborations, roles, or technical discussions.',
        url: 'mailto:sarthaknande19@gmail.com',
        icon: 'mail',
      },
    ],
  },

  experience: {
    index: '04',
    eyebrow: '04 // EXPERIENCE & EDUCATION',
    title: 'Experience',
    description:
      'Production enterprise engineering across Java/Spring Boot services, React.js frontends, and Azure Cloud delivery.',
    items: [
      {
        role: 'Jr. Software Engineer',
        company: 'Cognizant',
        companyUrl: 'https://www.cognizant.com',
        period: 'Aug. 2025 — Present',
        location: 'Hinjewadi Phase 3, Pune',
        type: 'Full-time',
        highlights: [
          'Backend Development: Developed and maintained client-side applications for a major insurance project utilizing Java and Spring Boot, identifying and resolving 15+ critical defects to ensure high software reliability.',
          'Frontend Optimization: Engineered responsive frontend features using React.js and implemented optimized data-fetching mechanisms, reducing application load time by 20%.',
          'Architecture & Code Quality: Actively participated in peer code reviews and application architecture discussions, promoting best practices for system scalability, security, and long-term maintainability.',
          'Technical Documentation: Authored and maintained comprehensive technical documentation to clarify system design, streamline future development, and support team collaboration.',
          'Cloud Deployment: Streamlined deployment pipelines and ensured timely, reliable software delivery by leveraging Azure Cloud infrastructure.',
        ],
      },
    ],
    education: {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'SKN Sinhgad College of Engineering, Pandharpur',
      period: 'Aug. 2021 — June 2025',
      metric: 'GPA — 9.43 / 10',
    },
  },

  achievements: {
    index: '05',
    eyebrow: '05 // HONORS, CERTIFICATIONS & ACADEMIC',
    title: 'Beyond the Code',
    description:
      'Recognitions, cloud and AI architecture certifications, and academic foundations.',
    items: [
      {
        category: 'Honors & Awards',
        year: '2026',
        title: 'Top 50 Finalist / Qualifier — Cognizant AI Builder Program',
        context: 'Cognizant · AI-Driven Applications',
        description:
          'Selected among the top 50 participants for designing and building innovative AI-driven applications using modern full-stack and generative AI tooling.',
        url: null,
        linkLabel: null,
      },
      {
        category: 'Certification',
        year: 'Certified',
        title: 'AWS Certified Cloud Practitioner',
        context: 'Amazon Web Services',
        description:
          'Demonstrated foundational cloud fluency across AWS core compute, storage, security, IAM, and cloud-native deployment principles.',
        url: null,
        linkLabel: null,
      },
      {
        category: 'Certification',
        year: 'Certified',
        title: 'Claude Certified Architect Foundation',
        context: 'Anthropic · AI Architecture',
        description:
          'Validated capability in architecting reliable LLM systems using structured workflows, Model Context Protocol (MCP), and Retrieval-Augmented Generation (RAG).',
        url: null,
        linkLabel: null,
      },
      {
        category: 'Academic',
        year: '2021 — 2025',
        title: 'B.Tech Computer Science & Engineering (9.43 / 10 GPA)',
        context: 'SKN Sinhgad College of Engineering, Pandharpur',
        description:
          'Completed undergraduate engineering with top academic standing across Data Structures, Algorithms, Database Management, OOP, and Software Engineering.',
        url: null,
        linkLabel: null,
      },
    ],
  },

  contact: {
    index: '06',
    eyebrow: '06 // INITIATE CONTACT',
    title: 'Let’s build something reliable.',
    description:
      'Interested in discussing backend engineering, React frontend optimization, or AI-enabled products. Reach out via email, phone, or download my resume below.',
    email: 'sarthaknande19@gmail.com',
    phone: '+91 9021271962',
    resumeTitle: 'Curriculum Vitae',
    resumeDescription:
      'Single-page overview covering Cognizant engineering work, CredifyU & RealEstate CRM, technical stack, and certifications.',
    resumeMeta: 'PDF · 1 Page · Sarthak Nande',
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Sarthak-Nande-Resume.pdf',
    responseTime: 'Typically responds within 24 hours.',
  },

  footer: {
    copyrightName: 'Sarthak Nande',
    year: '2026',
    builtWith: 'Built with Astro, Tailwind CSS, GSAP & Lenis — Zero unnecessary client hydration.',
  },
};
