/* ==========================================================================
   CENTRALIZED PORTFOLIO DATA LAYER
   Rikkardo L. Tobing — Multi-disciplinary Technology Engineer
   Preserves 100% of verified project, story, experience & credential data.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  meta: {
    name: 'Rikkardo L. Tobing',
    role: 'Multi-disciplinary Technology Engineer',
    tagline: 'Beyond Code. Across Technology.',
    domain: 'https://www.rikkardotobing.my.id/',
    location: 'Jakarta, Indonesia',
    email: 'rikkardotobing1@gmail.com',
    phone: '+62 822-3174-5213',
    whatsappUrl: 'https://wa.me/6282231745213',
    linkedinUrl: 'https://id.linkedin.com/in/rikkardo-l-tobing',
    githubUrl: 'https://github.com/rikkardochaplin',
    resumeUrl: 'assets/data/Rikkardo L. Tobing - Resume.pdf',
    profileImg: 'assets/images/profile.png?v=15.2',
    profileWebp: 'assets/images/webp/profile.webp?v=15.2'
  },

  stats: [
    { value: '8+', label: 'B2B Trade Portals' },
    { value: '500K+', label: 'Annual Trade Visitors' },
    { value: '99.9%', label: 'Platform Uptime' },
    { value: '3+ Yrs', label: 'Enterprise Experience' }
  ],

  philosophy: [
    {
      number: '01',
      title: 'Build with Purpose',
      description: 'Every website, automation workflow, or backend service starts from a clear operational or business requirement — never technology for its own sake.'
    },
    {
      number: '02',
      title: 'Engineer for Reliability',
      description: 'Trade exhibitions, enterprise infrastructure, and registration systems cannot afford downtime during peak hours. Stability, backups, and monitoring come first.'
    },
    {
      number: '03',
      title: 'Solve Real Problems',
      description: 'From bridging legacy IBM AS/400 data to reducing kiosk downtime across exhibition halls, engineering value is measured by how effectively friction is removed.'
    },
    {
      number: '04',
      title: 'Stay Practical and Current',
      description: 'Keeping sharp across web architecture, cloud operations, security basics, and applied AI as production needs change.'
    }
  ],

  expertise: [
    {
      id: 'service-web',
      code: 'I · WEB ARCHITECTURE',
      icon: 'fa-solid fa-laptop-code',
      title: 'Web Development & Architecture',
      summary: 'Architecting and maintaining high-traffic WordPress multisite portals, custom CMS builds, responsive interfaces, and search-ready web platforms.',
      items: [
        'WordPress Development',
        'WordPress Multisite',
        'PHP Development',
        'JavaScript',
        'HTML5 and CSS3',
        'Responsive UI Development',
        'CMS Management',
        'Website Optimization',
        'Technical SEO'
      ]
    },
    {
      id: 'service-ops',
      code: 'II · INFRASTRUCTURE',
      icon: 'fa-solid fa-server',
      title: 'IT Infrastructure & Technical Support',
      summary: 'Delivering hands-on technical troubleshooting, network diagnostics, workstation readiness, and resilient enterprise IT operations for teams and live venues.',
      items: [
        'Hardware and Software Troubleshooting',
        'Network Troubleshooting',
        'IT Infrastructure Maintenance',
        'Operating System Installation',
        'Printer and Peripheral Support',
        'Technical Incident Resolution',
        'Enterprise IT Operations'
      ]
    },
    {
      id: 'service-cloud',
      code: 'III · CLOUD & SYSTEMS',
      icon: 'fa-solid fa-cloud',
      title: 'Cloud & Business Systems',
      summary: 'Supporting cloud administration, email security operations, CRM data synchronization, and enterprise application workflows across business teams.',
      items: [
        'Microsoft Azure',
        'Mimecast',
        'Cloud Administration',
        'Business Application Support',
        'System Integration',
        'Data and Reporting Operations'
      ]
    },
    {
      id: 'service-ai',
      code: 'IV · SOFTWARE & AI',
      icon: 'fa-solid fa-microchip',
      title: 'Software Engineering & Automation',
      summary: 'Building practical API services, relational databases, internal business tools, IoT device hubs, and document-grounded AI integrations.',
      items: [
        'Python',
        'FastAPI',
        'MySQL',
        'API Development',
        'Business Process Automation',
        'IoT Solutions',
        'AI Integration',
        'Application Development'
      ]
    }
  ],

  techStack: [
    {
      category: 'Web & CMS',
      icon: 'fa-solid fa-globe',
      items: ['WordPress Enterprise', 'WordPress Multisite', 'Next.js 14–16 (App Router)', 'React 18 / 19', 'Tailwind CSS v4', 'HTML5 / CSS3', 'Bootstrap 5', 'Chart.js / Recharts']
    },
    {
      category: 'Programming Languages',
      icon: 'fa-solid fa-code',
      items: ['PHP 8.x', 'JavaScript (ES6+)', 'TypeScript', 'Python 3.10+', 'SQL', 'Kotlin (Android Client)', 'RPG IV / ILE RPG (Sim)']
    },
    {
      category: 'AI & Python',
      icon: 'fa-solid fa-robot',
      items: ['FastAPI', 'Uvicorn', 'ReAct Agent Frameworks', 'Document RAG & PDF Extraction', 'Token Cost Metering ($/Rp)', 'Google Gemini / OpenAI API', 'ONNX Runtime (SFace)', 'YOLOv8 (Thesis)']
    },
    {
      category: 'Databases & Systems',
      icon: 'fa-solid fa-database',
      items: ['Supabase (PostgreSQL RLS)', 'Firebase (Auth & Firestore)', 'MySQL / MariaDB', 'SQLite / SQLAlchemy', 'IBM AS/400 DB2 (Sim)', 'WebSockets', 'REST APIs', 'CRM Synchronization']
    },
    {
      category: 'Cloud & Infrastructure',
      icon: 'fa-solid fa-cloud',
      items: ['Microsoft Azure', 'Cloud Hosting & Edge Functions', 'Mimecast', 'Cloudflare CDN', 'Nginx / Redis Caching', 'Docker', 'Hardware & Network Support', 'ESP8266 IoT']
    },
    {
      category: 'Operations & SEO',
      icon: 'fa-solid fa-chart-line',
      items: ['Technical SEO', 'Google PageSpeed Insights API', 'JSON-LD Structured Data', 'Core Web Vitals Tuning', 'GDPR Consent Workflows', 'Event IT Infrastructure', 'Incident Resolution', 'Data & Reporting Ops']
    },
    {
      category: 'Development Tools',
      icon: 'fa-solid fa-terminal',
      items: ['Git & GitHub', 'VS Code', 'Node.js', 'Vite', 'Zod & React Hook Form', 'Inngest', 'ExcelJS / jsPDF', 'Vitest / Three.js']
    }
  ],

  projects: [
    {
      id: 'pamerindo',
      title: 'PT Pamerindo Indonesia',
      badge: 'Flagship Corporate Portal',
      metaLine: 'Informa Markets Asia • B2B Corporate Portal',
      categories: ['web', 'enterprise'],
      categoryLabel: 'Web Development • Corporate Portal',
      shortDesc: 'The primary digital gateway for Indonesia’s leading trade exhibition organizer. Connects over 200 international events and 500,000+ yearly trade visitors with a fast, content-managed platform built for peak event traffic.',
      img: 'assets/images/project-pamerindo.png?v=15.2',
      webp: 'assets/images/webp/project-pamerindo.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.pamerindo.com',
      repoUrl: null,
      tags: ['Enterprise WordPress', 'PHP 8.x', 'Technical SEO', 'Multilingual CMS'],
      caseStudy: {
        overview: 'PT Pamerindo Indonesia is the central corporate digital gateway connecting over 200 international B2B trade events and serving 500,000+ yearly trade visitors across Southeast Asia.',
        background: 'As part of Informa Markets Asia, Pamerindo Indonesia operates flagship exhibitions across manufacturing, energy, laboratory technology, hospitality, and beauty sectors.',
        problem: 'High-volume seasonal exhibition launches generate concentrated surges in visitor, exhibitor, and media traffic while requiring consistent brand governance, multilingual content updates, and strong search visibility.',
        role: 'Web Developer & Data/Tech Support Executive responsible for website content management, CMS updates, system optimization, performance tuning, and technical SEO continuity.',
        approach: 'Built and maintained on an Enterprise WordPress stack with custom PHP 8.x templates, structured JSON-LD schema, caching layers, Cloudflare CDN delivery, and GDPR-compliant visitor consent workflows.',
        implementation: 'Coordinated ongoing CMS releases, asset optimization, security hardening, and cross-event directory linking across Pamerindo’s corporate and sector-specific exhibition portals.',
        results: 'Maintained 99.9% platform uptime across major exhibition cycles and contributed to a documented 30% improvement in site load speed across managed event platforms.',
        screenshots: [
          { src: 'assets/images/project-pamerindo.png?v=15.2', webp: 'assets/images/webp/project-pamerindo.webp?v=15.2', caption: 'PT Pamerindo Indonesia Corporate Portal' }
        ]
      },
    },
    {
      id: 'tixlantra',
      title: 'Tixlantra',
      badge: 'Full-Stack SaaS • Event Ticketing',
      metaLine: 'Next.js 16 • Supabase RLS • Resend • QR Check-In',
      categories: ['fullstack', 'enterprise', 'web'],
      categoryLabel: 'Full-Stack SaaS • Event Ticketing',
      shortDesc: 'Multi-event registration and cryptographic QR e-ticket platform with white-label client branding, payment proof confirmation, atomic check-in validation, and Excel export.',
      img: 'assets/images/project-tixlantra.png?v=15.2',
      webp: 'assets/images/webp/project-tixlantra.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://tixlantra.vercel.app',
      repoUrl: null,
      tags: ['Next.js 16', 'React 19', 'Supabase RLS', 'Resend', 'html5-qrcode', 'ExcelJS'],
      caseStudy: {
        overview: 'Tixlantra (part of the Lantra ecosystem) is a mobile-first multi-event registration and QR e-ticket platform built with Next.js 16 App Router, React 19, TypeScript, Supabase PostgreSQL with Row-Level Security, and Resend.',
        background: 'Built to serve multi-day B2B/B2C events requiring customizable client branding, both free instant tickets and paid manual-transfer verification, and reliable gate check-in.',
        problem: 'Event organizers struggle with race conditions at entrance scanners, inconsistent white-label registration flows, and manual Excel tracking across multi-gate venues.',
        role: 'Sole Full-Stack Engineer — designed the PostgreSQL schema & RLS policies, RPC check-in functions, Resend inline QR email delivery, and Tixlantra Scan camera portal.',
        approach: 'Used 32-byte base64url cryptographic ticket tokens, atomic Postgres partial unique indexes (1x check-in per paid event day), and Signed URL payment proof review.',
        implementation: 'Implemented /e/[slug] registration, /payment/[token] transfer upload, /ticket/[token] pass page, /admin/scan camera validator (html5-qrcode), and 2-sheet ExcelJS export.',
        results: 'Deployed live on Vercel (tixlantra.vercel.app) with Supabase RLS policies, atomic partial unique check-in constraints, and two-sheet ExcelJS attendee exports.',
        screenshots: [{ src: 'assets/images/project-tixlantra.png?v=15.2', webp: 'assets/images/webp/project-tixlantra.webp?v=15.2', caption: 'Tixlantra Multi-Event Ticketing Architecture' }]
      },
    },
    {
      id: 'kelantra',
      title: 'Kelantra',
      badge: 'Full-Stack SaaS • B2B Procurement',
      metaLine: 'Next.js 15 • Supabase RLS • Multi-Tenant Procurement',
      categories: ['fullstack', 'enterprise'],
      categoryLabel: 'Full-Stack SaaS • Procurement SaaS',
      shortDesc: 'Multi-tenant B2B procurement and vendor management SaaS with strict PostgreSQL Row-Level Security, multi-tier approval workflows, and Vitest tenant isolation tests.',
      img: 'assets/images/project-kelantra.png?v=15.2',
      webp: 'assets/images/webp/project-kelantra.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://kelantra.vercel.app',
      repoUrl: null,
      tags: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase RLS', 'Vitest', 'Zod'],
      caseStudy: {
        overview: 'Kelantra ("Control Every Purchase") is an enterprise multi-tenant B2B procurement and vendor management SaaS engineered with Next.js 15 App Router, TypeScript strict mode, and Supabase PostgreSQL.',
        background: 'Organizations running multi-department purchasing need strict tenant isolation, unique document numbering per company, and auditable approval hierarchies.',
        problem: 'Standard multi-tenant apps risk cross-organization data leaks if authorization only checks client-submitted organization IDs.',
        role: 'Lead Full-Stack Engineer — architected dual-layer authorization (Database RLS + Server Action guards), RBAC role matrix, and Vitest tenant isolation test suite.',
        approach: 'Every transactional table carries organization_id enforced by PostgreSQL RLS helpers (is_member_of_org, has_org_roles) alongside server-side getTenantContext() verification.',
        implementation: 'Built multi-tier purchase approval flows, private tenant Supabase Storage buckets, Platform Superadmin governance (/platform-admin), and React Hook Form + Zod validation.',
        results: 'Deployed at kelantra.vercel.app with passing Vitest tenant-isolation tests verifying zero cross-organization data access across RLS policies and Server Actions.',
        screenshots: [{ src: 'assets/images/project-kelantra.png?v=15.2', webp: 'assets/images/webp/project-kelantra.webp?v=15.2', caption: 'Kelantra Multi-Tenant Procurement Architecture' }]
      },
    },
    {
      id: 'fhi',
      title: 'Food & Hospitality Indonesia (FHI)',
      badge: 'B2B Exhibition',
      metaLine: 'JIEXPO Jakarta • 40,000+ Trade Attendees',
      categories: ['web'],
      categoryLabel: 'Web Development • B2B Exhibition',
      shortDesc: 'Premier trade platform for the F&B and HoReCa sectors, featuring digital exhibitor discovery, seminar schedules, and business matchmaking.',
      img: 'assets/images/project-fhi.png?v=15.2',
      webp: 'assets/images/webp/project-fhi.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.foodhospitalityindonesia.com',
      repoUrl: null,
      tags: ['WordPress Multisite', 'Event Engine', 'Exhibitor Directory'],
      caseStudy: {
        overview: 'Food & Hospitality Indonesia (FHI) is the flagship international B2B trade platform for the food, beverage, and HoReCa industries at JIEXPO Kemayoran, Jakarta.',
        background: 'Serving 700+ international exhibitors and 40,000+ trade attendees, FHI acts as the primary pre-show discovery and visitor registration hub.',
        problem: 'Large-scale trade expos experience intense registration spikes ahead of show dates and require accurate exhibitor directory search, seminar schedules, and responsive mobile access.',
        role: 'Web Development & Technical Support — managing CMS architecture, content updates, exhibitor modules, performance optimization, and live show readiness.',
        approach: 'Maintained on WordPress Multisite with structured exhibitor/matchmaking templates, lead capture integrations, and high-traffic caching tuning.',
        implementation: 'Executed continuous page updates, landing page rollouts, SEO metadata improvements, and pre-event load readiness checks.',
        results: 'Supports 40,000+ trade attendees and 700+ exhibitors per cycle at JIEXPO Jakarta.',
        screenshots: [
          { src: 'assets/images/project-fhi.png?v=15.2', webp: 'assets/images/webp/project-fhi.webp?v=15.2', caption: 'Food & Hospitality Indonesia (FHI) Portal' }
        ]
      },
    },
    {
      id: 'labindo',
      title: 'Lab Indonesia',
      badge: 'Scientific B2B',
      metaLine: 'ICE BSD • 22,000+ Attendees',
      categories: ['web'],
      categoryLabel: 'Web Development • Scientific B2B',
      shortDesc: 'Southeast Asia’s largest trade platform for laboratory technology and scientific instrumentation, equipped with searchable exhibitor catalogues.',
      img: 'assets/images/project-labindo.png?v=15.2',
      webp: 'assets/images/webp/project-labindo.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.lab-indo.com',
      repoUrl: null,
      tags: ['CMS Architecture', 'Exhibitor Directory', 'Technical SEO'],
      caseStudy: {
        overview: 'Lab Indonesia is Southeast Asia’s benchmark trade exhibition website for laboratory equipment, analytical systems, and scientific instrumentation at ICE BSD.',
        background: 'Connects over 22,000 researchers, laboratory managers, and international scientific manufacturers across regional markets.',
        problem: 'Technical buyers and scientific delegates need fast, structured search across specialized instrumentation categories alongside bilingual event information.',
        role: 'Web Developer — developed and maintained the modern site build for Lab Indonesia (as well as contributing to Lab Vietnam) with CMS customization and SEO tuning.',
        approach: 'Structured WordPress CMS architecture with searchable exhibitor directories, technical SEO schema, and optimized media pipelines.',
        implementation: 'Delivered new site updates, responsive layouts, exhibitor catalogue integration, and visitor analytics tracking.',
        results: 'Serves 22,000+ trade attendees and regional scientific exhibitors; contributed to overall 30% load speed improvement across managed event sites.',
        screenshots: [
          { src: 'assets/images/project-labindo.png?v=15.2', webp: 'assets/images/webp/project-labindo.webp?v=15.2', caption: 'Lab Indonesia Exhibition Platform' }
        ]
      },
    },
    {
      id: 'seolantra',
      title: 'Seolantra',
      badge: 'Full-Stack SaaS • Website Intelligence',
      metaLine: 'Next.js 16 • PageSpeed Insights API v5 • Inngest',
      categories: ['fullstack', 'web', 'ai'],
      categoryLabel: 'Full-Stack SaaS • SEO & Performance',
      shortDesc: 'Website performance, SEO, accessibility, and best-practices audit SaaS powered by Google PageSpeed Insights API v5, Inngest durable workflows, Recharts, and PDF reports.',
      img: 'assets/images/project-seolantra.png?v=15.2',
      webp: 'assets/images/webp/project-seolantra.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://seolantra.vercel.app',
      repoUrl: null,
      tags: ['Next.js 16', 'PageSpeed API v5', 'Inngest', 'Firebase', 'React-PDF'],
      caseStudy: {
        overview: 'Seolantra ("See deeper. Build better.") is a website intelligence SaaS running automated Mobile & Desktop Core Web Vitals, SEO, accessibility, and best-practices audits.',
        background: 'Created to streamline technical SEO and Lighthouse diagnostics across multiple managed exhibition and corporate domains.',
        problem: 'Manual PageSpeed checks across dozens of URLs are repetitive, hard to track over time, and difficult to package into executive PDF reports.',
        role: 'Full-Stack Developer — built the Next.js 16 App Router dashboard, Firebase Auth HttpOnly session cookie handling, Inngest background job orchestration, and PDF generator.',
        approach: 'Offloaded long-running PageSpeed Insights v5 API polling to durable Inngest workflows (/api/inngest) while persisting audit snapshots in Cloud Firestore.',
        implementation: 'Integrated OpenTelemetry instrumentation, Recharts trend graphs, @react-pdf/renderer executive reports, and accessible Zod-validated audit triggers.',
        results: 'Live at seolantra.vercel.app, running automated Mobile & Desktop PageSpeed v5 audits with durable background retries and downloadable React-PDF summaries.',
        screenshots: [{ src: 'assets/images/project-seolantra.png?v=15.2', webp: 'assets/images/webp/project-seolantra.webp?v=15.2', caption: 'Seolantra Website Intelligence Architecture' }]
      },
    },
    {
      id: 'nexusagent',
      title: 'NexusAgent & PamerAi Ecosystem',
      badge: 'Autonomous AI & Observability',
      metaLine: 'FastAPI • Python 3.10+ • ReAct Loop',
      categories: ['ai'],
      categoryLabel: 'AI & Automation • Agent Platform',
      shortDesc: 'AI engineering workspace featuring a ReAct reasoning agent, live token expense tracking in USD and IDR, a desktop developer companion, and a WhatsApp assistant grounded in exhibition PDFs.',
      img: 'assets/images/project-nexusagent.png?v=15.2',
      webp: 'assets/images/webp/project-nexusagent.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['FastAPI', 'Python 3.10+', 'ReAct Architecture', 'SQLite & Chart.js', 'WhatsApp Gateway'],
      caseStudy: {
        overview: 'NexusAgent & PamerAi combines a multi-step ReAct agent, real-time LLM token and cost tracking, a desktop developer helper with an inline file watcher, and the PamerAi exhibition WhatsApp assistant.',
        background: 'Designed to bring transparency to LLM token expenditure across multiple providers while providing practical developer automation and domain-grounded B2B exhibition customer support.',
        problem: 'Organizations adopting multiple LLM providers lack granular visibility into per-request token costs in local currency (IDR/USD), while event visitors frequently ask repetitive questions across exhibition schedules and PDFs.',
        role: 'Lead Architect & Full-Stack Developer — designed the FastAPI backend, ReAct reasoning loop, SQLite cost-metering database, Chart.js observability dashboard, Tkinter desktop companion, and PamerAi PDF RAG pipeline.',
        approach: 'Decoupled multi-tier architecture separating client interfaces (Web Dashboard, Tkinter Desktop GUI, Global Hotkey Overlay, Inline @ai File Watcher, WhatsApp Bot via whatsapp-web.js) from an asynchronous FastAPI/Uvicorn engine and dynamic tool registry.',
        implementation: 'Implemented thought-action-observation agent cycles, SQLAlchemy 2.0 token logging with dynamic pricing catalog conversion (USD to IDR), psutil/Win32 hardware telemetry endpoints, and PDF extraction grounding across 7 Pamerindo exhibition industry clusters.',
        results: 'Completed as an internal/local prototype supporting multi-provider routing (Gemini, OpenAI, Claude, Groq, Ollama), SQLite cost logs in USD/IDR, and PDF-grounded WhatsApp replies.',
        screenshots: [
          { src: 'assets/images/project-nexusagent.png?v=15.2', webp: 'assets/images/webp/project-nexusagent.webp?v=15.2', caption: 'NexusAgent Real-Time Observability Web Dashboard & Token Analytics' }
        ]
      },
    },
    {
      id: 'monitor-tablet',
      title: 'Enterprise IoT Remote Hub',
      badge: 'Enterprise IoT',
      metaLine: 'IoT & Tech Ops • Sub-200ms Remote Hub',
      categories: ['iot', 'enterprise'],
      categoryLabel: 'IoT & Technology Operations',
      shortDesc: 'Low-latency device administration hub providing real-time health telemetry and non-root remote control for 30+ Android tablets and Windows event kiosks.',
      img: 'assets/images/project-monitor-tablet-2.png?v=15.2',
      webp: 'assets/images/webp/project-monitor-tablet-2.webp?v=15.2',
      width: 720,
      height: 1280,
      liveUrl: null,
      repoUrl: null,
      tags: ['FastAPI', 'Kotlin', 'PyAutoGUI', 'Device Telemetry'],
      caseStudy: {
        overview: 'Enterprise IoT & Multi-Device Remote Monitoring System is a low-latency (sub-200ms) remote administration and telemetry hub built for Android tablets and Windows kiosks deployed across large-scale exhibition halls.',
        background: 'At major Pamerindo trade exhibitions, dozens of Android tablets and Windows PCs operate simultaneously as self-registration kiosks, exhibitor directories, and interactive hall displays.',
        problem: 'Field staff could not immediately detect frozen kiosks, battery drops, or network disconnects, and commercial Android tablets cannot be rooted while requiring remote troubleshooting across large exhibition halls.',
        role: 'System Architect & Developer — built the FastAPI central hub, native Kotlin/Jetpack Compose Android client, and multi-threaded Python Windows kiosk client.',
        approach: 'Asynchronous Client-Server architecture with in-memory screenshot caching, 100–150ms heartbeat/command polling, and conflated coroutine JPEG streaming.',
        implementation: 'Used Android AccessibilityService + MediaProjection API (no root required) on tablets, thread-isolated PyAutoGUI/psutil workers on Windows PCs, and percentage-normalized coordinates (0–100%) for DPI-accurate remote clicks and virtual keyboard control.',
        results: 'Built and tested with sub-200ms frame updates and under 2% CPU overhead on Windows kiosks, letting one technician monitor and recover hall devices from a single browser console.',
        screenshots: [
          { src: 'assets/images/project-monitor-tablet.png?v=15.2', webp: 'assets/images/webp/project-monitor-tablet.webp?v=15.2', caption: 'Multi-Slot IT Admin Telemetry Dashboard' },
          { src: 'assets/images/project-monitor-tablet-2.png?v=15.2', webp: 'assets/images/webp/project-monitor-tablet-2.webp?v=15.2', caption: 'Live Device Fleet Health & Battery Status' },
          { src: 'assets/images/project-monitor-tablet-3.png?v=15.2', webp: 'assets/images/webp/project-monitor-tablet-3.webp?v=15.2', caption: 'Interactive Remote Screen & Control Modal' },
          { src: 'assets/images/project-monitor-tablet-4.png?v=15.2', webp: 'assets/images/webp/project-monitor-tablet-4.webp?v=15.2', caption: 'Android Tablet Client & Connectivity State' }
        ]
      },
    },
    {
      id: 'cosmobeaute',
      title: 'Cosmobeauté Indonesia',
      badge: 'Beauty B2B',
      metaLine: 'ICE BSD • Aesthetic Tech Hub',
      categories: ['web'],
      categoryLabel: 'Web Development • Beauty & Aesthetics',
      shortDesc: 'The nation’s largest B2B beauty and aesthetic trade portal, tailored for supplier networking, brand showcases, and visitor registration.',
      img: 'assets/images/project-cosmobeaute.png?v=15.2',
      webp: 'assets/images/webp/project-cosmobeaute.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.cosmobeauteasia.com/indonesia/',
      repoUrl: null,
      tags: ['CMS Customization', 'Lead Capture', 'B2B Directory'],
      caseStudy: {
        overview: 'Cosmobeauté Indonesia is Indonesia’s largest B2B beauty, aesthetic technology, and salon distribution exhibition portal hosted at ICE BSD.',
        background: 'Connects aesthetic medical specialists, spa operators, and beauty distributors with international OEM/ODM manufacturers and equipment brands.',
        problem: 'Needed a dedicated, modernized Indonesian regional edition portal integrated with exhibitor lead capture and brand showcase workflows.',
        role: 'Web Developer — contributed to building and maintaining the Cosmobeauté Indonesia site, CMS templates, and lead capture workflows.',
        approach: 'Custom WordPress CMS modules supporting brand directories, exhibitor inquiries, and responsive visitor registration flows.',
        implementation: 'Deployed tailored page templates, optimized visual showcases, and coordinated multi-team content updates ahead of annual editions.',
        results: 'Launched and maintained for annual ICE BSD editions, keeping exhibitor directories and visitor registration stable across peak campaign windows.',
        screenshots: [
          { src: 'assets/images/project-cosmobeaute.png?v=15.2', webp: 'assets/images/webp/project-cosmobeaute.webp?v=15.2', caption: 'Cosmobeauté Indonesia Portal' }
        ]
      },
    },
    {
      id: 'pinjam-barang',
      title: 'AssetFlow IT (Pinjam-Barang)',
      badge: 'Private Internal App • IT Operations',
      metaLine: 'React 18 • Vite • Firebase • QR Inventory • Docker',
      categories: ['fullstack', 'iot', 'enterprise'],
      categoryLabel: 'Production Web App • IT Asset Management',
      shortDesc: 'IT asset lending and inventory system for PT Pamerindo Indonesia with dual employee/admin portals, QR code scanning, printable A4 handover letters, and Docker/Nginx deployment.',
      img: 'assets/images/project-pinjam-barang.png?v=15.2',
      webp: 'assets/images/webp/project-pinjam-barang.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['React 18', 'Vite', 'Firebase', 'QR Scanner', 'ExcelJS', 'Docker'],
      caseStudy: {
        overview: 'AssetFlow IT (pinjaminpamerindo) is a dedicated IT asset lending and inventory tracking platform for PT Pamerindo Indonesia & Informa Markets operations.',
        background: 'Exhibition operations involve lending laptops, tablets, scanners, and peripherals across event teams, requiring clear chain-of-custody accountability.',
        problem: 'Paper-based lending logs caused lost asset accountability and slow handover documentation during busy venue load-in days.',
        role: 'Full-Stack Developer — designed the dual Borrower & IT Admin portals, QR checkout workflow, and printable A4 3-signature handover letter.',
        approach: 'Built as a fast React 18 + Vite SPA backed by Firebase with QR code generation/scanning (qrcode & html5-qrcode) and client-side PDF/Excel exports.',
        implementation: 'Added automatic loan duration calculation, manager approval flags, @media print A4 letterhead with 3 signature columns (Borrower, IT Custodian, Approver), and containerized Docker/Nginx deployment configs.',
        results: 'Deployed internally for PT Pamerindo / Informa IT staff with QR checkout, loan duration tracking, and printable three-signature A4 handover forms.',
        screenshots: [{ src: 'assets/images/project-pinjam-barang.png?v=15.2', webp: 'assets/images/webp/project-pinjam-barang.webp?v=15.2', caption: 'AssetFlow IT Dual-Portal Lending System' }]
      },
    },
    {
      id: 'lemburyukk',
      title: 'Lemburyukk',
      badge: 'Production Web App • Enterprise Operations',
      metaLine: 'Next.js 16 • Firebase • ExcelJS • jsPDF',
      categories: ['fullstack', 'enterprise'],
      categoryLabel: 'Production Web App • Overtime & Reporting',
      shortDesc: 'Overtime tracking and official PT Pamerindo Indonesia report generator featuring dual canvas digital signatures, multi-session duration logic, and A4 PDF / Excel exports.',
      img: 'assets/images/project-lemburyukk.png?v=15.2',
      webp: 'assets/images/webp/project-lemburyukk.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://lemburyukk.vercel.app',
      repoUrl: null,
      tags: ['Next.js 16', 'Tailwind v4', 'Firebase', 'ExcelJS', 'jsPDF'],
      caseStudy: {
        overview: 'Lemburyukk is a minimalist overtime record and official report generator built around PT Pamerindo Indonesia’s official spreadsheet and A4 printable form specifications.',
        background: 'Replaced manual spreadsheet formatting and physical paper signing for daily/weekend overtime claims during exhibition setups.',
        problem: 'Calculating multi-session overtime hours, weekend/holiday break deductions, and formatting compliant Excel/PDF forms with signatures took significant administrative time.',
        role: 'Creator & Full-Stack Engineer — built the Next.js 16 interface, dual HTML5 canvas/upload signature pad, ExcelJS corporate template exporter, and jsPDF A4 renderer.',
        approach: 'Supports both Cloud Firestore multi-device sync and a standalone local/offline mode with tabular monospace time displays and automatic dark/light theming.',
        implementation: 'Implemented 24-hour multi-session calculations, configurable 1-hour weekend/holiday break deductions (>4h), national holiday markers, and toast notifications.',
        results: 'Live at lemburyukk.vercel.app, generating formatted PT Pamerindo Excel (.xlsx) and A4 Landscape PDF overtime reports directly from browser sessions.',
        screenshots: [{ src: 'assets/images/project-lemburyukk.png?v=15.2', webp: 'assets/images/webp/project-lemburyukk.webp?v=15.2', caption: 'Lemburyukk Overtime & Reporting Architecture' }]
      },
    },
    {
      id: 'reportlantra',
      title: 'Reportlantra (Sosmed-Report)',
      badge: 'Production Web App • Analytics SaaS',
      metaLine: 'Next.js 15 • Firebase • Recharts • SheetJS',
      categories: ['fullstack', 'enterprise', 'web'],
      categoryLabel: 'Production Web App • Social Analytics SaaS',
      shortDesc: 'Multi-brand social media monthly performance reporting app (LinkedIn, Instagram, TikTok) replacing manual Excel files with multi-sheet .xlsx import/export and Recharts dashboards.',
      img: 'assets/images/project-reportlantra.png?v=15.2',
      webp: 'assets/images/webp/project-reportlantra.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://reportlantra.vercel.app',
      repoUrl: null,
      tags: ['Next.js 15', 'TypeScript', 'Firebase', 'Recharts', 'SheetJS'],
      caseStudy: {
        overview: 'Reportlantra is a multi-user, multi-brand social media analytics platform covering LinkedIn, Instagram, and TikTok monthly performance reporting.',
        background: 'Built to replace fragmented monthly Excel workbooks with interactive KPI dashboards, engagement rate (ER) leaderboards, and print-ready executive summaries.',
        problem: 'Compiling cross-platform social metrics manually in spreadsheets was error-prone and lacked automated trend comparison or brand isolation.',
        role: 'Full-Stack Developer — built multi-brand Firestore isolation (users/{uid}/brands/{brandId}), SheetJS .xlsx import/export parser, and Recharts analytics views.',
        approach: 'Organized 13 App Router routes including /dashboard, /platform, /input, /top-konten, /highlights, /target, /kalender, /laporan, and /admin.',
        implementation: 'Added merge/overwrite Excel import modes, real-time ER preview while typing, +10% target suggestions, and print-ready A4 portrait light-mode PDF layouts.',
        results: 'Live at reportlantra.vercel.app with multi-brand Firestore isolation, automated ER calculations, and A4 print-ready monthly PDF reports.',
        screenshots: [{ src: 'assets/images/project-reportlantra.png?v=15.2', webp: 'assets/images/webp/project-reportlantra.webp?v=15.2', caption: 'Reportlantra Multi-Brand Analytics Architecture' }]
      },
    },
    {
      id: 'email-check',
      title: 'XP MailShield Pro 2006',
      badge: 'Production Web App • AI Security',
      metaLine: 'Next.js 16 • Gemini 2.5 Flash • Heuristic v2.6',
      categories: ['fullstack', 'ai', 'enterprise'],
      categoryLabel: 'Production Web App • Cybersecurity & AI',
      shortDesc: 'AI-powered email phishing, BEC, and malware inspector built with a responsive Windows XP Luna interface, dual Heuristic + Gemini 2.5 Flash engine, and Web Audio retro SFX.',
      img: 'assets/images/project-email-check.png?v=15.2',
      webp: 'assets/images/webp/project-email-check.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://emaildetector.vercel.app',
      repoUrl: null,
      tags: ['Next.js 16', 'React 19', 'Gemini 2.5 Flash', 'TypeScript', 'Web Audio API'],
      caseStudy: {
        overview: 'XP MailShield Pro 2006 (email-check-xp) is a dual-engine email threat inspector detecting phishing, CEO Whaling/BEC, spoofed senders, malicious links, and double-extension malware attachments.',
        background: 'Designed to help corporate staff inspect suspicious emails in plain Indonesian/English with an approachable, memorable Windows XP Luna interface.',
        problem: 'Non-technical staff struggle to spot subtle Reply-To spoofing, urgency manipulation, and disguised payloads (.pdf.exe) in corporate inboxes.',
        role: 'Full-Stack & UI Engineer — engineered the Smart Heuristic v2.6 local detector, Gemini 2.5 Flash reasoning integration, XP Event Viewer audit log, and Web Audio synthesizer.',
        approach: 'Runs an instant zero-API-key heuristic engine locally (covering Indonesian banking scams & dangerous file extensions) alongside optional Gemini 2.5 Flash psychological context analysis.',
        implementation: 'Implemented responsive Windows XP taskbar/Start menu layout, 4-pillar threat scoring (Spoofing, Psychological Urgency, URLs, Malware), and eventvwr.msc audit logging.',
        results: 'Live at emaildetector.vercel.app, combining offline heuristic rules for local phishing patterns with optional Gemini 2.5 Flash context inspection.',
        screenshots: [{ src: 'assets/images/project-email-check.png?v=15.2', webp: 'assets/images/webp/project-email-check.webp?v=15.2', caption: 'XP MailShield Pro 2006 Inspection Architecture' }]
      },
    },
    {
      id: 'orion-erp',
      title: 'Orion ERP & IBM iSeries Simulator',
      badge: 'Enterprise ERP',
      metaLine: 'IBM AS/400 • DB2 • RPG IV Free Format',
      categories: ['enterprise'],
      categoryLabel: 'Enterprise Systems • ERP & Mainframe',
      shortDesc: 'Enterprise manufacturing ERP platform featuring live IBM AS/400 DB2 terminal connectivity, multi-level BOM explosion, MRP engine, and WRKSPLF/WRKACTJOB emulators.',
      img: 'assets/images/project-orion-erp.png?v=15.2',
      webp: 'assets/images/webp/project-orion-erp.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['IBM AS/400 DB2', 'RPG IV Free', 'MRP & BOM', '5250 Terminal'],
      caseStudy: {
        overview: 'Orion ERP & IBM iSeries Simulator is an enterprise manufacturing ERP platform and AS/400 RPG simulator designed around real manufacturing & supply-chain workflows (Inventory, MES, MRP, Purchasing, Sales, General Ledger, and OS/400 Security).',
        background: 'Built as a comprehensive candidate engineering portfolio package demonstrating IBM iSeries (AS/400), RPG IV Free Format (**FREE), DB2 for i relational modeling, and modern web UI integration.',
        problem: 'Legacy AS/400 ERP environments often lack accessible modern interfaces for cross-departmental visibility while requiring strict transactional integrity, RBAC, and audit journaling.',
        role: 'Sole Designer & Full-Stack Engineer — modeled DB2 relational tables (INVMSTP, BOMMSTP, MRPMSTP, WKHEDP, POHEDP, VCHDTLP, SECAUDP), authored RPG Free simulation modules, and built the 5250 terminal & executive dashboard UI.',
        approach: 'Combined a modern web operations frontend (HTML5, CSS3, Vanilla JS, LocalStorage persistence) with authentic IBM i workflows including WRKSPLF 132-column green-bar print spooling, WRKACTJOB subsystem control, STRSQL console, and 5250 sign-on lock screen.',
        implementation: 'Implemented BOM explosion (BOM_EXPLODE.RPGLE), net-demand MRP planning (MRP_ENGINE.RPGLE), auto-reorder triggers (INV_REORDER_AUTO), batch GL voucher posting (GL_POST_BATCH.RPGLE), and RBAC enforcement blocking destructive SQL statements.',
        results: 'Built as a 12-module ERP and AS/400 interactive simulator covering inventory, BOM explosion, MRP net demand, GL batch posting, and 5250 green-screen workflows.',
        screenshots: [
          { src: 'assets/images/project-orion-erp.png?v=15.2', webp: 'assets/images/webp/project-orion-erp.webp?v=15.2', caption: 'Orion ERP Executive Operations & AS/400 Dashboard' }
        ]
      },
    },
    {
      id: 'cv-examiner',
      title: 'CV Examiner AI Pro Platform',
      badge: 'AI SaaS',
      metaLine: 'GPT-4o Engine • Career Intelligence SaaS',
      categories: ['ai'],
      categoryLabel: 'AI & Automation • Career SaaS',
      shortDesc: 'AI-powered recruitment SaaS providing automated resume parsing, ATS keyword gap analysis, STAR-method suggestions, and candidate scoring.',
      img: 'assets/images/project-cv-examiner.png?v=15.2',
      webp: 'assets/images/webp/project-cv-examiner.webp?v=15.2',
      width: 1024,
      height: 1024,
      liveUrl: null,
      repoUrl: null,
      tags: ['GPT-4o', 'FastAPI', 'React 18', 'ATS Analyzer'],
      caseStudy: {
        overview: 'CV Examiner AI Pro is a bilingual (Indonesian / English) SaaS platform powered by GPT-4o via FastAPI and React 18 that audits resumes, computes ATS scores (0–100), rewrites bullet points into STAR format, and conducts LinkedIn profile & interview preparation.',
        background: 'Built to help professionals and hiring workflows systematically identify keyword gaps, resume weaknesses, and interview readiness.',
        problem: 'Manual CV review is time-consuming and inconsistent, and job seekers rarely receive structured feedback on ATS keyword alignment or measurable STAR phrasing.',
        role: 'Full-Stack & AI Engineer — architected the React 18 / Vite frontend components (AtsAudit, LinkedInAudit, InterviewPrepStudio, StarRewriter, WeaknessFixer, ExportModal) and FastAPI GPT-4o SSE backend.',
        approach: 'Modular React 18 UI with i18n translations (ID/EN) and Dark/Light themes paired with a FastAPI server integrating Informa AI Engine / AWS Cognito OAuth2 token flows.',
        implementation: 'Built multi-format file upload (PDF/DOCX/TXT), structured JSON/Text/PDF-ready export, automated Puppeteer screenshot capture pipeline, and 6 specialized analysis studios.',
        results: 'Completed with 6 analysis modules (ATS Audit, STAR Rewriter, Weakness Fixer, LinkedIn Audit, Interview Prep, Export) and bilingual ID/EN UI.',
        screenshots: [
          { src: 'assets/images/project-cv-examiner.png?v=15.2', webp: 'assets/images/webp/project-cv-examiner.webp?v=15.2', caption: 'CV Examiner AI Pro Dashboard' }
        ]
      },
    },
    {
      id: 'fhtbali',
      title: 'Food, Hotel & Tourism Bali (FHTB)',
      badge: 'Tourism B2B',
      metaLine: 'BNDCC Bali • Asia-Pacific Hub',
      categories: ['web'],
      categoryLabel: 'Web Development • Hospitality & Tourism',
      shortDesc: 'High-traffic hospitality and tourism trade platform connecting international suppliers with resort operators across Bali and the Asia-Pacific.',
      img: 'assets/images/project-fhtbali.png?v=15.2',
      webp: 'assets/images/webp/project-fhtbali.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.fhtbali.com',
      repoUrl: null,
      tags: ['WordPress', 'UI/UX', 'Speed Tuning'],
      caseStudy: {
        overview: 'Food, Hotel & Tourism Bali (FHTB) serves as the eastern Indonesian and Asia-Pacific procurement hub for hospitality, resort operations, and culinary technology at BNDCC Nusa Dua, Bali.',
        background: 'Designed for international hospitality buyers, hoteliers, and F&B suppliers across Bali and the wider Asia-Pacific region.',
        problem: 'Required responsive mobile UX and fast page delivery for international visitors accessing exhibitor info and registration funnels on varied mobile networks.',
        role: 'Web Developer — managed CMS operations, responsive UX refinements, speed optimization, and lead funnel integrations.',
        approach: 'Enterprise WordPress setup with asset compression, caching optimization, and clear exhibitor/visitor registration pathways.',
        implementation: 'Maintained bilingual schedules, sponsor showcases, and conversion-focused registration pages.',
        results: 'Maintained in production at fhtbali.com for Bali and Asia-Pacific hospitality trade cycles with mobile-tuned exhibitor and visitor registration pages.',
        screenshots: [
          { src: 'assets/images/project-fhtbali.png?v=15.2', webp: 'assets/images/webp/project-fhtbali.webp?v=15.2', caption: 'Food, Hotel & Tourism Bali Portal' }
        ]
      },
    },
    {
      id: 'vapefair',
      title: 'Vape Fair Indonesia',
      badge: 'Industry Hub',
      metaLine: 'Jakarta • Trade & Consumer Expo',
      categories: ['web'],
      categoryLabel: 'Web Development • Industry Expo',
      shortDesc: 'Dedicated international trade portal for manufacturers, distributors, and consumers, featuring age-verified digital ticketing.',
      img: 'assets/images/project-vapefair.png?v=15.2',
      webp: 'assets/images/webp/project-vapefair.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.vapefair.id',
      repoUrl: null,
      tags: ['WordPress', 'Age Verification', 'B2B Directory'],
      caseStudy: {
        overview: 'Vape Fair Indonesia is a dedicated international exhibition portal connecting alternative consumer product manufacturers, distributors, and adult attendees in Jakarta.',
        background: 'Requires regulatory age-gate compliance alongside age-gated digital ticketing and exhibitor showcase pages.',
        problem: 'Balancing strict age-verification gating with fast mobile load times and high-traffic ticketing flows during event announcements.',
        role: 'Web Developer — maintained WordPress platform, age-verification UI flow, ticketing links, and performance tuning.',
        approach: 'WordPress implementation featuring lightweight client-side age-gate persistence, B2B directory layout, and mobile-first optimization.',
        implementation: 'Updated annual event branding, exhibitor listings, and high-traffic ticket funnel links.',
        results: 'Running in production at vapefair.id with client-persisted age verification and responsive event ticketing links.',
        screenshots: [
          { src: 'assets/images/project-vapefair.png?v=15.2', webp: 'assets/images/webp/project-vapefair.webp?v=15.2', caption: 'Vape Fair Indonesia Website' }
        ]
      },
    },
    {
      id: 'cloudsfest',
      title: 'Clouds Fest',
      badge: 'Lifestyle Trade',
      metaLine: 'Southeast Asia • Pamerindo · Informa',
      categories: ['web'],
      categoryLabel: 'Web Development • Lifestyle Trade',
      shortDesc: 'Dynamic lifestyle and trade showcase platform for alternative consumer products across Southeast Asia.',
      img: 'assets/images/project-cloudsfest.png?v=15.2',
      webp: 'assets/images/webp/project-cloudsfest.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.cloudsfest.com',
      repoUrl: null,
      tags: ['WordPress CMS', 'Event Engine', 'Ticketing'],
      caseStudy: {
        overview: 'Clouds Fest is a regional lifestyle and trade showcase platform under PT Pamerindo Indonesia / Informa Markets serving Southeast Asian audiences.',
        background: 'Combines trade exhibition directories with festival lineups, stage schedules, and ticket booking workflows.',
        problem: 'Delivering rich visual festival lineups on mobile devices without degrading scroll smoothness or page speed.',
        role: 'Web Developer — managed CMS modules, responsive mobile tuning, event schedule sections, and ticketing integrations.',
        approach: 'WordPress CMS setup with modular schedule components, mobile viewport optimization, and fast media loading.',
        implementation: 'Maintained lineup schedules, brand exhibitor blocks, and cross-linked ticketing CTAs.',
        results: 'Active production site at cloudsfest.com supporting mobile stage schedules, brand showcases, and ticketing flows.',
        screenshots: [
          { src: 'assets/images/project-cloudsfest.png?v=15.2', webp: 'assets/images/webp/project-cloudsfest.webp?v=15.2', caption: 'Clouds Fest Portal' }
        ]
      },
    },
    {
      id: 'beautefestival',
      title: 'Beauté Festival',
      badge: 'Beauty Lifestyle',
      metaLine: 'Jakarta • Retail & Activations',
      categories: ['web'],
      categoryLabel: 'Web Development • D2C Festival',
      shortDesc: 'Consumer-facing beauty and wellness festival portal blending digital registration, brand activations, and influencer schedules.',
      img: 'assets/images/project-beautefestival.png?v=15.2',
      webp: 'assets/images/webp/project-beautefestival.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: 'https://www.beautefestival.com',
      repoUrl: null,
      tags: ['WordPress', 'D2C Portal', 'Brand Activations'],
      caseStudy: {
        overview: 'Beauté Festival is a consumer-facing beauty and wellness festival portal in Jakarta uniting skincare brands, influencers, workshop bookings, and live masterclass schedules.',
        background: 'Created as a D2C complement to Pamerindo’s B2B beauty trade portfolio.',
        problem: 'High mobile social-media referral traffic requiring instant schedule browsing, brand activation highlights, and frictionless registration.',
        role: 'Web Developer — managed WordPress theme customization, D2C registration links, and mobile visual polish.',
        approach: 'Responsive WordPress architecture structured around brand activation grids and masterclass timetables.',
        implementation: 'Deployed editorial event blocks, influencer schedule modules, and campaign tracking.',
        results: 'Live in production at beautefestival.com with mobile-optimized brand activation grids and workshop schedules.',
        screenshots: [
          { src: 'assets/images/project-beautefestival.png?v=15.2', webp: 'assets/images/webp/project-beautefestival.webp?v=15.2', caption: 'Beauté Festival Portal' }
        ]
      },
    },
    {
      id: 'online-invitation',
      title: 'Online Invitation Builder',
      badge: 'Full-Stack SaaS • Invitation Platform',
      metaLine: 'Next.js 16 • Supabase RLS • QRCode • Zod',
      categories: ['fullstack', 'web'],
      categoryLabel: 'Full-Stack SaaS • Invitation Builder',
      shortDesc: 'SaaS invitation builder and guest management platform with 6 themes, 80-bit personalized guest tokens, bulk CSV import, WhatsApp compiler, and live RSVP metrics.',
      img: 'assets/images/project-online-invitation.png?v=15.2',
      webp: 'assets/images/webp/project-online-invitation.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['Next.js 16', 'React 19', 'Supabase RLS', 'QRCode', 'Zod'],
      caseStudy: {
        overview: 'Online Invitation Builder & Guest Management System is a SaaS platform built with Next.js 16, TypeScript, Tailwind CSS v4, and Supabase PostgreSQL/Auth/Storage/RLS.',
        background: 'Built for weddings, engagements, corporate gatherings, and private events requiring personalized guest links and structured RSVP tracking.',
        problem: 'Static invitation pages lack per-guest party size limits, WhatsApp bulk personalization, and secure RSVP aggregation.',
        role: 'Full-Stack Developer — built the multi-tab invitation editor, 6 visual theme switcher, 80-bit guest token generator, bulk CSV importer, and mobile/tablet/desktop live preview.',
        approach: 'Used Supabase SSR session protection for /admin routes, Zod validation for RSVP submissions, and unique per-guest tokens (/invite/[slug]/g/[token]).',
        implementation: 'Added 13 customizable content blocks, MP3 background audio support, dynamic WhatsApp template compilation, QR pass generation, and token revocation.',
        results: 'Implemented with 6 themes, 13 configurable invitation blocks, bulk CSV guest imports, per-guest 80-bit links, and live RSVP tracking.',
        screenshots: [{ src: 'assets/images/project-online-invitation.png?v=15.2', webp: 'assets/images/webp/project-online-invitation.webp?v=15.2', caption: 'Online Invitation SaaS Architecture' }]
      },
    },
    {
      id: 'meeting-registrasi',
      title: 'Meeting-Registrasi',
      badge: 'Full-Stack System • Event Operations',
      metaLine: 'Next.js 14 • Firebase Firestore • Multi-Gate QR',
      categories: ['fullstack', 'enterprise', 'web'],
      categoryLabel: 'Full-Stack System • Event Registration',
      shortDesc: 'Minimalist event registration and multi-gate QR check-in platform supporting nested parent/sub-events, 48-character cryptographic QR passes, and role-scoped gate scanners.',
      img: 'assets/images/project-meeting-registrasi.png?v=15.2',
      webp: 'assets/images/webp/project-meeting-registrasi.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['Next.js 14', 'React 18', 'Firebase Admin', 'QRCode', 'html5-qrcode'],
      caseStudy: {
        overview: 'Meeting-Registrasi is an enterprise event registration and multi-gate QR attendance management system engineered with Next.js 14 App Router and Firebase Firestore.',
        background: 'Designed with high operational clarity for multi-session conferences and exhibitions where sub-events have independent capacities and entrance gates.',
        problem: 'Large conferences require separate entrance tracking per hall/workshop while keeping personal attendee data out of raw QR payloads.',
        role: 'Full-Stack Engineer — designed the nested event hierarchy, 48-char random token passes, and gate-scoped scanner routes (/scan/[event-slug]/[gate-slug]).',
        approach: 'Generates unpredictable 48-character pass tokens mapped server-side via Firebase Admin SDK, paired with duplicate email checks and quota enforcement.',
        implementation: 'Built /register/[event-slug] mobile-first forms, /ticket/[token] printable PNG badge passes, and high-contrast gate scanner feedback.',
        results: 'Built and tested with nested sub-event quotas, printable QR badge passes, and gate-scoped scanner validation backed by Firebase Admin.',
        screenshots: [{ src: 'assets/images/project-meeting-registrasi.png?v=15.2', webp: 'assets/images/webp/project-meeting-registrasi.webp?v=15.2', caption: 'Meeting-Registrasi Multi-Gate Architecture' }]
      },
    },
    {
      id: 'absenlantra',
      title: 'Absenlantra',
      badge: 'Full-Stack System • Biometric & IoT',
      metaLine: 'Next.js 14 • ONNX SFace • AES-256-GCM • Firebase',
      categories: ['fullstack', 'iot', 'ai'],
      categoryLabel: 'Full-Stack System • Biometric Attendance',
      shortDesc: 'Decentralized mobile & web office attendance system using 128-dim OpenCV SFace ONNX facial verification, AES-256-GCM template encryption, and Haversine geofence radius validation.',
      img: 'assets/images/project-absenlantra.png?v=15.2',
      webp: 'assets/images/webp/project-absenlantra.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['Next.js 14', 'ONNX Runtime', 'AES-256-GCM', 'Firebase Admin', 'TypeScript'],
      caseStudy: {
        overview: 'Absenlantra is a local-first mobile + web attendance platform combining Android facial enrollment/check-in with a 7-module Next.js App Router administration dashboard.',
        background: 'Designed to run reliably over local LAN Wi-Fi using Firebase Emulator Suite without paid cloud dependencies.',
        problem: 'Attendance systems must verify real identity and physical office presence while preventing photo replay attacks and protecting biometric templates.',
        role: 'System Architect & Developer — built the Next.js 14 admin/API backend (onnxruntime-node, sharp, firebase-admin, zod) and biometric verification pipeline.',
        approach: 'Extracts 128-dimensional SFace ONNX embeddings server-side, encrypts templates with AES-256-GCM, verifies Cosine Similarity (>= 0.363), and enforces Haversine geofencing + 60s anti-replay nonces.',
        implementation: 'Delivered 7 admin modules (Stats, Employees, Attendance Logs, Leave/Correction Approvals, Face Review, Formula-Injection-Safe CSV Export, Office Schedule Config).',
        results: 'Validated in LAN/emulator testing with atomic Firestore attendance writes, encrypted face templates, and formula-injection-safe CSV exports.',
        screenshots: [{ src: 'assets/images/project-absenlantra.png?v=15.2', webp: 'assets/images/webp/project-absenlantra.webp?v=15.2', caption: 'Absenlantra Biometric Attendance Architecture' }]
      },
    },
    {
      id: 'ai-elysia',
      title: 'Elysia AI Chatbot (Informa Proxy)',
      badge: 'Serverless AI Proxy • AI Bridge',
      metaLine: 'Node.js • Cloud Functions • AWS Cognito • Iris AI',
      categories: ['fullstack', 'ai', 'web'],
      categoryLabel: 'Serverless Cloud App • AI Proxy',
      shortDesc: 'Secure serverless API proxy and embeddable WordPress floating chatbot widget connecting public web clients to Informa Iris AI while keeping Cognito credentials server-side.',
      img: 'assets/images/project-ai-elysia.png?v=15.2',
      webp: 'assets/images/webp/project-ai-elysia.webp?v=15.2',
      width: 1280,
      height: 720,
      liveUrl: null,
      repoUrl: null,
      tags: ['Node.js', 'Cloud Serverless API', 'AWS Cognito', 'Informa Iris AI', 'WordPress Widget'],
      caseStudy: {
        overview: 'Elysia AI Chatbot is a serverless API proxy (api/chat.js, api/health.js) and embeddable floating widget (public/widget.js) bridging WordPress and web clients to Informa Iris AI.',
        background: 'Built to let WordPress exhibition sites embed an interactive AI assistant without exposing AWS Cognito APP_CLIENT_SECRET or running into browser CORS blocks.',
        problem: 'Calling OAuth2 Cognito + AI completion endpoints directly from client-side WordPress JavaScript leaks secrets in View Source and triggers CORS errors.',
        role: 'Backend & Integration Engineer — built the Node.js serverless token caching proxy and standalone embeddable chat widget.',
        approach: 'Moved Cognito authentication and token caching into environment-variable-backed serverless endpoints, exposing a safe CORS-configured chat endpoint to public/widget.js.',
        implementation: 'Delivered standalone web chat UI (public/index.html), drop-in WordPress script widget (widget.js), health endpoint, and cloud routing configuration.',
        results: 'Delivered as a drop-in WordPress script widget and serverless Cognito proxy keeping OAuth2 client secrets isolated on the server.',
        screenshots: [{ src: 'assets/images/project-ai-elysia.png?v=15.2', webp: 'assets/images/webp/project-ai-elysia.webp?v=15.2', caption: 'Elysia AI Serverless Proxy Architecture' }]
      },
    }
  ],

  stories: [
    {
      id: 'gold-in-the-mist',
      title: 'Gold in the Mist: The Unseen Workers',
      tag: 'Street Photography',
      filterCat: 'street',
      cat: 'Street & Everyday Life',
      location: 'Jakarta, Indonesia',
      date: 'August 2026',
      mood: 'Backlit Mist • Late Afternoon',
      img: 'Photo/f732741c-ebf2-44c7-a695-bb22e67b1b09.jpeg',
      webp: 'Photo/webp/f732741c-ebf2-44c7-a695-bb22e67b1b09.webp',
      width: 1920,
      height: 2560,
      excerpt: 'Late-afternoon sun cuts through fine water spray while street crews wash down the pavement in Jakarta.',
      content: `
        <p>Taken on a hot afternoon in Jakarta while street maintenance crews were hosing down the pavement. With the sun sitting low behind them, the fine spray caught the backlight for a few seconds before the wind broke it apart.</p>
        <p>Most people walk past this kind of routine street work without looking twice, which is usually why it makes the strongest frame when the light lines up.</p>
      `
    },
    {
      id: 'silhouettes-scbd',
      title: 'Silhouettes of Ambition: Sunset Over SCBD',
      tag: 'Urban Sunset',
      filterCat: 'golden-hour',
      cat: 'Architecture & Sunset',
      location: 'SCBD Sudirman, Jakarta',
      date: 'July 2026',
      mood: 'Amber Horizon • Skyline Silhouette',
      img: 'Photo/70422342-1920-42e3-93aa-901bd73044f4.jpeg',
      webp: 'Photo/webp/70422342-1920-42e3-93aa-901bd73044f4.webp',
      width: 1920,
      height: 1440,
      excerpt: 'As the sun drops between concrete towers, the city settles into a bold silhouette before the evening rush begins.',
      content: `
        <p>Exposed for the bright gap between the Sudirman-SCBD office towers right before sunset, letting the glass and concrete facades drop into dark silhouettes.</p>
        <p>At street level the evening commute is just picking up, while twenty floors up everything reads as clean geometric blocks against the warm sky.</p>
      `
    },
    {
      id: 'kebayoran-station',
      title: 'Golden Hour at Platform 2: Kebayoran Station',
      tag: 'Transit Series',
      filterCat: 'architecture',
      cat: 'Urban Commute & Transit',
      location: 'Kebayoran Station, Jakarta',
      date: 'June 2026',
      mood: 'Warm Amber • Platform Geometry',
      img: 'Photo/1c5ec77c-2dbb-4c94-8972-b37be21b970b.jpeg',
      webp: 'Photo/webp/1c5ec77c-2dbb-4c94-8972-b37be21b970b.webp',
      width: 1920,
      height: 2560,
      excerpt: 'Long shadows stretch across quiet train tracks as warm amber light greets commuters heading home after a long day.',
      content: `
        <p>Waiting for the commuter train at Platform 2 in Kebayoran, low afternoon light came straight under the station canopy and threw long shadows down the steel rails.</p>
        <p>There is a short two-minute window between departures when the platform clears out and the steel framing and track lines hold the whole composition.</p>
      `
    },
    {
      id: 'welcome-to-isekai',
      title: 'Welcome to Isekai: Among Books & Dreams',
      tag: 'Culture & Imagination',
      filterCat: 'street',
      cat: 'Interior & Literature',
      location: 'Gramedia Jakarta',
      date: 'May 2026',
      mood: 'Warm Timber • Interior Symmetry',
      img: 'Photo/ac62e452-a485-48c3-8910-3121f9d75b12.jpeg',
      webp: 'Photo/webp/ac62e452-a485-48c3-8910-3121f9d75b12.webp',
      width: 1440,
      height: 1920,
      excerpt: 'Floor-to-ceiling wooden bookshelves inside Gramedia Jakarta, framed away from the street traffic outside.',
      content: `
        <p>Floor-to-ceiling timber shelves inside Gramedia Jakarta. Compared to the traffic right outside the entrance, the symmetry of the aisles and warm indoor tungsten lighting immediately slow the pace down.</p>
        <p>Shot looking slightly upward to emphasize the height of the stacks and the repeating vertical lines.</p>
      `
    },
    {
      id: 'sun-and-bulb',
      title: 'Two Sources of Light: Sun & Filament',
      tag: 'Minimalist Perspective',
      filterCat: 'minimalist',
      cat: 'Minimalist & Perspective',
      location: 'Rooftop Vista, Jakarta',
      date: 'April 2026',
      mood: 'Overcast Contrast • Minimalist',
      img: 'Photo/927d476c-ebb0-4711-a1b9-5663bb9dc8e8.jpeg',
      webp: 'Photo/webp/927d476c-ebb0-4711-a1b9-5663bb9dc8e8.webp',
      width: 1440,
      height: 1920,
      excerpt: 'A hanging filament bulb lined up vertically above the overcast sun in a quick rooftop perspective study.',
      content: `
        <p>Spotted from a rooftop in Jakarta on an overcast afternoon: shifting two steps to the left lined up a hanging filament bulb directly above the sun diffusing through the cloud layer.</p>
        <p>Nothing was staged—just a straightforward alignment of two light sources sharing the same vertical axis.</p>
      `
    },
    {
      id: 'jiexpo-dusk',
      title: 'Dusk Over JIEXPO Kemayoran',
      tag: 'Exhibition Hub',
      filterCat: 'architecture',
      cat: 'Exhibition & Skyline',
      location: 'JIEXPO Kemayoran, Jakarta',
      date: 'March 2026',
      mood: 'Blue Hour • Exhibition Facade',
      img: 'Photo/d4b42879-a92f-4b67-b5ab-276e1b17499b.jpeg',
      webp: 'Photo/webp/d4b42879-a92f-4b67-b5ab-276e1b17499b.webp',
      width: 1440,
      height: 1920,
      excerpt: 'After trade visitors clear the halls at the end of show day, dusk settles over JIEXPO Kemayoran.',
      content: `
        <p>Shot after wrapping up on-site IT and registration support at JIEXPO Kemayoran. Once the trade visitors and exhibitors head out around closing time, the concourse finally goes quiet.</p>
        <p>At blue hour the exterior lighting balances against the fading sky—usually the signal that another show day made it through without major downtime.</p>
      `
    },
    {
      id: 'crimson-skyline',
      title: 'Crimson Skyline: Fiery Horizon Over Jakarta',
      tag: 'Sunset Series',
      filterCat: 'golden-hour',
      cat: 'Atmospheric Landscape',
      location: 'South Jakarta Canopy',
      date: 'February 2026',
      mood: 'Tangerine & Crimson Dusk',
      img: 'Photo/670a2ccb-33de-4b97-b830-467f1d16b05f.jpeg',
      webp: 'Photo/webp/670a2ccb-33de-4b97-b830-467f1d16b05f.webp',
      width: 1920,
      height: 2560,
      excerpt: 'A band of orange and crimson cuts under thick evening clouds above silhouetted South Jakarta trees.',
      content: `
        <p>Captured in South Jakarta right after a cloudy afternoon broke open along the western horizon, leaving a sharp band of orange light underneath dark cloud decks.</p>
        <p>Underexposed slightly to keep the saturated red-orange tones intact while letting the tree line drop to black.</p>
      `
    },
    {
      id: 'golden-corona',
      title: 'Golden Corona: The Piercing Sun',
      tag: 'Golden Hour',
      filterCat: 'golden-hour',
      cat: 'Solar & Cloud Study',
      location: 'West Jakarta Sky',
      date: 'January 2026',
      mood: 'Solar Halo • Atmospheric Haze',
      img: 'Photo/cab028f6-9277-47ab-863f-b52cd385f268.jpeg',
      webp: 'Photo/webp/cab028f6-9277-47ab-863f-b52cd385f268.webp',
      width: 1920,
      height: 2560,
      excerpt: 'Late-afternoon sunlight punches through thin clouds and city haze over West Jakarta.',
      content: `
        <p>Late-afternoon sun breaking through thin cloud cover and Jakarta haze over West Jakarta, creating a bright ring around the solar disc.</p>
        <p>Exposing for the highlights kept the cloud texture and amber gradient readable instead of blowing out the frame.</p>
      `
    },
    {
      id: 'amber-horizon',
      title: 'Amber Horizon: Solitude of the Street Lamp',
      tag: 'Urban Geometry',
      filterCat: 'minimalist',
      cat: 'Minimalism & Street Architecture',
      location: 'Central Jakarta Promenade',
      date: 'August 2026',
      mood: 'Pastel Dusk • Street Geometry',
      img: 'Photo/cb5bf88a-7803-481b-a2e6-abdaa241dadb.jpeg',
      webp: 'Photo/webp/cb5bf88a-7803-481b-a2e6-abdaa241dadb.webp',
      width: 1440,
      height: 1920,
      excerpt: 'A Y-shaped street lamp frames the copper sunset between branches and vertical promenade columns.',
      content: `
        <p>Along a Central Jakarta promenade just before dusk, a Y-shaped street lamp lined up neatly with the setting sun and the vertical columns behind it.</p>
        <p>Kept the framing tight around the lamp arms and foliage so the clean geometry and warm sky carry the frame.</p>
      `
    }
  ],

  experience: [
    {
      period: 'Jul 2024 — Present',
      role: 'Data & Tech Support',
      company: 'Informa Markets Asia',
      location: 'Jakarta, Indonesia',
      description: 'Diagnosing and resolving complex technical issues across multiple platforms, managing data reporting pipelines, CRM synchronizations, Microsoft Azure and Mimecast administration, enterprise IT support, and supporting cross-functional teams across regional B2B exhibition operations.',
      highlights: ['Technical Troubleshooting', 'Data Reporting & CRM Sync', 'Microsoft Azure & Mimecast', 'Regional Exhibition IT Operations']
    },
    {
      period: 'Oct 2023 — Present',
      role: 'Web Development',
      company: 'PT Pamerindo Indonesia',
      location: 'Jakarta, Indonesia',
      description: 'Managing website content, CMS updates, and system optimization across 7 major event platforms serving 100,000+ visitors. Improved site load speed by 30% and developed new sites for Lab Indonesia, Lab Vietnam, and Cosmobeauté Indonesia.',
      highlights: ['7+ Major Event Platforms', '30% Load Speed Improvement', 'Lab Indonesia & Lab Vietnam', 'Cosmobeauté Indonesia']
    }
  ],

  education: [
    {
      period: 'Apr 2023 — Feb 2024',
      degree: "Bachelor's Degree in Computer Engineering / Sistem Komputer",
      institution: 'Universitas Gunadarma · Depok',
      gpa: 'GPA: 3.78/4.00',
      badge: 'Full Scholarship Recipient',
      description: 'Thesis: Traveling Violation Detection System in Basketball Matches using Deep Learning (YOLOv8 Algorithm).'
    },
    {
      period: 'Sep 2019 — Aug 2022',
      degree: 'Diploma in Computer Engineering',
      institution: 'Universitas Gunadarma · Depok',
      gpa: 'GPA: 3.77/4.00',
      badge: 'Full Scholarship Recipient • Former Head of Student Association',
      description: 'Final Project: Housing Access Control System with IoT & ESP8266 Microcontroller.'
    }
  ],

  certifications: [
    { name: 'Fortinet NSE 1 & NSE 2', issuer: 'Fortinet Network Security' },
    { name: 'Fortinet Certified Fundamentals in Cybersecurity', issuer: 'Fortinet' },
    { name: 'BNSP Junior Computer Network Technician', issuer: 'BNSP (2022)' },
    { name: 'ServiceNow Fundamentals', issuer: 'ServiceNow' },
    { name: 'Azure Fundamentals', issuer: 'Microsoft Azure' },
    { name: 'TOEFL Computer-Based, Score 513', issuer: 'English Proficiency' }
  ]
};
