/*
 * ============================================================================
 *  YOUR RESUME LIVES HERE
 * ============================================================================
 *  Everything the chat assistant and the Classic View show comes from this
 *  file. To make the site yours:
 *
 *   1. Edit PROFILE below (name, title, tagline shown in the sidebar/welcome).
 *   2. Replace each chunk's `markdown` with your own content. Keep chunks
 *      modular: one role / project / degree per chunk, starting with a
 *      `### Heading`, followed by bullets. No "Hi, here's my..." filler; the
 *      chat engine adds the conversational intro and outro for you.
 *   3. Fill `keywords` with every word a visitor might type to find that
 *      chunk: tech names ("python", "kubernetes"), synonyms ("job", "role"),
 *      and action verbs ("built", "led", "scaled"). Lowercase, single words
 *      work best.
 *   4. Set `priority`: lower numbers show first within a category
 *      (e.g. most recent job = 1).
 *   5. Add or delete chunks freely; `id` just has to be unique.
 * ============================================================================
 */

export type ChunkCategory = 'about' | 'experience' | 'projects' | 'skills' | 'education' | 'contact'

export interface ResumeChunk {
  id: string
  category: ChunkCategory
  title: string
  keywords: string[] // Synonyms, tech names, action verbs (e.g., ['built', 'app', 'react', 'portfolio'])
  priority: number // Used to sort multiple matched chunks logically (lower = first)
  markdown: string // Strictly modular markdown (### Title + bullets, no conversational filler)
}

// >>> PASTE YOUR NAME, TITLE AND ONE-LINE INTRO HERE
export const PROFILE = {
  name: 'Alex Rivera',
  title: 'Senior Software Engineer',
  tagline:
    "I'm Alex, a full-stack engineer who builds fast, reliable products. Ask me anything about my work, or pick a prompt below.",
}

