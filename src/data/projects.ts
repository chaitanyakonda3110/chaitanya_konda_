import type { Project } from './types'

const GH = 'https://github.com/chaitanyakonda3110'

export const projects: Project[] = [
  // ───────────────────────────────────────────── IGRIS
  {
    slug: 'igris',
    name: 'IGRIS',
    tagline: 'Integrated General Reasoning Intelligence System: a local-first AI desktop companion',
    category: 'Applied AI · Personal Project',
    period: 'Jul 2026 – present',
    status: { label: 'Active development · v0.1 for personal use', tone: 'amber' },
    tech: ['Python', 'FastAPI', 'LangGraph', 'SQLite', 'ChromaDB', 'Ollama', 'Gemini', 'React', 'TypeScript', 'Electron', 'faster-whisper', 'Tesseract OCR'],
    cover: 'assets/projects/igris/plan-trace.webp',
    icon: 'assets/projects/igris/icon.webp',
    accent: '#ff6a4d',
    featured: true,
    overview:
      'IGRIS is a private AI operating companion I built for my own use. It runs on my own machine. It remembers my projects, searches my documents by meaning, reads my calendar and email deadlines, and can carry out desktop tasks. Everything sits behind a transparent, click-through HUD overlay instead of a normal chat window. It is a single-user system, not a public product.',
    problem:
      'General chat assistants forget context between sessions, cannot act on my own machine, and send everything to the cloud. I wanted an assistant that knows my work, acts locally, explains each decision, and keeps working when a cloud provider is slow or down.',
    objective:
      'Build a modular agent around one explainable loop (understand, retrieve, plan, act, verify, respond). Any interface, whether overlay, voice or Telegram, should be an equal client of the same backend, with no shortcuts around the API.',
    role: [
      'Sole designer and developer: architecture, backend, planner, tools, frontend, desktop shell and packaging.',
      'Wrote and maintain the architecture plan, roadmap and state audit. These separate what is built from what is planned.',
      'Diagnosed latency and reliability problems from live runs and recorded each root cause in session logs.',
    ],
    architecture: {
      title: 'One core, many interfaces',
      caption: 'Simplified from the project’s own architecture plan and state audit.',
      lanes: [
        {
          name: 'Interfaces',
          steps: [
            { label: 'HUD overlay', note: 'Electron + React' },
            { label: 'Voice client', note: 'wake word · STT · TTS' },
            { label: 'Telegram', note: 'allow-listed' },
            { label: 'Fleet dashboard', note: 'device presence' },
          ],
        },
        { name: 'Platform API', steps: [{ label: 'FastAPI · HTTP + SSE', note: 'per-device auth, streaming plan trace' }] },
        {
          flow: true, name: 'Core loop',
          steps: [
            { label: 'Understand', note: 'regex intent fast-path' },
            { label: 'Retrieve', note: 'facts + docs' },
            { label: 'Plan', note: 'LangGraph' },
            { label: 'Execute', note: 'tools / sub-agents' },
            { label: 'Verify', note: 'retry edge' },
            { label: 'Respond', note: 'streamed' },
          ],
        },
        {
          name: 'Capabilities',
          steps: [
            { label: 'Tool registry', note: '60+ tools' },
            { label: 'Sub-agents', note: 'file · docs · web · browser · data · coding · vision · system' },
            { label: 'Google Workspace', note: 'Gmail · Calendar · Drive · Docs · Sheets' },
          ],
        },
        {
          name: 'Memory & models',
          steps: [
            { label: 'SQLite + ChromaDB', note: 'facts, history, vectors' },
            { label: 'LLM router', note: 'Gemini → NVIDIA NIM → local Ollama' },
            { label: 'Security agent', note: 'post-hoc audit' },
          ],
        },
      ],
      loopNote: 'A failed verification re-enters planning with the failure attached. Simple requests (time, open an app) skip the planning LLM call entirely.',
    },
    gallery: [
      { src: 'assets/projects/igris/plan-trace.webp', alt: 'IGRIS chat with live plan trace', caption: 'Chat with the Developer-Mode plan trace: intent, model, per-stage timings, memory hits and privacy class.', kind: 'desktop' },
      { src: 'assets/projects/igris/dashboard.webp', alt: 'IGRIS dashboard', caption: 'Dashboard: connected devices, per-model rate limits, tool-execution console and hardware stats.', kind: 'desktop' },
      { src: 'assets/projects/igris/agent-network.webp', alt: 'IGRIS agent network view', caption: 'Agent network: the master planner and its specialised sub-agents.', kind: 'desktop' },
      { src: 'assets/projects/igris/hud-overlay.webp', alt: 'IGRIS HUD overlay', caption: 'Transparent always-on-top HUD with proactive deadline check-ins and a system log.', kind: 'desktop' },
      { src: 'assets/projects/igris/overlay-chat.webp', alt: 'IGRIS overlay chat', caption: 'Overlay chat surfacing an important email reminder.', kind: 'desktop' },
    ],
    features: [
      { title: 'Agentic planner loop', detail: 'A LangGraph state machine with an intent fast-path, a verification retry edge and real delegation to scoped sub-agents.', status: 'built' },
      { title: 'Hybrid LLM routing', detail: 'Cloud-first cascade (Gemini → NVIDIA NIM → local Ollama) with RPM/RPD quota tracking, graceful tier degradation and a provider circuit breaker.', status: 'built' },
      { title: 'Persistent memory & semantic search', detail: 'Structured facts, browsable conversation history, document chunks in ChromaDB, OCR for scans, and an event-driven file index.', status: 'built' },
      { title: 'Transparent HUD overlay', detail: 'Click-through Electron overlay with a customisable HUD, streamed per-stage plan trace and mid-generation cancellation.', status: 'built' },
      { title: 'Voice runtime', detail: 'Wake-word scoring with VAD confirmation, faster-whisper STT, Kokoro TTS and barge-in. Ships as a frozen Windows executable.', status: 'built' },
      { title: 'Telegram & fleet manager', detail: 'Telegram as a peer client; multi-device presence and a capability contract that sends steps only to devices able to run them.', status: 'built' },
      { title: 'Google Workspace connectors', detail: 'OAuth-based Gmail, Calendar, Drive, Docs and Sheets tools, with clear handling of expired tokens.', status: 'built' },
      { title: 'Security audit agent', detail: 'Reviews each executed turn afterwards and flags (does not block) unexpected actions, false claims, or personal facts shared with third parties.', status: 'built' },
      { title: 'Custom “Hey IGRIS” wake word', detail: 'Sample-recording and evaluation scaffolding exist; the trained classifier does not yet. A stand-in model is in use.', status: 'in-progress' },
      { title: 'Rate limiting (hardening pass)', detail: 'Auth, constant-time token comparison and encrypted credentials are done. Rate limiting is still open.', status: 'in-progress' },
      { title: 'More interfaces (web, Android, CLI)', detail: 'The architecture allows them without changes to the core. They will be added only when there is a real need.', status: 'planned' },
      { title: 'Vision beyond OCR', detail: 'Local object / UI-element detection is explicitly deferred and not currently planned.', status: 'planned' },
    ],
    challenges: [
      {
        challenge: 'Planning calls were hard-wired to the local model. With a 39-tool manifest, one planning call took 44.5 s and returned a plan unrelated to the request.',
        solution: 'Routed planning through the same provider cascade as responses. The same request now completes in about 7 s with the correct tool selected.',
      },
      {
        challenge: 'Any turn that used a tool was silently pinned to the local model, overriding the configured provider. Checking Gmail took 60–70 s.',
        solution: 'Removed the lock so tool turns follow normal routing precedence, with local only as the deepest fallback. Response time for the same check fell to about 15 s.',
      },
      {
        challenge: 'Small local models lose planning quality quickly as the number of tools grows.',
        solution: 'Consolidated related capabilities into single action-dispatched tools (for example, one system_control tool instead of eight).',
      },
      {
        challenge: 'An unconfirmed “Wi-Fi disconnect” call actually dropped the machine’s connection, and it did not reconnect by itself.',
        solution: 'Added confirmation gating first, then replaced it deliberately with a post-hoc Security Agent. I document honestly that this agent flags actions; it does not prevent them.',
      },
    ],
    outcomes: [
      '685 backend tests across 79 files plus 126 voice-client tests, per the Sep 2026 state audit.',
      'Packaged as a Windows installer (v0.1.0), with a production mode supervised by Electron and a health watchdog.',
      'Used daily for schedules, deadline check-ins and email triage, as the screenshots show.',
      '96 commits between Jul and Dec 2026.',
    ],
    links: [{ label: 'Source code', href: `${GH}/igris`, kind: 'github' }],
  },

  // ───────────────────────────────────────────── Quick commerce research
  {
    slug: 'quick-commerce-research',
    name: 'Quick Commerce Research',
    tagline: 'Dark-store location feasibility, delivery performance and dynamic pricing: customer satisfaction in Bengaluru quick commerce',
    category: 'Academic Research · Operations',
    period: 'Nov 2026 – present · PGDM Research Study 1',
    status: { label: 'Proposal stage · not yet published', tone: 'blue' },
    tech: ['Survey design', 'Google Forms + Apps Script', 'Python / R', 'Regression', 'Chi-square', 'Break-point analysis', 'Thematic coding'],
    accent: '#6ee7d2',
    featured: true,
    overview:
      'An empirical research proposal, co-authored with B. Ranjeeth Naik under the guidance of Prof. Reena Y A (Department of Operations & SCM, MSRIM). It studies how distance from the nearest dark store, late deliveries, missing items and extra fees affect satisfaction and reorder intention on Blinkit, Zepto and Amazon Now in Bengaluru.',
    problem:
      'Store distance, product availability, operating conditions and fees all affect quick-commerce service. It is still unclear how much each one drives satisfaction and repurchase in Bengaluru, and at what distance delivery starts to suffer. Operators therefore have little guidance on which issue to fix first, or whether an extra dark store would help.',
    objective:
      'Measure on-time and complete-order rates by platform. Compare how delay, missing items and fees relate to satisfaction and reorder intention. Estimate “effective service reach”, the distance beyond which delivery performance and satisfaction fall sharply, including at peak hours and in rain. Use dark-store interviews to judge whether an additional store would improve service in a selected area.',
    role: [
      'Co-author: framed the research gap, objectives, hypotheses (H1–H8) and conceptual framework.',
      'Built a literature matrix and curated a final reference list from ProQuest and Scopus searches.',
      'Designed the customer questionnaire, the Google Form generated by Apps Script, and the dark-store interview guide.',
    ],
    architecture: {
      title: 'Conceptual framework',
      caption: 'Redrawn from Figure 1 of the research proposal. H-labels map to the hypotheses.',
      lanes: [
        { name: 'Driver', steps: [{ label: 'Distance to nearest dark store', note: 'H4 · H5 · H7' }] },
        {
          name: 'Service performance',
          steps: [
            { label: 'Late delivery', note: 'H2 · H4' },
            { label: 'Missing / substituted items', note: 'H2' },
            { label: 'Dynamic pricing', note: 'delivery, handling & surge fees · H3a/b' },
          ],
        },
        { flow: true, name: 'Outcomes', steps: [{ label: 'Customer satisfaction' }, { label: 'Reorder intention' }] },
        {
          name: 'Context',
          steps: [
            { label: 'Peak hours', note: 'H6a' },
            { label: 'Rain', note: 'H6b' },
            { label: 'Basket value · platform' },
            { label: 'Store interviews + location scorecard', note: 'O4 · H8' },
          ],
        },
      ],
    },
    gallery: [],
    features: [
      { title: 'Research design', detail: 'Cross-sectional and mixed-methods: a customer survey (target 250–300 respondents, up to three recent orders each) plus 5–6 semi-structured interviews with dark-store supervisors.' },
      { title: 'Sampling', detail: 'Purposive and snowball sampling in 2–3 Bengaluru areas where all three platforms operate, with a 25–30 response pilot. The sample is non-probability, so results are not presented as city-representative.' },
      { title: 'Planned analysis', detail: 'Descriptive statistics, chi-square proportion tests, regression with fee × delay, distance × peak and distance × rain interactions, break-point / decay analysis, and thematic coding of interviews.' },
      { title: 'Ethics', detail: 'Voluntary participation with consent first. No names, emails or exact addresses are recorded. AI use is declared in the proposal.' },
    ],
    challenges: [
      {
        challenge: 'Prior studies examine late delivery, missing items, fees and distance one at a time, mostly outside India.',
        solution: 'Combined them in a single customer-level model, compared across three platforms in one city.',
      },
      {
        challenge: 'Dark-store supervisors may be hard to reach for interviews.',
        solution: 'Fallback respondents are planned: ex-employees, fleet managers, brand representatives or local grocers.',
      },
    ],
    outcomes: [
      'Research proposal and panel presentation prepared for Research Study 1.',
      'Expected contribution: a customer-side measure of “effective service reach” for dark stores, plus a ranking of which service failure hurts satisfaction most.',
      'Shortlisted target journals include the International Journal of Logistics Systems and Management, and Vikalpa.',
    ],
    links: [],
  },

  // ───────────────────────────────────────────── CrackTheOps
  {
    slug: 'cracktheops',
    name: 'CrackTheOps',
    tagline: 'A campus-scale operations treasure hunt: six operations puzzles, physical clue cards and one live platform',
    category: 'Event Platform · Operations',
    period: 'Sep 2026',
    status: { label: 'Shipped · used live on 16 Sep 2026', tone: 'green' },
    tech: ['React 18', 'Vite', 'Firebase Firestore', 'Firebase Auth', 'GitHub Actions', 'GitHub Pages'],
    cover: 'assets/projects/cracktheops/admin-control.webp',
    accent: '#7ee36b',
    featured: true,
    overview:
      'CrackTheOps was the inaugural event of OpsChain Matrix, the Operations & Supply Chain club I lead as President. Teams of four shared a laptop and solved six operations and supply-chain problems. Each correct answer revealed a hint to a clue card hidden on campus, and the card’s code unlocked the next stage. The final stage led to a physical treasure. I built the whole game platform.',
    problem:
      'We needed a fair, tamper-resistant way to run a physical-plus-digital hunt for several teams at once. It had to give organisers live visibility and cost nothing to host.',
    objective:
      'Give students hands-on exposure to operations problem-solving in a competitive format, run on a zero-cost serverless platform that an organiser can operate from one screen.',
    role: [
      'Co-ordinated the event as club President, alongside the Vice President, eight volunteers and the faculty coordinator.',
      'Designed the game mechanics and built the full platform: participant flow, admin control centre, Firestore rules and the deployment pipeline.',
    ],
    architecture: {
      title: 'Game flow',
      lanes: [
        { flow: true, name: 'Start', steps: [{ label: 'Check-in card', note: 'Stage-1 token' }, { label: 'Enter token' }, { label: 'Solve ops puzzle' }] },
        { flow: true, name: 'Loop × 5', steps: [{ label: 'Hint + photo unlocked' }, { label: 'Search campus' }, { label: 'Find next card' }] },
        { flow: true, name: 'Climax', steps: [{ label: 'Stage 6 puzzle', note: 'same for all teams' }, { label: 'Treasure clue' }, { label: 'Submit treasure token' }, { label: 'Winner stamped', note: 'first valid submission' }] },
      ],
    },
    gallery: [
      { src: 'assets/projects/cracktheops/admin-control.webp', alt: 'CrackTheOps admin control centre', caption: 'Admin control centre after the event: hunt state, leaderboard and winner.', kind: 'desktop' },
      { src: 'assets/projects/cracktheops/admin-teams.webp', alt: 'CrackTheOps team management table', caption: 'Live team table with progress, status and per-team actions.', kind: 'desktop' },
      { src: 'assets/projects/cracktheops/poster.webp', alt: 'CrackTheOps event poster', caption: 'Event poster.', kind: 'poster' },
    ],
    features: [
      { title: 'Per-team tokens & randomised paths', detail: 'Each team gets six unique stage tokens (ambiguous characters excluded) and a randomised order of stages 1–5, created with an atomic Firestore counter.' },
      { title: 'Admin lifecycle controls', detail: 'Start, end and soft-reset the hunt, plus a hint editor, an in-browser question uploader and a confirmation-guarded hard purge.' },
      { title: 'Live leaderboard & podium', detail: 'Ranked by winner, then stages solved, then earliest completion. Includes a ceremony podium and one-click CSV export.' },
      { title: 'Zero-cost architecture', detail: 'An in-browser canvas pipeline compresses images to under ~300 KB and stores them in Firestore, so the paid storage tier is never needed.' },
      { title: 'Resilient participant UX', detail: 'Box-per-character token input, zoomable scenario graphics, session recovery and fullscreen mode.' },
    ],
    challenges: [
      {
        challenge: 'Firebase Storage needs a paid billing tier.',
        solution: 'Compressed images client-side and stored them as data URLs inside Firestore documents.',
      },
      {
        challenge: 'Puzzle answers must not sit in the public repository.',
        solution: 'The question bank is rebuilt at deploy time from a GitHub Actions secret.',
      },
    ],
    outcomes: [
      '6 teams registered and 5 participated (20 students). Four teams cleared all six stages.',
      'Winner decided by the first valid treasure submission; prize presented by the Head of IQAC.',
      'Event documented in an official report from the Department of Operations & SCM.',
    ],
    links: [{ label: 'Source code', href: `${GH}/cracktheops`, kind: 'github' }],
  },

  // ───────────────────────────────────────────── Data Escape Room
  {
    slug: 'data-escape-room',
    name: 'Data Escape Room',
    tagline: '“Can you escape in time?” A real-time, multi-team data-puzzle competition',
    category: 'Event Platform · Analytics',
    period: 'Aug 2026',
    status: { label: 'Shipped · deployed on GitHub Pages', tone: 'green' },
    tech: ['React 18', 'Vite', 'Firebase Firestore', 'Firebase Auth', 'GitHub Actions', 'GitHub Pages'],
    cover: 'assets/projects/data-escape-room/poster.webp',
    accent: '#c084fc',
    overview:
      'An escape-room competition for the Analytics Club at MS Ramaiah Institute of Management. Teams of three solve five data and logic “locks” against one synchronised 45-minute clock that the admins control live. I led the build as Team Lead.',
    problem:
      'Running a timed analytics competition fairly across many teams needs one authoritative clock, per-team penalties, cheat deterrence and instant results. Doing that by hand on paper or spreadsheets would not work.',
    objective:
      'Deliver a zero-maintenance platform that organisers can run from a projector, with fair tie-breaking and exportable results.',
    role: ['Team Lead: designed and built the platform, its security rules and the CI/CD pipeline, and wrote the event-day runbook.'],
    architecture: {
      title: 'Isolated-timer model',
      caption: 'Team remaining time = global remaining time − that team’s hint penalties.',
      lanes: [
        { name: 'Admin (/admin)', steps: [{ label: 'Master timer', note: 'start · pause · reset · finish' }, { label: 'Team ops', note: 'reinstate · disqualify · reset' }, { label: 'Podium + CSV' }] },
        { name: 'Firebase', steps: [{ label: 'gameState/main', note: 'server-anchored clock' }, { label: 'teams/{id}', note: 'atomic solves & hints' }, { label: 'Security rules', note: 'one-way state transitions' }] },
        { name: 'Teams', steps: [{ label: '5 locks', note: 'zoomable data puzzles' }, { label: 'Hints', note: '−5 min each' }, { label: 'Anti-cheat lockdown', note: 'blur / copy-paste' }] },
      ],
    },
    gallery: [{ src: 'assets/projects/data-escape-room/poster.webp', alt: 'Data Escape Room poster', caption: 'Event poster for the Analytics Club.', kind: 'poster' }],
    features: [
      { title: 'Synchronised countdown', detail: 'One global clock anchored to a server timestamp. Hint penalties affect only the team that used the hint.' },
      { title: 'Anti-cheat lockdown', detail: 'Auto-disqualification on tab or window switch (with a 1-second grace buffer), copy/paste blocked, and an admin “reinstate” safety valve.' },
      { title: 'Fair tie-breaking', detail: 'Ranked by locks solved, then by server timestamp of reaching that count. Disqualified teams always rank last.' },
      { title: 'Tamper-resistant rules', detail: 'Firestore rules allow solved and hint flags to move only from false to true, and penalties only to increase.' },
    ],
    challenges: [
      {
        challenge: 'Participants could change their device clocks to win tie-breaks.',
        solution: 'Solve timestamps use Firebase request.time on the server, not client time.',
      },
      {
        challenge: 'An OS notification could disqualify an honest team for “leaving the tab”.',
        solution: 'Added a 1-second grace buffer and an admin reinstate action.',
      },
    ],
    outcomes: ['Deployed via GitHub Actions to GitHub Pages, with puzzle answers injected from a repository secret at build time.'],
    links: [
      { label: 'Live app', href: 'https://chaitanyakonda3110.github.io/dataescaperoom/', kind: 'live' },
      { label: 'Source code', href: `${GH}/dataescaperoom`, kind: 'github' },
    ],
  },

  // ───────────────────────────────────────────── AI Vault
  {
    slug: 'ai-vault',
    name: 'AI Vault',
    tagline: 'An offline-first, encrypted personal vault you can talk to',
    category: 'Mobile & Desktop App · Security',
    period: 'May 2026',
    status: { label: 'v3.0.0 · Windows & Android builds', tone: 'green' },
    tech: ['Flutter', 'Dart', 'AES-256-GCM', 'PBKDF2-HMAC-SHA256', 'Local NLP', 'Biometrics'],
    icon: 'assets/projects/ai-vault/icon.webp',
    accent: '#93c5fd',
    overview:
      'AI Vault stores passwords, credentials and private notes encrypted on the device. You can add, find, edit and delete them through a ChatGPT-style chat, by voice, or manually. It needs no internet connection and makes no calls to any cloud AI.',
    problem:
      'Password managers are form-driven, and cloud AI assistants are the wrong place for secrets. I wanted conversational access to private data with no cloud dependency at all.',
    objective:
      'Combine strong local encryption with a deterministic, offline assistant that understands natural requests, and never reveals a secret without an explicit user action.',
    role: ['Sole developer: app architecture, encryption layer, offline assistant, UI and Windows / Android release builds.'],
    architecture: {
      title: 'Offline assistant pipeline',
      lanes: [
        { flow: true, name: 'Request', steps: [{ label: 'Prompt', note: 'chat or voice' }, { label: 'Intent router' }, { label: 'Trusted vault action layer', note: 'save · update · delete · reveal' }] },
        { flow: true, name: 'Understanding', steps: [{ label: 'Local memory resolver' }, { label: 'Local retrieval', note: 'aliases, typo tolerance' }, { label: 'Response composer' }] },
        { name: 'Storage', steps: [{ label: 'Master password', note: 'PBKDF2-HMAC-SHA256 · 310k iterations' }, { label: 'AES-256-GCM', note: 'encrypted local store' }, { label: 'Auto-lock', note: 'inactivity / background' }] },
      ],
    },
    gallery: [],
    features: [
      { title: 'Guided creation', detail: 'Multi-turn slot filling asks only for missing fields and never saves an incomplete entry. “Cancel” clears the draft safely.' },
      { title: 'Retrieval that never writes', detail: 'Questions like “What is my Gmail pass?” only search the vault. Passwords stay hidden until revealed or copied.' },
      { title: 'Vault health', detail: 'Flags weak, reused or username-less entries without printing any secret value.' },
      { title: 'Note intelligence', detail: 'Local summarisation and action-item extraction from notes.' },
      { title: 'Biometric unlock & auto-lock', detail: 'Face ID / fingerprint on supported devices; locks automatically on inactivity or when backgrounded.' },
      { title: 'Bundled local LLM', detail: 'Prototyped on Windows, then removed from the release (see challenges).', status: 'planned' },
    ],
    challenges: [
      {
        challenge: 'A bundled local LLM made the Windows installer hundreds of MB larger and still missed basic intents.',
        solution: 'Replaced it with a compact, trained intent and retrieval layer that covers the common vault flows.',
      },
      {
        challenge: '“Delete this entry” could match unrelated notes containing the word “this”.',
        solution: 'Contextual commands now resolve against the open entry before any global search.',
      },
    ],
    outcomes: ['Windows installer, plus a signed Android APK and App Bundle. The iOS project is prepared for Xcode builds.'],
    links: [{ label: 'Source code', href: `${GH}/ai_vault`, kind: 'github' }],
  },

  // ───────────────────────────────────────────── Smart Inventory
  {
    slug: 'smart-inventory',
    name: 'Smart Inventory & Supply Chain Optimisation',
    tagline: 'EOQ, reorder points, safety stock and demand forecasting for small businesses',
    category: 'Operations Analytics · Web App',
    period: 'May 2026',
    status: { label: 'Complete · runs locally', tone: 'green' },
    tech: ['Python', 'Flask', 'MySQL', 'SQLAlchemy', 'pandas', 'NumPy', 'Bootstrap 5', 'Chart.js'],
    icon: 'assets/projects/smart-inventory/logo.webp',
    accent: '#f5c27a',
    featured: true,
    overview:
      'A multi-tenant web app for small businesses to manage inventory, suppliers and purchase orders. Replenishment decisions come from standard operations-research formulas instead of guesswork.',
    problem:
      'Small businesses often track stock in spreadsheets and reorder reactively. That leads to stock-outs, overstock and lost sales.',
    objective: 'Bring forecasting, EOQ-based replenishment and low-stock alerts into a single dashboard, with each business’s data isolated.',
    role: ['Sole developer: data model, optimisation logic, REST API and UI.'],
    architecture: {
      title: 'Decision logic',
      lanes: [
        { name: 'Inputs', steps: [{ label: 'Daily sales' }, { label: 'Supplier lead time' }, { label: 'Ordering & holding cost' }] },
        { name: 'Models', steps: [{ label: 'Forecast', note: '3-period moving average · SES' }, { label: 'EOQ', note: '√(2DS / H)' }, { label: 'Safety stock', note: 'Z·σ·√L, Z = 1.65 (≈95%)' }, { label: 'Reorder point' }] },
        { name: 'Actions', steps: [{ label: 'Low-stock alerts' }, { label: 'Purchase orders' }, { label: 'KPI dashboard' }] },
      ],
    },
    gallery: [],
    features: [
      { title: 'Operations research built in', detail: 'EOQ calculator, reorder point and safety stock for every product.' },
      { title: 'Per-account data isolation', detail: 'Self-service sign-up and a business profile (industry, currency). Each user sees only their own data.' },
      { title: 'Forecasting', detail: 'Moving-average and simple exponential smoothing forecasts per product.' },
      { title: 'REST API', detail: 'Product, dashboard-summary, forecast and alert endpoints.' },
    ],
    challenges: [
      {
        challenge: 'Sparse sales history makes annual demand estimates unstable.',
        solution: 'Annualise from average daily demand and keep the forecasting window configurable.',
      },
    ],
    outcomes: ['Working Flask application with a seeded demo data option and schema reset tooling.'],
    links: [{ label: 'Source code', href: `${GH}/smart-inventory-ops`, kind: 'github' }],
  },

  // ───────────────────────────────────────────── Stratify AI
  {
    slug: 'stratify-ai',
    name: 'Stratify AI',
    tagline: 'An AI business decision-support system: upload data, get KPIs, anomalies and explained insights',
    category: 'Business Intelligence · Prototype',
    period: '2026',
    status: { label: 'MVP prototype · in development', tone: 'amber' },
    tech: ['FastAPI', 'MySQL', 'Alembic', 'pandas', 'Gemini API', 'JWT', 'React', 'Tauri', 'Flutter (earlier UI)'],
    icon: 'assets/projects/stratify/logo.webp',
    accent: '#a5b4fc',
    overview:
      'A decision-support backend that validates and cleans uploaded CSV or XLSX business data, calculates KPIs, detects anomalies, produces a moving-average forecast, and turns the results into AI insight cards and a context-limited chat.',
    problem: 'Small teams have data but no analyst to turn it into decisions.',
    objective: 'Automate the first pass of business analysis, from data-quality checks to KPIs and plain-language insight.',
    role: ['Sole developer: API, schema and migrations, analytics pipeline and LLM provider layer. Migrated the client from Flutter to React + Tauri.'],
    gallery: [],
    features: [
      { title: 'Data intake', detail: 'CSV/XLSX validation, cleaning, column metadata and quality checks.' },
      { title: 'Analytics', detail: 'pandas-based KPI calculation, anomaly detection and moving-average forecasting.' },
      { title: 'AI layer', detail: 'Gemini-first, modular LLM provider for insight cards and chat limited to the uploaded context.' },
      { title: 'Desktop client', detail: 'React + Tauri desktop wrapper.', status: 'in-progress' },
    ],
    challenges: [],
    outcomes: ['Working MVP backend with Swagger docs; frontend migration under way.'],
    links: [],
  },

  // ───────────────────────────────────────────── Chay Bank
  {
    slug: 'chay-bank',
    name: 'Chay Bank',
    tagline: 'A digital-banking web app with secure sessions and self-service recovery',
    category: 'Web App · FinTech practice',
    period: 'Feb 2026',
    status: { label: 'Complete · learning project', tone: 'zinc' },
    tech: ['Python', 'Flask', 'PostgreSQL', 'Psycopg 3', 'Bootstrap 5'],
    accent: '#86efac',
    overview:
      'A dark-themed banking web app covering registration, authenticated sessions, a credit balance with deposit and withdrawal, credential recovery and profile management. It handles simulated credits only, never real money.',
    problem: 'A practice build to learn how authentication, session security and transactional updates fit together in a web app.',
    objective: 'Implement core retail-banking flows with sensible security defaults.',
    role: ['Sole developer.'],
    gallery: [],
    features: [
      { title: 'Session security', detail: 'Logout after 5 minutes of inactivity, and a boot ID that invalidates stale sessions when the server restarts.' },
      { title: 'Privacy mode', detail: 'Balance masked by default, with a reveal toggle.' },
      { title: 'Overdraft protection', detail: 'Withdrawals are checked against the available balance.' },
      { title: 'Recovery centre', detail: 'Email and password resets verified with registered details.' },
    ],
    challenges: [],
    outcomes: [
      'Delivered a working end-to-end banking flow: registration, login, deposits, withdrawals, credential recovery and profile management.',
      'Sessions end after 5 minutes of inactivity and are invalidated whenever the server restarts.',
      'Overdraft checks stop any withdrawal larger than the available balance.',
    ],
    links: [{ label: 'Source code', href: `${GH}/chay_bank`, kind: 'github' }],
  },

  // ───────────────────────────────────────────── Brake pads
  {
    slug: 'organic-brake-pads',
    name: 'Organic Composite Brake Pads',
    tagline: 'Asbestos-free brake pads reinforced with orange- and banana-peel fibre',
    category: 'Mechanical Engineering · B.Tech Final Project',
    period: '2022 – 2023',
    status: { label: 'Completed · April 2023', tone: 'zinc' },
    cover: 'assets/projects/brake-pads/hardness-samples.webp',
    coverKind: 'photo',
    tech: ['Composite materials', 'Epoxy resin', 'Rockwell hardness testing', 'Pin-on-disc wear testing'],
    accent: '#fdba74',
    overview:
      'A four-member final-year project at V R Siddhartha Engineering College. We developed organic composite materials to replace carcinogenic asbestos fibre in brake pads.',
    problem: 'Asbestos fibre in brake pads is carcinogenic, so safe organic alternatives are needed.',
    objective: 'Formulate and test brake-pad composites using agricultural waste as reinforcement.',
    role: ['Team member: literature review, formulation, sample fabrication and testing.'],
    gallery: [
      { src: 'assets/projects/brake-pads/hardness-samples.webp', alt: 'Six brake-pad samples prepared for the hardness test', caption: 'Hardness-test samples: three with orange-peel powder (top), three with banana-peel powder (bottom).', kind: 'photo' },
      { src: 'assets/projects/brake-pads/hardness-chart.webp', alt: 'Chart comparing hardness of the six compositions', caption: 'Hardness by composition. EP35B25 (banana peel) peaked at 81.66.', kind: 'poster' },
      { src: 'assets/projects/brake-pads/wear-chart.webp', alt: 'Chart comparing wear of the six compositions', caption: 'Wear by composition. Banana-peel samples wore far less (26–37 µm).', kind: 'poster' },
      { src: 'assets/projects/brake-pads/wear-samples.webp', alt: 'Pin samples prepared for the wear test', caption: 'Pin samples for the wear test.', kind: 'photo' },
    ],
    features: [
      { title: 'Formulation', detail: 'Reinforcement 20–30%, binder 30–40%, fillers 17.5% and friction modifiers 22.5%.' },
      { title: 'Six compositions', detail: 'Epoxy 40/35/30% with reinforcement 20/25/30%, made once with orange-peel and once with banana-peel powder (EP40O20 … EP30B30).' },
      { title: 'Hardness testing', detail: 'Rockwell hardness, three trials per sample, averaged.' },
      { title: 'Wear testing', detail: 'Pin-on-disc rig measuring wear, coefficient of friction and frictional force over time.' },
    ],
    challenges: [],
    outcomes: [
      'Best sample, EP35B25 (banana peel): 81.66 HRB hardness and 26 µm wear, the highest hardness and lowest wear of all six.',
      'Optimum mix: 25% reinforcement with 35% epoxy, for both orange- and banana-peel samples.',
      'Banana-peel samples outperformed orange-peel samples on both hardness and wear.',
    ],
    links: [],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
