// All content for the site lives here. Facts are taken from the public GitHub
// profile and profile README of github.com/saberathena25.

// Vite only rewrites asset URLs it can see statically, so paths held in data
// strings are joined to BASE_URL by hand. That keeps the covers working when
// the site is served from a subpath such as GitHub Pages' /portfolio/.
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Omkar Muchlambe',
  firstName: 'Omkar',
  headline: ['Omkar', 'Muchlambe'],
  role: 'Full-stack developer and AI/ML engineer',
  location: 'Chennai, India',
  timezone: 'Asia/Kolkata',
  email: 'ommuchlambe123@gmail.com',
  github: 'https://github.com/saberathena25',
  githubHandle: 'saberathena25',
  linkedin: 'https://www.linkedin.com/in/omkar-muchlambe/',
  degree: 'B.Tech Computer Science and Engineering',
  school: 'SRM Institute of Science and Technology, Kattankulathur',
  graduating: 'Class of 2027',
  cgpa: '8.28 / 10',
  availability: 'Open to software and AI/ML internships and full time jobs',
  intro:
    'Third-year Computer Science student at SRM IST. I build full-stack applications and AI-powered systems — retrieval pipelines, analytics warehouses, agents that do real work — mostly in Python, Java and JavaScript.',
  languages: ['English', 'Hindi', 'Kannada', 'Japanese'],
  socials: [
    { label: 'GitHub', href: 'https://github.com/saberathena25' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/omkar-muchlambe/' },
    { label: 'Email', href: 'mailto:ommuchlambe123@gmail.com' },
  ],
}

export const marquee = [
  'Python',
  'Java',
  'JavaScript',
  'React',
  'Spring Boot',
  'Flask',
  'FastAPI',
  'LangChain',
  'FAISS',
  'TensorFlow',
  'AWS',
  'Docker',
  'Kubernetes',
  'SQL',
]

export interface FeaturedProject {
  slug: string
  index: string
  title: string
  tagline: string
  category: string
  year: string
  cover: string
  coverAlt: string
  summary: string
  highlights: string[]
  stack: string[]
  repo: string
  video?: string
}

// The three projects that best show a technical range: retrieval + LLM
// systems, serverless data engineering, and an AI product end to end.
export const featured: FeaturedProject[] = [
  {
    slug: 'codebase-rag',
    index: '01',
    title: 'Codebase RAG Assistant',
    tagline: 'Ask a codebase questions in plain English.',
    category: 'Retrieval-augmented generation',
    year: '2026',
    cover: asset('images/work-rag.jpg'),
    coverAlt: 'Glowing filament lines converging on a single bright point',
    summary:
      'An AI assistant that lets developers talk to their own repository in natural language: the codebase is indexed, relevant context is retrieved for every question, and the model answers from that context instead of guessing.',
    highlights: [
      'Repository ingestion and code-aware chunking, so a function is retrieved as a function and not as a fragment of unrelated lines.',
      'Semantic search with vector embeddings, retrieving the handful of files that actually answer the question.',
      'Grounded answers from an LLM pipeline — the retrieval step keeps responses tied to the code you shipped.',
      'Built in Python with LangChain, FAISS and Hugging Face embeddings.',
    ],
    stack: ['Python', 'LangChain', 'FAISS', 'Hugging Face', 'LLM'],
    repo: 'https://github.com/saberathena25/Codebase-RAG-Assistant',
  },
  {
    slug: 'quickcommerceiq',
    index: '02',
    title: 'QuickCommerceIQ',
    tagline: 'Dark-store operations, delivery SLAs and unit economics in one warehouse.',
    category: 'Data & analytics platform',
    year: '2026',
    cover: asset('images/work-quickcommerce.jpg'),
    coverAlt: 'Translucent blue planes stacked over a deep black background with thin seams of light',
    summary:
      'An end-to-end data engineering, analytics engineering and BI platform that models a quick-commerce operator: 25 dark stores across four metros, six months of orders, and a single decision-support warehouse built to answer why margin is leaking and where delivery SLAs break.',
    highlights: [
      'A reproducible synthetic dataset — orders, riders, inventory, weather and refunds generated from a fixed seed — so every reported number can be rebuilt from scratch.',
      'Analytics questions made queryable: which stores lose money before and after fixed costs, which operational stage causes SLA breaches, and what stockouts cost in GMV.',
      'A statistical experiment on raising the free-delivery threshold from ₹199 to ₹249, judged on net profit per user against retention and cart-abandonment guardrails.',
      'PostgreSQL 16 warehouse with a modelled schema and SQL analytics layers, a Power BI semantic model (TMDL + DAX) on top, and a pytest suite over the pipelines.',
    ],
    stack: ['Python', 'PostgreSQL', 'Power BI', 'DAX', 'Pandas', 'pytest'],
    repo: 'https://github.com/saberathena25/QuickCommerceIQ',
  },
  {
    slug: 'recalliq',
    index: '03',
    title: 'RecallIQ — CRM Agent',
    tagline: 'A CRM that spots churn risk and writes the win-back.',
    category: 'AI product',
    year: '2026',
    cover: asset('images/work-crm.jpg'),
    coverAlt: 'Concentric signal rings and dotted orbits around a glowing node',
    summary:
      'An AI-native marketing CRM: it identifies customers at risk of churning and turns that risk into personalised re-engagement campaigns, so retention work starts before the customer leaves.',
    highlights: [
      'Customer segmentation that surfaces at-risk accounts rather than a flat contact list.',
      'Campaign generation that adapts the message to each segment’s behaviour.',
      'A working product interface, not a notebook: browser-based, deployed and clickable.',
      'Built in JavaScript around AI-generated campaign content and CRM data flows.',
    ],
    stack: ['JavaScript', 'AI agents', 'CRM', 'Netlify'],
    repo: 'https://github.com/saberathena25/RecallIQ---CRM-Agent-',
  },
]