export const resumeChunks: ResumeChunk[] = [
  // ==========================================================================
  // >>> ABOUT: paste a short bio. Returned for greetings like "hi" / "who are you".
  // ==========================================================================
  {
    id: 'about-me',
    category: 'about',
    title: 'About Me',
    keywords: ['about', 'bio', 'yourself', 'summary', 'background', 'introduce', 'who'],
    priority: 1,
    markdown: `### Alex Rivera · Senior Software Engineer
- 7+ years building web platforms, developer tooling, and data-heavy products.
- Comfortable across the stack: **TypeScript/React** on the front, **Go** and **Python** on the back, Postgres and Kubernetes underneath.
- Care deeply about performance, clean APIs, and mentoring engineers.
- Based in San Francisco, CA, and open to remote-first teams.`,
  },

  // ==========================================================================
  // >>> EXPERIENCE: one chunk per role. Most recent role gets priority 1.
  // ==========================================================================
  {
    id: 'exp-northwind',
    category: 'experience',
    title: 'Senior Software Engineer @ Northwind Labs',
    keywords: ['northwind', 'senior', 'lead', 'platform', 'go', 'golang', 'kubernetes', 'react', 'typescript', 'led', 'scaled', 'current', 'job', 'role'],
    priority: 1,
    markdown: `### Senior Software Engineer · Northwind Labs
*2022 – Present · San Francisco, CA*
- Led a team of 5 to rebuild the core billing platform in **Go**, cutting p99 latency by 62%.
- Designed an event-driven pipeline on **Kafka** + **Kubernetes** processing 40M events/day.
- Shipped a **React/TypeScript** design system adopted by 12 product teams.
- Mentored 6 engineers through promotion; ran the backend interview loop.`,
  },
  {
    id: 'exp-brightpath',
    category: 'experience',
    title: 'Software Engineer @ BrightPath',
    keywords: ['brightpath', 'fullstack', 'python', 'django', 'react', 'aws', 'postgres', 'built', 'startup', 'job', 'role'],
    priority: 2,
    markdown: `### Software Engineer · BrightPath
*2019 – 2022 · Remote*
- Built the customer analytics dashboard (**React**, **Python/Django**, **PostgreSQL**) used by 3k+ businesses.
- Migrated infrastructure to **AWS** (ECS, RDS, Terraform), reducing hosting costs by 35%.
- Introduced CI/CD with GitHub Actions, taking deploys from weekly to 20+ per day.`,
  },
  {
    id: 'exp-acme',
    category: 'experience',
    title: 'Junior Developer @ Acme Digital',
    keywords: ['acme', 'junior', 'intern', 'javascript', 'node', 'php', 'agency', 'first', 'job', 'role'],
    priority: 3,
    markdown: `### Junior Developer · Acme Digital
*2017 – 2019 · Austin, TX*
- Delivered 20+ client websites and e-commerce stores in **JavaScript**, **Node.js**, and PHP.
- Wrote the agency's first automated test suite, catching regressions before client demos.`,
  },

  // ==========================================================================
  // >>> PROJECTS: one chunk per project. Tag tech names in keywords so that
  //    "What Python projects have you done?" finds the right ones.
  // ==========================================================================
  {
    id: 'proj-ledgerlens',
    category: 'projects',
    title: 'LedgerLens: Personal Finance Analyzer',
    keywords: ['ledgerlens', 'python', 'fastapi', 'pandas', 'finance', 'data', 'analytics', 'api'],
    priority: 1,
    markdown: `### LedgerLens: Personal Finance Analyzer
- A **Python** + **FastAPI** service that categorizes bank transactions with rule-based and fuzzy matching.
- Uses **pandas** for monthly trend reports; 1.2k GitHub stars.
- [View on GitHub](https://github.com/your-username/ledgerlens)`,
  },
  {
    id: 'proj-promptfolio',
    category: 'projects',
    title: 'Promptfolio: This Website',
    keywords: ['promptfolio', 'portfolio', 'react', 'typescript', 'vite', 'tailwind', 'frontend', 'website', 'chat'],
    priority: 2,
    markdown: `### Promptfolio: This Website
- An AI-style chat portfolio that runs 100% client-side with a deterministic \`fuse.js\` matching engine.
- Built with **React**, **TypeScript**, **Tailwind CSS**, and Framer Motion.
- [View source](https://github.com/your-username/promptfolio)`,
  },
  {
    id: 'proj-shipyard',
    category: 'projects',
    title: 'Shipyard: Tiny Deploy CLI',
    keywords: ['shipyard', 'go', 'golang', 'cli', 'docker', 'devops', 'deploy', 'tooling'],
    priority: 3,
    markdown: `### Shipyard: Tiny Deploy CLI
- A single-binary **Go** CLI that builds Docker images and rolls them out to a VPS with zero downtime.
- Used by ~300 indie developers; featured on Hacker News.
- [View on GitHub](https://github.com/your-username/shipyard)`,
  },
  {
    id: 'proj-sketchsense',
    category: 'projects',
    title: 'SketchSense: Doodle Classifier',
    keywords: ['sketchsense', 'machine', 'learning', 'ml', 'ai', 'pytorch', 'python', 'model', 'vision'],
    priority: 4,
    markdown: `### SketchSense: Doodle Classifier
- Trained a small CNN in **PyTorch** to recognize hand-drawn sketches at 91% accuracy.
- Exported to ONNX and runs in the browser via WebAssembly, with no server needed.`,
  },

  // ==========================================================================
  // >>> SKILLS: usually one chunk. Put every tech name in keywords.
  // ==========================================================================
  {
    id: 'skills-main',
    category: 'skills',
    title: 'Technical Skills',
    keywords: ['typescript', 'javascript', 'react', 'node', 'go', 'golang', 'python', 'django', 'fastapi', 'postgres', 'sql', 'redis', 'kafka', 'docker', 'kubernetes', 'aws', 'terraform', 'frontend', 'backend'],
    priority: 1,
    markdown: `### Technical Skills
- **Languages:** TypeScript, JavaScript, Go, Python, SQL
- **Frontend:** React, Next.js, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Django, FastAPI, gRPC, REST
- **Data & Infra:** PostgreSQL, Redis, Kafka, Docker, Kubernetes, AWS, Terraform
- **Practices:** System design, CI/CD, observability, code review, mentoring`,
  },

  // ==========================================================================
  // >>> EDUCATION & CERTIFICATIONS: one chunk per degree or cert.
  // ==========================================================================
  {
    id: 'edu-degree',
    category: 'education',
    title: 'B.S. Computer Science',
    keywords: ['degree', 'university', 'college', 'bachelor', 'computer', 'science', 'school', 'ut', 'austin'],
    priority: 1,
    markdown: `### B.S. Computer Science · University of Texas at Austin
*2013 – 2017*
- Focus on distributed systems and human-computer interaction.
- Teaching assistant for Data Structures (2 semesters).`,
  },
  {
    id: 'edu-certs',
    category: 'education',
    title: 'Certifications',
    keywords: ['certification', 'certified', 'aws', 'kubernetes', 'cka', 'cloud', 'cert'],
    priority: 2,
    markdown: `### Certifications
- AWS Certified Solutions Architect – Associate (2023)
- Certified Kubernetes Application Developer (CKAD) (2022)`,
  },

  // ==========================================================================
  // >>> CONTACT: your email and links. Use real Markdown links.
  // ==========================================================================
  {
    id: 'contact-main',
    category: 'contact',
    title: 'Contact Info',
    keywords: ['contact', 'email', 'reach', 'hire', 'linkedin', 'github', 'twitter', 'message', 'connect', 'touch'],
    priority: 1,
    markdown: `### Get in Touch
- **Email:** [alex@example.com](mailto:alex@example.com)
- **LinkedIn:** [linkedin.com/in/your-username](https://linkedin.com/in/your-username)
- **GitHub:** [github.com/your-username](https://github.com/your-username)`,
  },
]
