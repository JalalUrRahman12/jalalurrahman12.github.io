import rawLinks from '../assets/links.txt?raw'

export const person = {
  name: 'Jalal Ur Rahman',
  role: 'Software Engineer',
  intro: 'I build AI agents, full-stack apps, and compilers from scratch.',
  location: 'Chakdara, Pakistan',
  email: 'jalalurrahman620@gmail.com',
  github: 'https://github.com/JalalUrRahman12',
  linkedin: 'https://linkedin.com/in/jalal-ur-rahman',
  about:
    'I’m a 2026 computer science graduate from Namal University. I live in Chakdara, KPK, Pakistan. My projects range from a Windows voice assistant to a compiler that runs programs on its own virtual machine. For my final year, I worked with a teammate on WebSpector, an AI agent that tests websites.',
  seeking:
    'I’m looking for my first full-time role in software engineering, AI/ML or full-stack development. I’m open to relocating anywhere in Pakistan.',
  languages:
    'I speak Urdu and Pashto at native or bilingual proficiency and use English professionally.',
  leadership:
    'As Head of the Education Wing at Namal Society for Social Impact, I led 30+ volunteer teachers, coordinated schedules, training and programs, and organized free mentoring for school students.',
  leadershipDates: '2024 – 2025',
  education: [
    ['BS Computer Science', 'Namal University, Mianwali', 'Oct 2022 – Jun 2026'],
    [
      'Diploma in Information Technology',
      'Malakand College of Commerce and Management Sciences, Chakdara',
      '2022 – 2023',
    ],
  ],
  coursework:
    'Data Structures and Algorithms, OOP, Software Engineering, AI, Machine Learning, NLP, Digital Image Processing, Databases, Operating Systems, Computer Networks, Compiler Construction, Parallel and Distributed Computing, Information and Cyber Security, Data Analysis and Visualization, Web Development, Theory of Automata',
}
export const nav = {
  work: 'Work',
  playground: 'Playground',
  skills: 'Skills',
  research: 'Research',
  about: 'About',
  contact: 'Contact',
}
export const projects = [
  {
    id: 'webspector',
    title: 'WebSpector',
    area: 'AI website testing',
    year: 'Sep 2025 – Jun 2026',
    description:
      'An AI agent that explores a website, plans tests and reports bugs without hardcoded scripts for each site.',
    stack:
      'Python, FastAPI, SQLAlchemy, PostgreSQL, React.js, Vite, Tailwind CSS, Framer Motion, Playwright, Gemini, Claude, Supabase Auth, Docker',
    details: [
      [
        'Problem',
        'A script written for one website depends on its layout and controls. How can a QA agent test a site it has never seen?',
      ],
      [
        'Approach',
        'Our two-person final-year project follows one rule. No site-specific logic. Gemini 2.5 Vision interprets the page and the agent generates a JSON test plan from what it sees.',
      ],
      [
        'Architecture',
        'A React interface sits alongside a FastAPI backend. Playwright operates the browser, SQLAlchemy connects to PostgreSQL, and Supabase handles authentication. The project uses Gemini and Claude APIs and Docker.',
      ],
      [
        'What the team built',
        'The pipeline checks accessibility, broken links and images, XSS and SQL injection, and visual layout on desktop, tablet and mobile. Reports include severity and estimated fix time.',
      ],
      [
        'My role',
        'I worked across the project with my teammate, from the technical logic behind the agent’s decisions to the design of the interface.',
      ],
      [
        'Hardest problem',
        'Early test runs missed bugs we knew were there. Getting the agent to report issues consistently took repeated testing.',
      ],
      [
        'How we tested it',
        'We put a test page online with deliberately planted bugs and gave WebSpector its URL. The agent ran through all four stages, identified bugs on the page and generated a report with suggested fixes.',
      ],
      [
        'What I learned',
        'A completed test run can still miss bugs. Starting with known faults gave us a way to check what the agent had overlooked.',
      ],
      [
        'Design documentation',
        'The software requirements specification includes use cases, data flow, entity relationship, sequence and activity diagrams.',
      ],
    ],
    skills: 'AI agents, LLM integration, Gemini, Claude',
  },
  {
    id: 'devfolio',
    title: 'DevFolio',
    area: 'Developer hiring platform',
    year: '2025',
    description:
      'Developers add GitHub links and upload project images. Recruiters search by skills and experience. Admins have a separate role.',
    details: [
      [
        'How it works',
        'The MERN app supports one-to-five-star ratings and uses JWT and bcrypt for authentication. The interface uses React 19.',
      ],
      [
        'A smaller upload flow',
        'We wanted developers to upload entire project folders. Supporting that proved difficult, so we kept the code on GitHub and let developers share a repository link alongside their images.',
      ],
    ],
    stack:
      'React.js, Vite, Tailwind CSS, Framer Motion, Radix UI, React Router, Node.js, Express.js, MongoDB, JWT, bcrypt',
  },
  {
    id: 'jarvis',
    title: 'Jarvis',
    area: 'Windows voice assistant',
    year: '2024 – 2025',
    description:
      'A Windows assistant that listens for a wake word offline and responds to spoken commands.',
    details: [
      [
        'Voice pipeline',
        'Vosk detects the wake word, Google handles speech recognition and OpenRouter connects to an LLM for chat. Speech output runs asynchronously.',
      ],
      [
        'Commands',
        'Launch apps, control media and power, or ask about the weather and battery level.',
      ],
      [
        'The cost of always listening',
        'I set Jarvis to start with Windows so I could say its name at any time. On my laptop with 4 GB of RAM, the background listener put enough pressure on memory to slow the whole machine.',
      ],
    ],
    stack: 'Python, Vosk, OpenRouter',
    skills: 'LLM integration',
  },
  {
    id: 'compiler',
    title: 'Tiny Compiler & VM',
    area: 'Compiler construction',
    year: '2024',
    description:
      'A compiler and stack-based virtual machine built from scratch with 14 custom instructions.',
    details: [
      [
        'From source to stack',
        'A PLY lexer and parser turn source into an abstract syntax tree. The bytecode generator translates that tree into instructions for the stack VM. A Tkinter interface ties the steps together.',
      ],
      ['Language features', 'Variables, arithmetic, strings, print, if / elif / else and jumps.'],
      [
        'Beyond the compiler',
        'One challenge came after the VM worked. I wanted to launch the desktop app with a single click on an icon, which meant figuring out how to package the compiler and its interface together.',
      ],
    ],
    stack: 'Python, PLY, Tkinter',
  },
  {
    id: 'harmonic',
    title: 'HarmonicMatch',
    area: 'Song recognition',
    year: '2024',
    description: 'Find a song by humming its melody.',
    details: [
      [
        'Audio matching',
        'The system extracts MFCC and Chroma features and uses FastDTW to match sequences that vary in timing.',
      ],
    ],
    stack: 'Python, Scikit-learn, FastDTW',
  },
  {
    id: 'tourism',
    title: 'Tourism Management System',
    area: 'Database design',
    year: '2024',
    description:
      'A desktop application backed by a MySQL database with 12 entities normalized to third normal form.',
    details: [
      [
        'Database',
        'The project includes stored procedures, 12 complex queries, an entity relationship diagram and a data dictionary.',
      ],
    ],
    stack: 'Python, Tkinter, MySQL, SQL',
    skills: 'Schema design, Normalization, Stored procedures',
  },
  {
    id: 'scheduler',
    title: 'Round Robin Scheduler',
    area: 'CPU simulation',
    year: '2024',
    description:
      'A CPU scheduler simulator with a live Gantt chart that shows how processes share time.',
    stack: 'Python, Tkinter',
  },
  {
    id: 'ttt',
    title: 'Tic Tac Toe',
    area: 'Assembly game',
    year: '2024',
    description: 'A game of noughts and crosses written in x86 Assembly using MASM and Irvine32.',
    stack: 'x86 Assembly, MASM, Irvine32',
  },
  {
    id: 'snake',
    title: 'Snake and Ladder',
    area: 'Console game',
    year: '2023',
    description: 'A Windows console game that lets players save a match and load it again.',
    stack: 'C++, Windows Console',
  },
]
for (const project of projects) {
  project.tags = project.stack.split(', ')
  project.used = [...project.tags, ...(project.skills?.split(', ') || [])]
  project.links = rawLinks.split(/\r?\n/).flatMap((line) => {
    const match = line.match(/^([a-z][a-z0-9_-]*)\.(github|demo)=(https:\/\/\S+)\s*$/)
    if (!match || match[1] !== project.id || !URL.canParse(match[3])) return []
    return [[match[2] === 'github' ? 'GitHub' : 'Live demo', match[3]]]
  })
}