export type Category = 'AI/ML' | 'Cloud & DevOps' | 'Full-stack' | 'Frontend' | 'Systems'

export interface Repo {
  name: string
  href: string
  category: Category
  description?: string
  language?: string
  fork?: boolean
}

// Every public project repository on the account, newest first, minus the
// profile README repo.
export const repos: Repo[] = [
  {
    name: 'Codebase RAG Assistant',
    href: 'https://github.com/saberathena25/Codebase-RAG-Assistant',
    category: 'AI/ML',
    description: 'Talk to your codebase in natural language.',
    language: 'Python',
  },
  {
    name: 'Student Result Processing System',
    href: 'https://github.com/saberathena25/Student-Result-Processing-System',
    category: 'Cloud & DevOps',
    description: 'Serverless CSV processing with Lambda, S3 and DynamoDB.',
    language: 'Python',
  },
  {
    name: 'RecallIQ — CRM Agent',
    href: 'https://github.com/saberathena25/RecallIQ---CRM-Agent-',
    category: 'AI/ML',
    description: 'AI-native CRM for churn risk and re-engagement campaigns.',
    language: 'JavaScript',
  },
  {
    name: 'Leaf_Sense',
    href: 'https://github.com/saberathena25/Leaf_Sense',
    category: 'AI/ML',
    description: 'Plant disease detection with Flask and MobileNetV2, plus treatment guidance.',
    language: 'Python',
  },
  {
    name: 'Mental Health Chatbot',
    href: 'https://github.com/saberathena25/Mental-Health-Chatbot',
    category: 'AI/ML',
    description: 'NLP symptom analysis with TF-IDF and Naive Bayes behind a Tkinter GUI.',
    language: 'Python',
  },
  {
    name: 'Sleep360',
    href: 'https://github.com/saberathena25/Sleep360',
    category: 'AI/ML',
    description: 'Flask and ML web app predicting attendance risk from sleep patterns.',
    language: 'Python',
  },
  {
    name: 'POS & N-gram Tagger',
    href: 'https://github.com/saberathena25/pos-ngram-tagger',
    category: 'AI/ML',
    description: 'Part-of-speech tagging and next-word prediction with N-gram language models.',
    language: 'Python',
  },
  {
    name: 'Net_Inspect',
    href: 'https://github.com/saberathena25/Net_Inspect',
    category: 'Systems',
    description: 'Network traffic analyser built on packet inspection.',
  },
  {
    name: 'VLE7 Jenkins Kubernetes',
    href: 'https://github.com/saberathena25/VLE7-Jenkins-Kubernetes',
    category: 'Cloud & DevOps',
    description: 'CI/CD pipeline with Jenkins, Docker and Kubernetes.',
    language: 'JavaScript',
  },
  {
    name: 'Workload Planner',
    href: 'https://github.com/saberathena25/Workload_Planner',
    category: 'Full-stack',
    description: 'Spring Boot workload management REST API for task assignment and tracking.',
    language: 'Java',
  },
  {
    name: 'QuickCommerceIQ',
    href: 'https://github.com/saberathena25/QuickCommerceIQ',
    category: 'Cloud & DevOps',
    description: 'Quick-commerce data warehouse, SLA analytics and unit-economics BI.',
    language: 'Python',
  },
  {
    name: 'University Management System',
    href: 'https://github.com/saberathena25/University-Management-System-Using-JAVA',
    category: 'Full-stack',
    description: 'Course and student records system in Java.',
    language: 'Java',
    fork: true,
  },
  {
    name: 'Packet Dash',
    href: 'https://github.com/saberathena25/Packet-Dash',
    category: 'Frontend',
    description: 'Endless three-lane runner game that works offline as a browser extension.',
    language: 'JavaScript',
  },
  {
    name: 'Avatar Generator',
    href: 'https://github.com/saberathena25/Avatar_Generator',
    category: 'AI/ML',
    description: 'Generates avatars from photos or text prompts.',
    language: 'JavaScript',
  },
  {
    name: 'Scroll Hero',
    href: 'https://github.com/saberathena25/Scroll_hero',
    category: 'Frontend',
    description: 'Scroll-driven hero animation experiment.',
    language: 'JavaScript',
  },
  {
    name: 'Itziizz Scroll Hero',
    href: 'https://github.com/saberathena25/Itziizz-scroll-hero',
    category: 'Frontend',
    description: 'Earlier scroll-driven landing page study.',
  },
  {
    name: 'Protfolio',
    href: 'https://github.com/saberathena25/Protfolio',
    category: 'Frontend',
    description: 'The previous portfolio, published with GitHub Pages.',
    language: 'HTML',
  },
  {
    name: 'GitNexus',
    href: 'https://github.com/saberathena25/GitNexus',
    category: 'AI/ML',
    description: 'Zero-server code intelligence engine.',
    fork: true,
  },
  {
    name: 'Clipy',
    href: 'https://github.com/saberathena25/clipy',
    category: 'Full-stack',
    description: 'AI-native screen recorder.',
    fork: true,
  },
]

