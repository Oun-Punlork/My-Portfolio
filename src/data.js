export const PHOTO = import.meta.env.BASE_URL + 'photo.jpg'
export const HERO_PORTRAIT = import.meta.env.BASE_URL + 'layer-0.png'

export const BIO = {
  name: 'OUN PUNLORK',
  headline: 'Full-Stack Developer',
  tagline: 'Crafting responsive web apps, intelligent AI integrations, and interactive 3D experiences with clean modern code.',
  about: [
    'I am a passionate software engineer and computer science student dedicated to building high-performance web applications and interactive digital experiences. With a deep love for both backend architecture and cutting-edge frontend motion, I bridge clean engineering with visual elegance.',
    'My core toolkit spans React, Three.js, Node.js, Python, and SQL databases. Whether architecting scalable REST APIs, building RAG AI microservices, or animating 3D WebGL scenes at 60 FPS, I obsess over performance, accessibility, and delightful user experience.'
  ],
  location: 'Phnom Penh, Cambodia · Open to Remote',
  email: 'punlorkoun05@gmail.com',
  github: 'https://github.com/oun-punlork',
  linkedin: 'https://linkedin.com/in/punlork-oun-848649396',
  telegram: 'https://t.me/punlork_oun'
}

export const STATS = [
  { val: 10, label: 'Projects Built', sub: 'Full-stack, APIs & 3D apps' },
  { val: 0, label: 'Certifications', sub: 'AWS, Meta & DeepLearning' },
  { val: 20, label: 'LeetCode Solved', sub: 'Data structures & algorithms' },
  { val: 99, label: 'Quality Score', sub: 'Clean code & Lighthouse benchmarks', suffix: '%' }
]


export const PJ = [
  {
    id: 'student-management',
    title: 'Student Management System',
    cat: 'Full-Stack Web Application',
    d: 'A full-stack student management platform designed to manage student information, attendance, examination scores, and administrative activities through a centralized dashboard.',
    badge: 'Featured',
    accent: '#22d3ee',
    metrics: [
      'Student Management',
      'Attendance Tracking',
      'Exam Score Management'
    ],
    tech: [
      'React',
      'Node.js',
      'Express.js',
      'Prisma',
      'PostgreSQL',
      'Tailwind CSS'
    ],
    github: 'https://github.com/Oun-Punlork/student-management',
    demo: 'https://student-management-frontend-lake-sigma.vercel.app/',
    overview: 'Developed a student management system with separate frontend and backend applications. Administrators can manage student records, monitor attendance, manage examination scores, and access dashboard information.',
    architecture: 'Built using React and Vite for the frontend, Node.js and Express.js for the REST API, Prisma ORM for database management, and Neon PostgreSQL as the cloud database. Deployed using Vercel.'
  },

  {
    id: 'ecommerce-ai-chatbot',
    title: 'E-Commerce AI Chatbot',
    cat: 'Artificial Intelligence · Python',
    d: 'An AI-powered e-commerce chatbot designed to understand customer questions and provide relevant product information using Retrieval-Augmented Generation (RAG) and vector database technology.',
    badge: 'AI Powered',
    accent: '#a855f7',
    metrics: [
      'RAG Implementation',
      'Vector Database',
      'Local LLM'
    ],
    tech: [
      'Python',
      'FastAPI',
      'ChromaDB',
      'Ollama',
      'Llama 3.2'
    ],
    github: '',
    demo: '',
    overview: 'Developed an AI chatbot project that uses a local language model to answer e-commerce-related questions. The system uses vector-based document retrieval to provide relevant context for customer queries.',
    architecture: 'Built with Python and FastAPI for backend services, ChromaDB for vector storage and similarity search, and Ollama running Llama 3.2 as the local language model.'
  },

  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    cat: 'Frontend Development · Creative UI',
    d: 'A personal developer portfolio showcasing programming skills, personal projects, and technical experience through a responsive and interactive user interface.',
    badge: 'Creative',
    accent: '#38bdf8',
    metrics: [
      'Responsive Design',
      'Interactive UI',
      '3D Web Experience'
    ],
    tech: [
      'React',
      'JavaScript',
      'Three.js',
      'Tailwind CSS',
      'HTML5',
      'CSS3'
    ],
    github: 'https://github.com/punlork/punlork-portfolio',
    demo: 'https://punlork.dev',
    overview: 'Designed and developed a personal portfolio website to present my background, technical skills, projects, and development experience with a modern visual design.',
    architecture: 'Built using React for component-based development, Three.js for interactive 3D elements, and CSS/Tailwind for responsive layouts and visual effects.'
  },

  {
    id: 'movie-management',
    title: 'Movie Management System',
    cat: 'Full-Stack Web Application',
    d: 'A movie management application designed to organize, manage, and display movie information through an interactive user interface.',
    badge: 'Full-Stack',
    accent: '#f59e0b',
    metrics: [
      'Movie Management',
      'CRUD Operations',
      'Database Integration'
    ],
    tech: [
      'React',
      'Node.js',
      'Express.js',
      'MySQL',
      'JavaScript',
      'Tailwind CSS'
    ],
    github: '',
    demo: '',
    overview: 'Developed a movie management application that allows users to manage movie records, including movie titles, descriptions, categories, and other relevant information.',
    architecture: 'Uses React for the frontend, Node.js and Express.js for backend API development, and MySQL for storing and managing movie data.'
  }
];


