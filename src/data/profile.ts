// Everything a visitor reads lives here. Edit this file, not the components.
// Values in [BRACKETS] are placeholders waiting for real details.

export type Rank = 'S' | 'A' | 'B' | 'C'

export interface Mission {
  id: string
  rank: Rank
  title: string
  status: string
  summary: string
  stack: string[]
  links: { label: string; href: string }[]
  report: {
    objective: string
    approach: string[]
    hardestPart?: string
    outcome: string
  }
}

export interface Technique {
  kanji: string
  name: string
  tools: string[]
  proof: string
}

export interface Stage {
  when: string
  title: string
  desc: string
}

export interface Stat {
  label: string
  value: number // 0 to 5
}

export const profile = {
  name: 'Excel',
  handle: 'exceldprogrammer',
  tagline:
    'Chunin-level full-stack AI engineer. I build things people actually use: AI planners, real stores, real payments.',
  className: 'Chunin · Full-stack AI engineer',
  base: 'Lagos State, Nigeria',
  status: 'Open to missions',
  licenceNo: 'NO. 0x2026',
  // Cloudinary crops this to a 4:5 head-and-shoulders shot
  photo: 'https://res.cloudinary.com/dozc0eyhu/image/upload/c_crop,g_north_west,w_0.56,h_0.568,x_0.183,y_0.15/c_fill,w_448,h_560/q_auto/v1797535156/IMG_6156_s5hnsi.jpg',
  about:
    "I'm a developer who learns by shipping, and I'm still curious about everything in tech. I started with HTML exercises, moved into Node and Python backends, and have since graduated to React. Now I build full products end to end, from the database migration to the payment webhook to the AI that plans your day.",
  email: 'itzexcelemeke@gmail.com',
  // Web3Forms delivers each message to the inbox the access key was created for.
  // The key is public by design: it can only send to that inbox.
  // With formEndpoint empty, the form opens the visitor's email app instead.
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: 'ede56e4c-0949-44d3-9c6f-7ceb6864244c',
  resumeUrl: '', // e.g. '/resume.pdf' placed in /public
  links: {
    github: 'https://github.com/exceldprogrammer',
    linkedin: '', // e.g. 'https://www.linkedin.com/in/you'
  },
}

export const stats: Stat[] = [
  { label: 'Backend', value: 5 },
  { label: 'Frontend', value: 4 },
  { label: 'Data', value: 4 },
  { label: 'DevOps', value: 4 },
  { label: 'AI', value: 3 },
  { label: 'Design', value: 3 },
]