export const skillGroups = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'SQL'],
  },
  {
    label: 'Development & AI',
    items: [
      'React',
      'FastAPI',
      'Spring Boot',
      'Flask',
      'Tailwind CSS',
      'LangChain',
      'FAISS',
      'Hugging Face',
      'TensorFlow',
      'RAG',
    ],
  },
  {
    label: 'Data & cloud',
    items: [
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'AWS',
      'AWS Lambda',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'PostgreSQL',
      'MySQL',
      'Git',
    ],
  },
  {
    label: 'Fundamentals',
    items: [
      'Object-oriented programming',
      'DBMS',
      'Data structures & algorithms',
      'Cloud computing',
      'Software engineering',
      'Alteryx',
    ],
  },
]

export const experience = [
  {
    period: 'Jul 2026 — Aug 2026',
    role: 'AI/ML Intern (Developer)',
    org: 'InAmigos Foundation',
    meta: 'Remote',
    points: [
      'Designed and evaluated structured prompts for LLM workflows across education, HR, career guidance, event planning and project management.',
      'Tested role-based prompting and contextual instructions to improve relevance, consistency, tone and task adherence.',
      'Built reusable prompt workflows for practical generative AI applications.',
    ],
    link: 'https://drive.google.com/file/d/1u-ZEXrLO8lH_tFFpEvtkoAObaAYnVrbO/view?usp=drive_link',
  },
]

export const certifications = [
  {
    name: 'Alteryx Designer Core',
    issuer: 'Alteryx',
    year: 'Certified',
    note: 'Data preparation, transformation and analytics workflows.',
    link: 'https://drive.google.com/file/d/1wx336buUoaEqPTg8FHmLrsKz6avtXCPZ/view?usp=drive_link',
  },
  {
    name: 'Salesforce Agentforce Specialist',
    issuer: 'Salesforce',
    year: 'December 2025',
    note: 'Building and configuring agentic Salesforce experiences.',
    link: 'https://drive.google.com/file/d/1EPpAb2f6Mh9nf8diLNTsvIgpxr1blZ26/view?usp=drive_link',
  },
]

export const education = [
  {
    school: 'SRM Institute of Science and Technology',
    place: 'Kattankulathur, Chennai',
    qualification: 'B.Tech, Computer Science and Engineering',
    year: 'Class of 2027',
    result: 'CGPA 8.28 / 10',
  },
  {
    school: 'Vidhya Vardhani Mahavidhalaya',
    place: 'Dapka, Nanded',
    qualification: 'Class XII — PCMB',
    year: '2022',
    result: '86.17%',
  },
  {
    school: 'Jai Hind Public School',
    place: 'Udgir, Latur',
    qualification: 'Class X — CBSE',
    year: '2020',
    result: '90.2%',
  },
]