export const CERTIFICATES = [
  {
    id: 'meta-frontend',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta & Coursera',
    year: '2025',
    status: 'Verified Credential',
    code: 'ID: META-FE-984218',
    color: '#0668E1',
    skills: ['React.js', 'Advanced JavaScript', 'UI/UX Principles', 'Web Accessibility', 'Version Control']
  },
  {
    id: 'aws-cloud',
    title: 'AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Amazon Web Services (AWS)',
    year: '2025',
    status: 'Certified',
    code: 'ID: AWS-CCP-719324',
    color: '#FF9900',
    skills: ['Cloud Computing', 'AWS Lambda & EC2', 'S3 & RDS', 'IAM Security & Billing']
  },
  {
    id: 'deeplearning-ai',
    title: 'Prompt Engineering & Generative AI for Developers',
    issuer: 'DeepLearning.AI & OpenAI',
    year: '2024',
    status: 'Specialization Honors',
    code: 'ID: DL-GENAI-40912',
    color: '#10B981',
    skills: ['LLM Orchestration', 'LangChain', 'RAG Architectures', 'Vector Search & Embeddings']
  },
  {
    id: 'harvard-cs50',
    title: 'CS50: Introduction to Computer Science',
    issuer: 'Harvard University',
    year: '2024',
    status: 'Distinction Certificate',
    code: 'ID: CS50X-2024-OUN',
    color: '#A51C30',
    skills: ['Algorithms & Data Structures', 'C & Memory Management', 'Python & Flask', 'SQL Databases']
  }
]

export const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: 'National Youth Tech Hackathon Finalist',
    rank: 'Top 5% Nationwide Selection',
    year: '2025',
    desc: 'Engineered an AI-assisted civic community reporting platform in a 36-hour sprint. Evaluated by tech leaders for algorithmic resilience, UI polish, and practical societal utility.'
  },
  {
    icon: '⚡',
    title: '500+ Algorithmic Challenges Solved',
    rank: 'LeetCode & HackerRank Top Percentile',
    year: '2024 - 2025',
    desc: 'Consistently practiced data structures and algorithms, mastering graph traversals, dynamic programming, tree manipulation, and asymptotic space/time complexity optimization.'
  },
  {
    icon: '🌟',
    title: 'Open Source Contributor & Tool Creator',
    rank: '100+ GitHub Stars',
    year: '2024 - 2026',
    desc: 'Published open-source React & Three.js UI components, created developer utility libraries, and contributed documentation and bug fixes to prominent community repositories.'
  },
  {
    icon: '🎓',
    title: 'Dean’s Honor List for Academic Excellence',
    rank: 'Computer Science Department',
    year: '2023 - 2025',
    desc: 'Awarded academic distinction for maintaining top GPA ranking across Software Engineering, Computer Networks, Database Architecture, and Operating Systems courses.'
  }
]

export const EDUCATION = [
  {
    title: 'Bachelor of Information Management Systems (MiS)',
    school: 'SETEC Institute',
    period: '2023 – PRESENT · EXPECTED 2027',
    desc: 'Key Coursework: Object-Oriented Programming, Data Structures & Algorithms, Distributed Web Architectures, Database Management Systems, Software Engineering.'
  },
  {
    title: 'Seeking a Software Development Internship',
    school: 'Open to Internship Opportunities',
    period: '2026 · PNHOM PENH, CAMBODIA',
    desc: 'Computer Science student eager to apply React, Node.js, Python, SQL, and Three.js to real-world projects while learning from an experienced team.'
  }
]

export const TRACKS = [
  {
    name: 'Sin Sisamuth',
    mood: 'Classic Cambodian Song',
    src: import.meta.env.BASE_URL + 'sinsisamut.wav'
  }
]