export const missions: Mission[] = [
  {
    id: 'planx',
    rank: 'S',
    title: 'planx',
    status: 'Live · Render',
    summary:
      'Tell it what you want from the year; AI breaks it into a small plan for each day, and a streak keeps you going. Installable as a phone app.',
    stack: ['FastAPI', 'React', 'TypeScript', 'Postgres', 'Docker', 'PWA'],
    links: [
      { label: 'Live demo', href: '[PLANX_URL]' },
      { label: 'Code', href: 'https://github.com/exceldprogrammer/planx' },
    ],
    report: {
      objective:
        'Turn a vague yearly goal into something you can act on today, and keep people coming back.',
      approach: [
        'FastAPI backend with Postgres and Alembic migrations, shipped in Docker on Render.',
        'An AI step that breaks a goal into daily tasks, with a streak to reward consistency.',
        'React + TypeScript frontend, installable as a PWA so it lives on the home screen.',
      ],
      hardestPart: '[What was hardest to get right, and how you solved it.]',
      outcome: '[Who uses it, or what you learned shipping it.]',
    },
  },
  {
    id: 'shed',
    rank: 'S',
    title: 'Shed',
    status: 'Live demo · Render',
    summary:
      'A weight-loss app that works with any cuisine. Log meals by photo or text with AI, follow rule-based workout plans and keep your streak alive.',
    stack: ['React 19', 'Node API', 'Supabase', 'AI vision', 'Render'],
    links: [{ label: 'Live demo', href: 'https://shed-api-r1i3.onrender.com/' }],
    report: {
      objective:
        'Help people lose weight without giving up the food they actually eat, whatever their cuisine.',
      approach: [
        'Meal logging by photo or typed description, with AI working out what was eaten.',
        'Rule-based workout plans and streaks that keep people consistent.',
        'A React web app that adapts to phone, tablet and desktop, backed by its own API and a Supabase database.',
      ],
      hardestPart: '[What was hardest to get right, and how you solved it.]',
      outcome:
        'The December demo is live. Next up: an admin view of every account and plan, then the full v1 within six weeks. Offline sync, push notifications and a premium tier follow in v1.1.',
    },
  },
  {
    id: 'jarvis',
    rank: 'S',
    title: 'Jarvis',
    status: 'Version 4 · Desktop',
    summary:
      'A voice assistant that lives on your own computer. Say "Hi Jarvis" and it talks back, opens apps, controls the mouse and remembers what matters, with the AI running locally.',
    stack: ['Python', 'Ollama', 'Qwen', 'sherpa-onnx', 'Piper', 'openWakeWord'],
    links: [{ label: 'Code', href: 'https://github.com/exceldprogrammer/jarvis' }],
    report: {
      objective:
        'A personal assistant you can speak to like a friend, without sending your conversations to the cloud.',
      approach: [
        'Wake word, speech recognition, language model and voice all run on the computer, so it works offline after setup.',
        'It keeps a memory in plain text files, starts conversations itself and watches for things like a low battery or news you care about.',
        'It writes and tests its own Python skills, and asks before deleting files or running code that touches files or the network.',
      ],
      outcome:
        'Version 4 is built, with setup scripts for Windows, Mac and Linux and an automated test suite.',
    },
  },
  {
    id: 'collared',
    rank: 'A',
    title: 'Collared',
    status: 'Live · Store',
    summary:
      'An online shirt store for Covenant University students, with Paystack payments, an admin panel and locked-down security headers.',
    stack: ['React', 'Express', 'Postgres', 'Paystack', 'Vercel', 'Render'],
    links: [
      { label: 'Visit store', href: 'https://collared-rho.vercel.app/' },
      { label: 'Code', href: 'https://github.com/exceldprogrammer/collared' },
    ],
    report: {
      objective: 'A real store that takes real money, safely.',
      approach: [
        'Express API on Render with Postgres and node-pg-migrate.',
        'Paystack checkout with a verified webhook to confirm each payment.',
        'React client on Vercel, admin panel for orders and stock, strict security headers.',
      ],
      hardestPart: '[What was hardest to get right, and how you solved it.]',
      outcome: '[Orders taken, or what you learned running it.]',
    },
  },
  {
    id: 'bible-365',
    rank: 'A',
    title: 'Bible 365',
    status: 'Live · Vercel',
    summary:
      'Finish the Bible in 2027, a few chapters a day. It builds a balanced daily reading plan, reminds you at the times you choose and keeps your streak.',
    stack: ['Preact', 'TypeScript', 'Supabase', 'Postgres', 'Web Push', 'PWA'],
    links: [
      { label: 'Live site', href: 'https://bible-365-ashen.vercel.app/' },
      { label: 'Code', href: 'https://github.com/exceldprogrammer/Bible-365' },
    ],
    report: {
      objective: 'Make reading the whole Bible in a year feel manageable, and help people keep going.',
      approach: [
        'A planner that mixes Old Testament, New Testament and a Psalm or Proverb from Monday to Saturday, balancing days by word count.',
        "Push reminders scheduled inside Postgres in each person's own time zone, which stop once the day's reading is done.",
        'Google sign-in and row-level security through Supabase, plus an admin page, in an app you can add to your home screen.',
      ],
      outcome: 'Live on Vercel, with the King James and World English versions built in.',
    },
  },
  {
    id: 'records',
    rank: 'C',
    title: 'Student records',
    status: 'Complete',
    summary:
      'The same record system built twice, in Python and in Java, to compare how each language handles data and structure.',
    stack: ['Python', 'Java', 'OOP'],
    links: [{ label: 'Repos', href: 'https://github.com/exceldprogrammer?tab=repositories' }],
    report: {
      objective: 'Learn two languages properly by solving the same problem in both.',
      approach: [
        'Same feature list in each: add, search, update and report on students.',
        'Compared classes, typing and file handling side by side.',
      ],
      hardestPart: '[What surprised you about one language versus the other.]',
      outcome: 'A clear sense of when each language fits.',
    },
  },
]

export const trainingLog = [
  'To-do list',
  'Countdown timer',
  'Dice game',
  'Drum kit',
  'Tin Dog landing page',
  'Band name generator',
]

export const techniques: Technique[] = [
  {
    kanji: '土',
    name: 'Backend',
    tools: ['Node', 'Express', 'FastAPI', 'Python'],
    proof: 'APIs for planx and Collared, payment webhooks, input validation with zod.',
  },
  {
    kanji: '風',
    name: 'Frontend',
    tools: ['React', 'TypeScript', 'Vite', 'Tailwind'],
    proof: 'Two production React apps, one installable as a PWA.',
  },
  {
    kanji: '水',
    name: 'Data',
    tools: ['PostgreSQL', 'Alembic', 'node-pg-migrate'],
    proof: 'Schema migrations and parameterised queries in both flagship apps.',
  },
  {
    kanji: '雷',
    name: 'Ship it',
    tools: ['Docker', 'Render', 'Vercel', 'Neon'],
    proof: 'Deployed and running, with health checks and env validation.',
  },
]

export const stages: Stage[] = [
  { when: '2025', title: 'Academy', desc: 'HTML, CSS and JS exercises: drum kit, dice game, landing pages.' },
  { when: 'Mid 2026', title: 'Backend arc', desc: 'Node, Express, middleware, public APIs.' },
  { when: 'Sep 2026', title: 'Graduated to React', desc: 'From plain JS pages to React apps with real state and routing.' },
  { when: 'Oct 2026', title: 'Two languages', desc: 'Student record systems in Java and Python.' },
  { when: 'Nov 2026', title: 'GDG AI track', desc: 'Machine learning foundations with Google Developer Groups.' },
  { when: 'Dec 2026', title: 'Shipped', desc: 'planx, Collared and Shed go live.' },
]

/** A link is real when it is set and not a [PLACEHOLDER]. */
export const isRealLink = (href: string) => href !== '' && !href.startsWith('[')