export const stages = [
  [
    'Observe',
    'Gemini 2.5 Vision identifies controls and reads the page layout.',
    'Page elements',
    'Image · Search field · Search button',
  ],
  [
    'Plan',
    'The agent generates a test plan for the page it just observed.',
    'JSON test plan',
    '{ "target": "Search button", "check": "accessible name" }',
  ],
  [
    'Execute',
    'Playwright inspects the button in the browser.',
    'Accessibility check',
    'Role = button  /  Accessible name = empty',
  ],
  [
    'Analyze',
    'The agent turns the failed check into a bug report.',
    'Sample bug report',
    'Search button has no accessible name. A screen reader cannot announce its purpose. Add a label such as “Search”.',
  ],
]
export const skills = {
  Languages: 'Python, JavaScript, C++, SQL, x86 Assembly',
  Frontend:
    'React.js, HTML5, CSS3, Tailwind CSS, Framer Motion, React Router, Radix UI, Responsive design',
  Backend: 'Node.js, Express.js, FastAPI, Flask, REST APIs, JWT, Supabase Auth',
  'AI / ML':
    'Machine Learning, Deep Learning, NLP, LLM integration, AI agents, Generative AI, Prompt engineering, Fine-tuning, HuggingFace Transformers, mBERT, XLM-RoBERTa, Scikit-learn, Pandas, NumPy, Matplotlib',
  'AI APIs': 'Gemini, Claude, OpenRouter',
  Databases:
    'PostgreSQL, MySQL, MongoDB, SQLAlchemy, Mongoose, Schema design, Normalization, Query optimization, Stored procedures',
  'Testing & tools':
    'Playwright, Selenium, Postman, Docker, Docker Compose, Git, GitHub, Linux (Ubuntu)',
}
export const researchStatus =
  'Both preprints were submitted to the Journal of Data Mining & Digital Humanities as of 28 December 2026. Neither has been peer reviewed.'
export const papers = [
  {
    title:
      'Beyond Raw Deduplication: A Provenance and Evaluation Audit of a Project-Derived Hinglish Sentiment Corpus',
    meta: '2026 · Sole author',
    description:
      'An audit of 18,631 Hinglish rows comparing TF-IDF logistic regression, BiLSTM and multilingual BERT over five seeds.',
    url: 'https://doi.org/10.5281/zenodo.25676672',
    code: 'https://github.com/JalalUrRahman12/Sentiment-Analysis-of-Code-Switched-Urdu-English-Social-Media-Text-Using-Multilingual-Transformer-M',
  },
  {
    title:
      'Learning to Detect Recruitment Fraud: A Critical Review of Dataset Lineage, Evaluation, and Decision Support',
    meta: '2026 · Critical narrative review',
    description:
      'A review of 13 studies on recruitment fraud, tracing where datasets came from and how the studies evaluated decisions. No model was trained.',
    url: 'https://doi.org/10.5281/zenodo.23854291',
  },
]
