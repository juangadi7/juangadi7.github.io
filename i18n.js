/* Selector de idioma: la web se escribe en español y esto la pasa al inglés.
   Abre siempre en español salvo que el visitante haya elegido inglés antes o el enlace lleve ?lang=en. */
(() => {
  const EN = {
    'nav.p': 'Projects', 'nav.m': 'How I work', 'nav.c': 'Contact',
    h1: 'I automate processes with software and artificial intelligence.',
    intro1: 'I’m a qualified Industrial Robotics and Automation technician and I’m studying Web Application Development in Seville. I bring one habit from industry: every process should be measurable, repeatable and fixable when it fails.',
    intro2: 'I’m looking for a company where I can apply this to its day-to-day work.',
    proj: 'Projects',
    'so.what': 'An AI agent collects requests and n8n records them without duplicating anything.',
    'so.desc': 'It runs live: you talk to the agent and instantly see every n8n node with its timing, the row in Google Sheets and the alert on Telegram. A stable ID means nothing is duplicated even if the customer retries or two submissions arrive at once. The failures you can’t trigger from the web (Sheets down, Telegram blocked) are recorded with their real runs.',
    'so.stack': 'Agentplace (GPT-6 Luna), n8n on Render, Postgres on Supabase, Google Sheets API and Telegram',
    'vs.what': 'Short videos made by AI agents that learn from their own numbers.',
    'vs.desc': 'A team of agents finds ideas that already worked, writes, adds a voice, edits and reviews each video; then it schedules itself. It can be used by hand, one video at a time, or left on autopilot every day. The key is the loop: it measures every video with the YouTube API, works out what performs and turns it into rules the next video has to follow.',
    'vs.stack': 'Electron, React, TypeScript and Python, with Claude Code agents',
    'vs.l1': 'See how it works',
    'bj.what': 'An automation that reads customer messages and routes them on its own.',
    'bj.desc': 'Each message comes in through a webhook, the AI classifies it (type, urgency, customer details and a draft reply), it is saved as a ticket and the right department is notified on Telegram. If it is urgent or a complaint, the manager is alerted too. Tested with 25 real messages: all 25 classified correctly, and the AI mistakes I found and fixed are documented.',
    'bj.stack': 'n8n, Gemini API, Telegram and JavaScript',
    'mv.what': 'A product website for a fictional luxury watchmaker.',
    'mv.desc': 'The watch is drawn in SVG and shows the visitor’s real time. As you scroll, it comes apart in 3D piece by piece (crystal, hands, dial, case, the movement with its turning wheels, rotor and caseback) and reassembles, using only CSS and JavaScript. You can also change the dial colour live, and it has an appointment form that validates the data.',
    'mv.stack': 'HTML, 3D CSS, JavaScript and SVG, no libraries',
    'co.what': 'Automates managing short clips for TikTok, YouTube and Instagram.',
    'co.desc': 'It imports the videos produced by my own pipeline, decides what to post on each channel and tracks views day by day. It includes an automatic study of each channel that explains which videos work and which don’t. It is a desktop app; the web demo uses the same interface with sample data.',
    'co.stack': 'Electron, React, TypeScript and SQLite, with around 290 tests',
    'rd.what': 'A study app with spaced repetition.',
    'rd.desc': 'I built it to prepare for my course exams: quizzes, ordering and numeric-answer exercises, searchable notes and a mode where the AI marks your explanations. What you get wrong comes back sooner and what you get right is spaced out.',
    'rd.stack': 'HTML, CSS and JavaScript, no dependencies',
    'l.demo': 'View the demo', 'l.live': 'Try it live', 'l.code': 'View the code', 'l.web': 'View the website',
    'm.t': 'How I work with AI',
    'm1.t': 'When to use it',
    m1: 'To speed up repetitive work, prototype and learn faster. I don’t use it where I can’t check the result or where I need to understand something in depth.',
    'm2.t': 'How to apply it',
    m2: 'I give it clear context, ask for small steps and review everything it produces: tests, screenshots, test data. Nothing goes to production without being tested.',
    'm3.t': 'With judgement',
    m3: 'AI multiplies what you already know. That’s why I keep learning the fundamentals: to know when it’s wrong.',
    path: 'Background',
    'p1.t': 'Higher Vocational Diploma in Industrial Robotics and Automation',
    p1: 'Programmable logic controllers with TIA Portal, industrial processes and system debugging.',
    'p2.t': 'Web Application Development <span>2026–2028</span>',
    p2: 'Higher vocational course in progress. Java, databases, markup languages and development environments.',
    'p3.t': 'Now',
    p3: 'Personal projects that automate real work, and looking for an internship or a job in web development and applied AI.',
    'c.t': 'Let’s talk?',
    'c.p': 'Message me on LinkedIn or browse the code on GitHub.',
    foot: 'Juan Gavira, Seville. Website hand-made with HTML and CSS; the fonts are Hanken Grotesk and Bodoni Moda (SIL OFL licence).',
  }
  const META_EN = {
    title: 'Juan Gavira · Automation with software and AI',
    description: 'Industrial Robotics technician and Web Application Development student in Seville. I automate processes with software and artificial intelligence.',
  }
  const ALT_EN = [
    'Live request demo: the agent chat next to the n8n console with every node, the Google Sheets row and the Telegram alert',
    'Video Studio statistics screen with a sample channel summary and what the AI sees',
    'Smart Inbox demo: a customer message classified by the AI as an urgent order and the alert that arrives on Telegram',
    'Mareval website homepage: a drawn watch showing the current time next to the title Calibre M-01',
    'Content OS statistics screen with daily views gained by a sample channel',
    'Repaso DAW home screen with pending questions and the Java and History modules',
  ]
  const ARIA_EN = ['Try the duplicate-free requests demo live', 'Open the Video Studio page', 'Open the Smart Inbox demo', 'Open the Mareval website', 'Open the Content OS demo', 'Open the Repaso DAW demo']

  // Guarda el español original para poder volver
  const nodos = [...document.querySelectorAll('[data-i18n]')]
  const ES = new Map(nodos.map((n) => [n, n.innerHTML]))
  const shots = [...document.querySelectorAll('.shot')]
  const altES = shots.map((a) => a.querySelector('img').alt)
  const ariaES = shots.map((a) => a.getAttribute('aria-label'))
  const desc = document.querySelector('meta[name="description"]')
  const metaES = { title: document.title, description: desc.content }
  const botones = [...document.querySelectorAll('.lang button')]

  function aplicar(lang) {
    const en = lang === 'en'
    document.documentElement.lang = lang
    nodos.forEach((n) => { n.innerHTML = en ? (EN[n.dataset.i18n] ?? ES.get(n)) : ES.get(n) })
    shots.forEach((a, i) => {
      a.querySelector('img').alt = en ? ALT_EN[i] ?? altES[i] : altES[i]
      a.setAttribute('aria-label', en ? ARIA_EN[i] ?? ariaES[i] : ariaES[i])
    })
    document.title = en ? META_EN.title : metaES.title
    desc.content = en ? META_EN.description : metaES.description
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)))
  }

  let elegido = 'es'
  try { elegido = localStorage.getItem('lang') || 'es' } catch {}
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'en' || q === 'es') elegido = q
  if (elegido === 'en') aplicar('en')
  else botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === 'es')))

  botones.forEach((b) => b.addEventListener('click', () => {
    aplicar(b.dataset.lang)
    try { localStorage.setItem('lang', b.dataset.lang) } catch {}
  }))
})()
