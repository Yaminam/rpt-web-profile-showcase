/**
 * Single source of truth for portfolio content (from resume).
 * Edit here to update the whole site.
 */

export const profile = {
  name: "Shreyash Tripathi",
  handle: "shreyash",
  role: "Full-Stack Developer & UI/UX Engineer",
  roles: [
    "Full-Stack Developer",
    "Junior Developer, UI/UX",
    "Frontend Developer",
    "UI/UX Engineer",
    "Next.js Developer",
    "AI-Integrated Builder",
  ],
  location: "Noida, India",
  email: "tshreyash024@gmail.com",
  phone: "+91 81608 90957",
  phoneHref: "+918160890957",
  github: "https://github.com/Yaminam",
  linkedin: "https://www.linkedin.com/in/shreyashtripathi9",
  resume: "/Shreyash_Tripathi_Resume.pdf",
  photo: "/shreyash-tripathi.webp",
  summary:
    "Full-stack developer and UI/UX engineer with production experience shipping features on AI-integrated SaaS platforms and marketing sites at a digital product agency. I build UI across React, Next.js (App Router) and TypeScript codebases with Tailwind CSS, Supabase and REST APIs, and I'm comfortable owning components end-to-end — from responsive layout and design-system consistency through backend integration.",
};

export type ContactReason = {
  id: string;
  label: string;
  subject: string;
  body: string;
};

/** Pre-written email templates, keyed by why someone's reaching out. */
export const contactReasons: ContactReason[] = [
  {
    id: "job",
    label: "Job Opportunity",
    subject: "Job opportunity for Shreyash",
    body: "Hi Shreyash,\n\nI'm reaching out about a job opportunity I think could be a great fit for you.\n\nRole:\nCompany:\nLocation:\n\nLooking forward to hearing from you!\n",
  },
  {
    id: "freelance",
    label: "Freelance Project",
    subject: "Freelance project inquiry",
    body: "Hi Shreyash,\n\nI have a freelance project I'd love to discuss with you.\n\nProject:\nTimeline:\nBudget:\n\nLet me know if you're available!\n",
  },
  {
    id: "collab",
    label: "Collaboration",
    subject: "Let's collaborate",
    body: "Hi Shreyash,\n\nI'd like to explore collaborating on something together.\n\nWhat I have in mind:\n\n\nWould love to hear your thoughts!\n",
  },
  {
    id: "hello",
    label: "Just Saying Hi",
    subject: "Hey from your portfolio",
    body: "Hi Shreyash,\n\nJust came across your portfolio and wanted to say hi!\n\n\n",
  },
];

/** Builds a mailto: link pre-filled with the subject/body for a given reason. */
export const mailtoFor = (email: string, reason: ContactReason) =>
  `mailto:${email}?subject=${encodeURIComponent(reason.subject)}&body=${encodeURIComponent(reason.body)}`;

export const stats = [
  { value: "2+", label: "Years coding" },
  { value: "40%", label: "Manual work cut by automation" },
  { value: "30+", label: "Tech & tools" },
  { value: "20+", label: "Client & SaaS builds" },
];

export const strengths = [
  "Problem Solving",
  "Clean, Efficient Code",
  "Clear Communication",
  "Team Collaboration",
  "Analytical Thinking",
  "Fast Learner",
  "Design-System Thinking",
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  current?: boolean;
  points: string[];
};

export const experience: Experience[] = [
  {
    company: "Garage Collective",
    role: "Junior Developer, UI/UX",
    period: "Feb 2026 — Present",
    location: "Noida, India",
    current: true,
    points: [
      "Promoted from AI Trainee to Junior Developer, UI/UX after shipping production features across the agency's client and SaaS portfolio.",
      "Built and shipped a finance mobile app with React Native and Expo, the Android companion to a client-profitability and cash platform for service businesses, with role-based homes, a finance inbox with swipe-to-approve, invoice PDFs and reminders, offline mode, six home-screen widgets, push notifications and security hardening (SSL pinning, secure storage, biometric lock).",
      "Led a dashboard UI overhaul and design-system pass on a startup and investor platform: brought investor dashboards to parity with the founder one, redesigned its marketing and campaign landing pages, rebuilt blog typography and fixed build-breaking TypeScript errors (Next.js, TypeScript, Tailwind CSS).",
      "Redesigned an internal agency work-management platform end to end on one design system: director and team-lead dashboards, a team capacity board, project and issue detail views, attendance, dark mode, an email pipeline and tickets; also built its CRM landing page with a request-access flow and comparison section (React, Supabase).",
      "Worked on the dashboard UI of an AI search-visibility tracker that measures how ChatGPT, Gemini, Claude, Perplexity and Grok mention, rank and describe brands (Next.js, Supabase, Anthropic SDK).",
      "Built and deployed a daily AI content-generation agent (Instagram, LinkedIn, blog), cutting manual content-creation effort by roughly 40%.",
      "Shipped UTM auto-tagging and partner-portal link generation on a multi-tenant affiliate-marketing SaaS platform, plus a new analytics dashboard module for an internal campaign-management platform.",
      "Rebuilt a 45-page K-12 school marketing site with a mobile-layout overhaul, fixing horizontal-scroll, tap-target and navigation issues.",
      "Built an internal zero-knowledge asset, credential and billing manager (Next.js, Supabase, WebCrypto) with QR asset labels, invoice OCR and multi-currency spend tracking, and delivered dark-mode, responsiveness and TypeScript fixes across a social-listening platform and an AI call-screening product.",
      "Gained hands-on exposure across 20+ client and SaaS builds — from cinematic 3D/WebGL marketing sites to multi-tenant dashboards and AI content pipelines — with tools spanning Three.js, GSAP, Framer Motion, Stripe/Razorpay, Clerk, Turborepo and OpenAI/Anthropic SDKs.",
    ],
  },
];

/** /experience page: the work behind the role, grouped by stream (same facts as the bullets above). */
export type WorkStream = {
  area: "mobile" | "design systems" | "AI" | "SaaS" | "web" | "security" | "toolbox";
  title: string;
  text: string;
  stack: string[];
  metric?: { value: string; label: string };
  /** Case-study slug, when there is one. */
  slug?: string;
  /** Takes two columns on wide screens. */
  wide?: boolean;
};

export const workStreams: WorkStream[] = [
  {
    area: "mobile",
    title: "Finance mobile app",
    text: "Built and shipped the Android companion to a client-profitability and cash platform for service businesses: role-based homes, a finance inbox with swipe-to-approve, invoice PDFs and reminders, offline mode and push notifications, hardened with SSL pinning, secure storage and a biometric lock.",
    stack: ["React Native", "Expo", "TypeScript"],
    metric: { value: "6", label: "home-screen widgets" },
    slug: "finance-mobile-app",
    wide: true,
  },
  {
    area: "AI",
    title: "Daily AI content agent",
    text: "Built and deployed an agent that generates Instagram, LinkedIn and blog content every day.",
    stack: ["AI agent", "Instagram", "LinkedIn", "Blog"],
    metric: { value: "~40%", label: "less manual content work" },
  },
  {
    area: "design systems",
    title: "Agency work-management platform",
    text: "Redesigned it end to end on one design system: director and team-lead dashboards, a team capacity board, project and issue views, attendance, dark mode, an email pipeline and tickets, plus its CRM landing page with a request-access flow.",
    stack: ["React", "Supabase"],
  },
  {
    area: "design systems",
    title: "Startup & investor platform",
    text: "Led a dashboard UI overhaul and design-system pass: investor dashboards brought to parity with the founder one, new marketing and campaign landing pages, rebuilt blog typography and build-breaking TypeScript errors fixed.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    area: "AI",
    title: "AI search-visibility tracker",
    text: "Worked on the dashboard UI of a tracker that measures how ChatGPT, Gemini, Claude, Perplexity and Grok mention, rank and describe brands.",
    stack: ["Next.js", "Supabase", "Anthropic SDK"],
  },
  {
    area: "SaaS",
    title: "Affiliate-marketing SaaS",
    text: "Shipped UTM auto-tagging and partner-portal link generation on a multi-tenant platform, plus a new analytics dashboard module for an internal campaign-management platform.",
    stack: ["Multi-tenant", "Analytics", "Dashboards"],
    slug: "affiliate-marketing-saas",
  },
  {
    area: "security",
    title: "Zero-knowledge asset & credential vault",
    text: "Built an internal asset, credential and billing manager where secrets are encrypted in the browser, with QR asset labels, invoice OCR and multi-currency spend tracking.",
    stack: ["Next.js", "Supabase", "WebCrypto"],
    slug: "asset-credential-vault",
    wide: true,
  },
  {
    area: "web",
    title: "K-12 school website",
    text: "Rebuilt a school marketing site with a mobile-layout overhaul, fixing horizontal scroll, tap targets and navigation.",
    stack: ["Responsive UI", "Accessibility"],
    metric: { value: "45", label: "pages rebuilt" },
    slug: "school-website",
  },
  {
    area: "web",
    title: "Fixes across products",
    text: "Delivered dark mode, responsiveness and TypeScript fixes on a social-listening platform and an AI call-screening product.",
    stack: ["TypeScript", "Dark mode"],
  },
  {
    area: "toolbox",
    title: "Across 20+ client and SaaS builds",
    text: "From cinematic 3D/WebGL marketing sites to multi-tenant dashboards and AI content pipelines.",
    stack: ["Three.js", "GSAP", "Framer Motion", "Stripe", "Razorpay", "Clerk", "Turborepo", "OpenAI SDK", "Anthropic SDK"],
    metric: { value: "20+", label: "builds" },
  },
];

export type Project = {
  name: string;
  /** URL slug for the /projects/<slug> case-study page (omit = no page). */
  slug?: string;
  links?: { demo?: string; repo?: string; article?: string };
  /** Screenshot (or visual) shown on the card and the case-study page, 960x600 webp in /public/project-shots. */
  image?: { src: string; alt: string };
  /** Filter groups on the /projects page. */
  categories?: ("web" | "mobile" | "shopify" | "backend" | "client")[];
  /** "How it's built": the main flow, left to right, shown as a diagram on the case-study page. */
  build?: string[];
  /** Team project: what Shreyash owned. Omit for solo projects. */
  team?: { part: "frontend" | "backend"; role: string };
  /** <title> / meta description for the case-study page (keep ≤ 60 / ≤ 155 chars). */
  seo?: { title: string; description: string };
  /** Case-study body: intro paragraphs, how it works step by step, and an optional honest note. */
  caseStudy?: {
    overview: string[];
    howItWorks: { title: string; text: string }[];
    /** Engineering problems visible in the code, and how the code solves them. */
    challenges: { problem: string; solution: string }[];
    /** Verifiable outcomes only (what shipped, counts from the code) — no invented metrics. */
    results: string[];
    note?: string;
  };
  tagline: string;
  description: string;
  tech: string[];
  highlights: string[];
  accent: "cyan" | "magenta" | "green" | "purple" | "yellow";
};

export const projects: Project[] = [
  {
    name: "Film Production House Website",
    slug: "film-production-house-website",
    categories: [
      "web",
      "client"
    ],
    image: {
      src: "/project-shots/film-production-house-website.webp",
      alt: "Film production house website: the hero section, with the studio name blurred"
    },
    build: [
      "Showreel hero + client marquee",
      "Scroll-driven story (GSAP + Lenis)",
      "6 service pages",
      "3D carousel of 9 films",
      "Lead magnets: brief kit, video review, cost estimator",
      "Brief form + 'Let's talk'"
    ],
    seo: {
      title: "Film Studio Website (Next.js, GSAP) | Shreyash Tripathi",
      description: "A Delhi NCR film studio's website, built end to end by Shreyash Tripathi with Next.js, GSAP and Lenis: a 3D film carousel and a live cost estimator."
    },
    caseStudy: {
      overview: [
        "A film and ad production house in Delhi NCR that makes ad films, corporate videos and photography for national and global brands. Its website has two jobs: feel like a film studio, and turn visitors into briefs.",
        "Shreyash Tripathi designed and built it end to end: the art direction, typography and motion, the page structure, and the Next.js code, SEO and forms. It's the website he's proudest of so far."
      ],
      howItWorks: [
        {
          title: "Showreel opening",
          text: "A quiet, editorial hero (\"Hello. We're Garage.\") over a running client marquee, then a full-screen statement and a full-bleed showreel with a play button."
        },
        {
          title: "Scroll-driven story",
          text: "GSAP ScrollTrigger drives the reveals and pinned sections and Lenis smooths the scroll. Numbered section labels (001 / Showreel, 002 / Studio...) keep a long page easy to follow."
        },
        {
          title: "Services",
          text: "Six services (ad films, cinematography, photography, corporate videos, explainers and micro drama) as numbered cards, each with its own page."
        },
        {
          title: "Work carousel",
          text: "A 3D carousel of nine films with arrow and dot controls, so the work is the centre of the page."
        },
        {
          title: "Three lead magnets",
          text: "A kit of 12 brief templates for a newsletter sign-up, a free \"send a video, we'll tell you what's broken\" review, and a cost estimator, each with its own accent colour."
        },
        {
          title: "Live cost estimator",
          text: "Pick the project type, shoot days, locations and whether a known face is on screen, and a ballpark rupee range updates instantly. It's labelled \"not a quote\", with a real-quote form underneath."
        },
        {
          title: "Clients and contact",
          text: "Client names stay blurred until you tap or hover. A brief form and a floating \"Let's talk\" button are always one click away."
        }
      ],
      challenges: [
        {
          problem: "Visitors arrive at different stages: some only want to watch, some want a price, and few are ready to fill in a contact form.",
          solution: "The page offers steps of different sizes: watch the work, get a free template kit, send a video for review, check a live price range, then brief the team."
        },
        {
          problem: "A production house has to rank for searches like \"production house in Delhi\" while still looking like a film studio, not a brochure.",
          solution: "Server-rendered Next.js pages, a page per service, a blog and FAQ, structured data (10 JSON-LD blocks on the home page) and a 37-URL sitemap, all behind the cinematic design."
        },
        {
          problem: "A long, motion-heavy page can turn into one endless scroll.",
          solution: "Numbered section labels, alternating light and dark bands and a different accent colour for each lead magnet give the page clear chapters."
        }
      ],
      results: [
        "Live in production as the studio's main website.",
        "Lighthouse SEO score of 100 on the home page.",
        "37 URLs in the sitemap: 6 service pages, a blog, FAQ, careers and legal pages.",
        "Three lead-capture flows plus a full brief form on one page."
      ]
    },
    tagline: "Film Production House Website, Designed & Built End to End",
    description: "The website for a Delhi NCR film and ad production house, designed and built end to end with Next.js, GSAP and Lenis: a 3D film carousel, three lead magnets and a live cost estimator.",
    tech: [
      "Next.js",
      "React",
      "GSAP",
      "ScrollTrigger",
      "Lenis",
      "SEO"
    ],
    highlights: [
      "Designed and developed end to end: art direction, motion and code",
      "3D carousel of 9 films, a live cost estimator and 3 lead magnets",
      "6 service pages, a blog, FAQ and careers; Lighthouse SEO 100"
    ],
    accent: "green"
  },
  {
    name: "Real-Estate Developer Website",
    slug: "real-estate-developer-website",
    categories: [
      "web",
      "client"
    ],
    image: {
      src: "/project-shots/real-estate-developer-website.webp",
      alt: "Real-estate developer concept website: 3D satellite view of Mumbai behind the 'Built for generations' headline"
    },
    build: [
      "3D satellite Mumbai (Sentinel-2 + OpenStreetMap)",
      "Scroll flight across the city's regions",
      "Residences: map finder + tower explorer",
      "3D enquiry flow: your floors light up",
      "Legacy time machine + NRI globe",
      "Building-rise page transitions"
    ],
    seo: {
      title: "3D Real-Estate Website: Next.js + R3F | Shreyash Tripathi",
      description: "How Shreyash Tripathi built a 3D concept site for a Mumbai real-estate developer: a satellite city hero, a lift-panel menu and a 3D enquiry flow."
    },
    caseStudy: {
      overview: [
        "A concept website for a Mumbai real-estate developer with decades of projects across Mumbai, Thane and Pune. The goal was a site that feels like the city it builds in: you arrive above a 3D Mumbai and fly down to the neighbourhoods where the homes are.",
        "Shreyash Tripathi designed and built it on his own in Next.js 16 with React Three Fiber, three.js, MapLibre, GSAP and Lenis: 16 routes, 80 components and about 24,000 lines of TypeScript."
      ],
      howItWorks: [
        {
          title: "A real city as the hero",
          text: "The home page opens on a 3D Mumbai built from Sentinel-2 satellite imagery and OpenStreetMap buildings, with custom GLSL colour grading and a live Mumbai clock. Google Photorealistic 3D Tiles load only when an API key is set and the device can handle them."
        },
        {
          title: "Fly through the regions",
          text: "Scrolling flies the camera from South Mumbai to the suburbs and Thane, with each region's story and addresses appearing as you arrive."
        },
        {
          title: "Find a residence",
          text: "A residences browser with segmented filters, a MapLibre map finder, a 3D tower explorer with floor bands, and \"see it at any hour\": one render re-lit live from sunrise to late night, with windows switching on through the evening."
        },
        {
          title: "A 3D enquiry flow",
          text: "Booking a site visit is four steps: residence, home, visit and details. Choosing a residence raises its tower in 3D, and your home type and budget highlight the band of floors that fits."
        },
        {
          title: "Legacy and NRI pages",
          text: "A draggable time machine that snaps to milestones, a family tree of projects, and for overseas buyers a 3D globe of the cities they write from, with live world clocks showing the gap to Mumbai time."
        },
        {
          title: "Details that feel like a building",
          text: "Page changes are a building going up: slats rise floor by floor with a floor counter, then lift away. On phones the menu is a lift panel, top floor first."
        },
        {
          title: "Everything else a developer site needs",
          text: "Insights magazine with article pages, searchable FAQ, investor document library, careers openings, CSR causes, a loyalty-benefits calculator and a draggable strip of the brand's latest social posts."
        }
      ],
      challenges: [
        {
          problem: "A whole city in 3D is heavy for phones and mid-range laptops.",
          solution: "Satellite imagery and OpenStreetMap buildings render by default; the photorealistic 3D tiles are lazy-loaded only when the device can take them. Per-frame values like the hour and globe rotation are written straight to the scene or the DOM, never through React state."
        },
        {
          problem: "The night skyline needed real building heights without loading map data at runtime.",
          solution: "A Python script bakes OpenStreetMap building heights into a small data file, which the night skyline draws as a grid of lit windows."
        },
        {
          problem: "A design-heavy site can break on small screens: overflow, tiny labels, sticky elements in the way.",
          solution: "Every screen got a pass: a 13.5px minimum text size from tablets up, no horizontal overflow, stacked labels, non-sticky filters on phones and a compact lift-panel footer."
        }
      ],
      results: [
        "16 routes, including prerendered residence and article pages.",
        "80 components and about 24,000 lines of TypeScript, built solo.",
        "Works on phones with a dedicated lift-panel menu and mobile layouts."
      ]
    },
    tagline: "3D City Concept Site for a Mumbai Real-Estate Developer",
    description: "A concept site for a Mumbai real-estate developer that opens above a 3D city: satellite Mumbai in three.js, a scroll flight across the regions, a 3D enquiry flow and building-rise page transitions.",
    tech: [
      "Next.js 16",
      "React Three Fiber",
      "three.js",
      "MapLibre",
      "GSAP",
      "Lenis",
      "TypeScript"
    ],
    highlights: [
      "3D satellite Mumbai from Sentinel-2 imagery and OpenStreetMap buildings",
      "3D enquiry flow, residence map finder and tower explorer",
      "16 routes, 80 components, about 24,000 lines, built solo"
    ],
    accent: "yellow"
  },
  {
    name: "School Management SaaS",
    slug: "school-management-saas",
    categories: [
      "web",
      "mobile",
      "client"
    ],
    image: {
      src: "/project-shots/school-management-saas.webp",
      alt: "School management SaaS: the Principal's overview dashboard with school calendar"
    },
    team: {
      part: "frontend",
      role: "Frontend and UI/UX: redesigned the public site, sign-in and every role and department dashboard, and added server-side department summaries on a team-built school SaaS."
    },
    build: [
      "Design system from the landing page",
      "42 public pages rebuilt by purpose",
      "Sign-in + step-by-step school setup",
      "24 role dashboards, light and dark",
      "Department desks with server-side counts",
      "Automated checks on every route"
    ],
    seo: {
      title: "School SaaS Redesign (Next.js) | Shreyash Tripathi",
      description: "How Shreyash Tripathi redesigned a multi-tenant school SaaS: 42 public pages, 24 role dashboards, department desks and 1,903 automated checks."
    },
    caseStudy: {
      overview: [
        "A multi-tenant school management platform: one product that runs admissions, attendance, timetables, exams, fees, payroll, transport, library, medical, hostel and communication for a whole school group, with a separate workspace for each of 24 roles, from owner and principal to teacher, parent and student.",
        "Shreyash Tripathi led the UI redesign on the team: he turned the landing page's look into a shared design system, rebuilt the public site and sign-in flow, reorganised every role's home screen, gave each department its own working layout, and added real summary numbers calculated on the server. Earlier he also designed a React Native mobile prototype with 18 role workspaces."
      ],
      howItWorks: [
        {
          title: "One design system",
          text: "The landing page's rules (type, spacing, colours, surfaces) were written down as a design-system document and turned into shared building blocks: one set for the public site and one for the app, including loading, empty, error and success states."
        },
        {
          title: "Public site, page by page",
          text: "About 42 pages rebuilt with layouts that fit their purpose: product pages with real dashboard screenshots and a filterable feature list, role pages with a numbered workflow, guides in a reading layout with a sticky contents list, comparisons as real tables, trust and legal pages in a documentation layout, pricing with a rollout planner, a timeline for how it works, a searchable FAQ, and new 404 and error pages."
        },
        {
          title: "Sign-in and school setup",
          text: "A two-column sign-in and sign-up, registration turned into a step-by-step setup assistant, and a cleaner workspace picker for people who hold more than one role."
        },
        {
          title: "Role dashboards",
          text: "Owner, director, principal, teacher, staff and family home screens reorganised for a clear hierarchy, with shared summary strips, sections and grouped lists, in light and dark mode on desktop and phone."
        },
        {
          title: "Department desks",
          text: "Each department opens on its real job: Library is a circulation desk, Admissions a stage pipeline, Medical today's visit log, Counsellor a caseload with safeguarding first, and Finance highlights overdue fees."
        },
        {
          title: "Real numbers from the server",
          text: "Library, Finance, Admissions, Transport, HR, Exams and Front office open with their own counts (copies on loan, collected this month, open enquiries, trips today), calculated on the server and limited to the user's school and permitted campuses."
        },
        {
          title: "Mobile prototype",
          text: "A React Native and Expo prototype with a welcome flow and 18 role workspaces (parent, student, teaching, finance, transport and more), a floating dock and glass-style surfaces with a reduced-transparency fallback, checked at 320, 390 and 1440 px."
        }
      ],
      challenges: [
        {
          problem: "A redesign across 252 pages and 24 roles can quietly break screens nobody looks at.",
          solution: "Automated browser checks walk every public route and every sidebar page for every role, at desktop and phone size, in light and dark mode, and fail on overflow, errors or broken states."
        },
        {
          problem: "Reviewing the pages turned up real bugs: guides said \"Field guide 0 of 5\", a comparison page linked to itself, the Teacher home said \"2 classes — Not assigned\", and the Family summary broke on phones.",
          solution: "Each was fixed at the source (data, links or layout) and covered by the checks, so it cannot come back unnoticed."
        },
        {
          problem: "Department summaries must never show another school's or campus's data.",
          solution: "Every count is computed on the server and filtered to the signed-in user's school and permitted campuses, then matched against seeded test records. Metrics the data could not support were swapped for honest alternatives."
        },
        {
          problem: "Years of styles had piled up, so the CSS was heavier than the UI needed.",
          solution: "A scanner found rules whose classes appear nowhere in the code; 235 dead rules (about 21 KB) were removed from 21 stylesheets, and the scanner was added for future cleanups."
        }
      ],
      results: [
        "252 pages build and the type check passes.",
        "Public site: 1,903 of 1,903 automated checks passed (every route, desktop and phone).",
        "24 of 24 role dashboards clean in light mode and 24 of 24 in dark mode.",
        "Sign-in: 46 of 46 checks; teacher views and role previews: 709 of 709.",
        "235 unused CSS rules (about 21 KB) removed."
      ]
    },
    tagline: "Multi-Tenant School SaaS: Site, Sign-In and 24 Role Dashboards Redesigned",
    description: "A school management platform for admissions, attendance, exams, fees, transport and more. I redesigned its public site, sign-in and all 24 role dashboards, and gave each department a working desk with real server-side numbers.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "Clerk",
      "Tailwind CSS",
      "Radix UI",
      "React Native"
    ],
    highlights: [
      "42 public pages and 24 role dashboards redesigned on one design system",
      "Department desks with server-side counts scoped to school and campus",
      "1,903 / 1,903 public checks; 24 / 24 roles clean in light and dark"
    ],
    accent: "green"
  },
  {
    name: "Real-Time AI Call Assistant",
    slug: "ai-call-assistant",
    categories: [
      "backend",
      "client"
    ],
    image: {
      src: "/project-shots/ai-call-assistant.webp",
      alt: "AI call assistant for Windows: answer settings with five AI providers in a fallback chain"
    },
    build: [
      "Mic + system audio capture (WASAPI)",
      "Live transcription, local Whisper fallback",
      "Context: pitch, notes, reference docs",
      "Answer gateway: 5 AI providers in order",
      "Floating overlay + main desk UI",
      "Local SQLite history + follow-up drafts"
    ],
    seo: {
      title: "Real-Time AI Call Assistant (Python) | Shreyash Tripathi",
      description: "How Shreyash Tripathi built a Windows AI call assistant: live transcription with a Whisper fallback, 5 AI providers with failover and a floating overlay."
    },
    caseStudy: {
      overview: [
        "A Windows desktop app that listens to both sides of a call, transcribes it live and suggests what to say next, using the user's own pitch, notes and reference documents. It is built for sales calls and everyday meetings, with coaching and follow-up drafts after the call.",
        "Shreyash Tripathi built it end to end: the Python desktop app with native Windows integration, real-time audio and speech recognition with failover, a Node.js gateway that routes answers across five AI providers and a local model, the desk and overlay UI, local history, and an end-to-end test suite that runs on the real desktop."
      ],
      howItWorks: [
        {
          title: "Two audio sources",
          text: "WASAPI captures the microphone and the system audio (loopback) separately, with voice-activity detection, so the transcript labels each line as You or Call."
        },
        {
          title: "Live transcription with failover",
          text: "Speechmatics streams words as people speak, including partial results that are revised as a sentence finishes. If the connection drops mid-call, a local Whisper model takes over from the buffered audio, so nothing said is lost."
        },
        {
          title: "Answers with five fallbacks",
          text: "A Node.js gateway sends the recent transcript and the user's context to the first configured provider (OpenAI, Anthropic, Gemini, xAI or Perplexity). If it fails, the next one answers with the same context. A bundled local model (llama.cpp) can also answer offline."
        },
        {
          title: "Desk and floating overlay",
          text: "A frameless dark desk app with native snapping and a sidebar that folds to icons on narrow windows. During a call, a small translucent panel floats on top: drag it, resize it, collapse it to a pill or make it click-through, and it never takes focus away from the app you are typing in."
        },
        {
          title: "Coaching and follow-up",
          text: "Objection coaching and a discovery checklist for sales calls, plus email and WhatsApp follow-up drafts written from what was actually promised on the call."
        },
        {
          title: "Private by default",
          text: "Transcripts and answers are stored in SQLite on the user's PC, searchable and reopenable for follow-up questions. API keys are kept in Windows Credential Manager, not in plain files."
        }
      ],
      challenges: [
        {
          problem: "A speech service can drop in the middle of a sentence, and a restart would lose what was being said.",
          solution: "Audio is buffered and replayed safely into the local Whisper model when the stream fails, so the transcript continues without gaps or duplicate lines. A test forces the failover mid-call against a real local Whisper."
        },
        {
          problem: "Any single AI provider can be slow, rate-limited or down at the moment the user needs an answer.",
          solution: "Five ordered answer slots share one context builder that trims the transcript and notes to fit each model, so a fallback answers with the same information. A Test All button checks every saved key."
        },
        {
          problem: "Desktop window behaviour (frameless windows, snapping, hotkeys, an always-on-top panel that must not steal focus) is easy to break and hard to test by hand.",
          solution: "Native Win32 handling for hit-testing, snapping and global hotkeys, and an end-to-end suite that drives the real desktop: window chrome, layouts, hotkeys, overlay focus, click-through, collapse and drag, a full session through a local speech-protocol server, history and single-instance behaviour."
        }
      ],
      results: [
        "About 6,800 lines of Python and 530 lines of Node.js, built in a day.",
        "Typical first suggested answer in about 1–2 seconds.",
        "End-to-end tests pass on the real Windows desktop, using temporary settings and throwaway keys so real calls are never touched.",
        "Packaged as a Windows app that installs for the current user."
      ]
    },
    tagline: "Windows Desktop App: Live Transcription and AI Suggestions During Calls",
    description: "A Windows desktop assistant that transcribes both sides of a call live and suggests what to say next from your own notes, with speech failover to local Whisper and five AI providers in a fallback chain.",
    tech: [
      "Python",
      "Win32 API",
      "Speechmatics",
      "Whisper",
      "Node.js",
      "LLM APIs",
      "SQLite",
      "llama.cpp"
    ],
    highlights: [
      "Dual-source live transcription with mid-call failover to local Whisper",
      "Answer gateway across 5 AI providers plus a local model",
      "Native Windows overlay and desk UI, tested end to end on the real desktop"
    ],
    accent: "magenta"
  },
  {
    name: "PurrCase",
    slug: "purrcase",
    categories: ["web"],
    image: { src: "/project-shots/purrcase.webp", alt: "PurrCase storefront: custom phone case designer home page" },
    build: ["Upload a photo","Case designer: drag, resize, canvas crop","Pick model, material, finish","Stripe checkout","Webhook verifies payment","Order saved (Prisma + Postgres) + email"],
    team: {
      part: "frontend",
      role: "Frontend: built the storefront UI and responsive design with Tailwind CSS and Radix UI, working with a teammate on the full-stack app.",
    },
    links: {
      demo: "https://purr-case.vercel.app",
      repo: "https://github.com/NEMYSESx/Purr-Case",
    },
    seo: {
      title: "PurrCase: Next.js E-Commerce Case Study | Shreyash Tripathi",
      description: "PurrCase is a custom phone-case store built with Next.js, Prisma and Kinde OAuth. Shreyash Tripathi built its frontend with Tailwind CSS and Radix UI.",
    },
    caseStudy: {
      overview: [
        "PurrCase turns a customer's own photo into a custom phone case. The shopper uploads an image, places it on a live phone mockup, chooses the phone model and case options, checks a final preview and pays — all in one guided three-step flow.",
        "It was built by a two-person team as a full-stack Next.js 14 app. Shreyash Tripathi owned the frontend: the storefront and landing page, the step-by-step configurator, the phone mockup and preview screens, and responsive layouts from mobile to desktop, built with Tailwind CSS and Radix UI components.",
      ],
      howItWorks: [
        {
          title: "Upload",
          text: "The customer drops an image into a drag-and-drop zone (react-dropzone); the file is stored through UploadThing and a new case configuration is created for it.",
        },
        {
          title: "Design",
          text: "The image can be dragged and resized over a phone frame (react-rnd). The shopper picks an iPhone model from iPhone X to iPhone 15, a case colour, a silicone or soft polycarbonate material and a smooth or textured finish, with every option validated by Zod.",
        },
        {
          title: "Preview",
          text: "A preview page shows the finished case with its model, material, finish and total price before the customer signs in with Kinde and checks out.",
        },
        {
          title: "Checkout",
          text: "Payment runs on Stripe Checkout. A signed Stripe webhook marks the order as paid, saves the shipping and billing addresses in PostgreSQL through Prisma, and sends an order-confirmation email built with React Email and delivered by Resend.",
        },
        {
          title: "Fulfilment",
          text: "An admin-only dashboard shows recent orders and revenue for the last week and month, and lets the store move each order from awaiting shipment to shipped to fulfilled.",
        },
      ],
      challenges: [
        {
          problem: "What the customer sees in the designer has to be exactly what gets printed, even though the image can be dragged, resized and viewed on any screen size.",
          solution: "The designer measures the phone frame and the image with getBoundingClientRect, redraws only the area inside the case onto an HTML canvas, and uploads that cropped PNG as the final design, so the saved file matches the on-screen preview.",
        },
        {
          problem: "A custom-product checkout has several stages, and shoppers drop off when they lose track of where they are.",
          solution: "A three-step progress bar (Add image, Customize design, Summary) follows the current route, each step carries the configuration id in the URL, and a live phone mockup keeps the design visible from upload to payment.",
        },
        {
          problem: "An order must never be marked as paid unless the payment really went through.",
          solution: "Orders are updated only by a Stripe webhook whose signature is verified with the webhook secret; only then is the order marked paid, the addresses saved and the confirmation email sent.",
        },
      ],
      results: [
        "Shipped and live at purr-case.vercel.app with a complete browse → design → pay → fulfil flow.",
        "Case designer supports 6 iPhone models (iPhone X to iPhone 15), 2 materials and 2 finishes.",
        "Orders move through 3 tracked states (awaiting shipment, shipped, fulfilled) in an admin dashboard with weekly and monthly revenue.",
      ],
    },
    tagline: "Custom Mobile Cover E-Commerce Platform",
    description:
      "A full-stack e-commerce store where customers design their own phone case from a photo, preview it and pay with Stripe.",
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Radix UI", "Prisma", "PostgreSQL", "Kinde Auth", "Stripe", "UploadThing", "Resend"],
    highlights: [
      "Three-step case designer: upload a photo, drag and resize it on a phone mockup, pick model, material and finish.",
      "Stripe checkout with webhook-confirmed orders, Prisma + PostgreSQL data and Resend order emails.",
      "Frontend (Shreyash): responsive storefront and configurator UI built with Tailwind CSS and Radix UI.",
    ],
    accent: "cyan",
  },
  {
    name: "SketchRace",
    slug: "sketchrace",
    categories: ["web","backend"],
    image: { src: "/project-shots/sketchrace.webp", alt: "SketchRace lobby: create or join a multiplayer drawing room" },
    build: ["Players join a room","Socket.IO game server","Drawer streams strokes","Server relays to every player","Server-timed rounds and hints","Speed-based scoring"],
    team: {
      part: "backend",
      role: "Backend: built the real-time Socket.IO game server behind live drawing sync, turn rotation, hints and scoring, working with a teammate who built the Next.js frontend.",
    },
    links: {
      demo: "https://sketchrace.vercel.app",
      repo: "https://github.com/PRINCEjain0/sketchrace",
      article: "https://dev.to/shreyashtripathi/building-a-real-time-multiplayer-drawing-game-with-socketio-rooms-timers-scoring-and-the-bugs-3i4j",
    },
    seo: {
      title: "SketchRace: Real-Time Multiplayer Game | Shreyash Tripathi",
      description: "How the SketchRace game server works: a real-time multiplayer drawing and guessing game with Socket.IO rooms, live strokes, timers and scoring.",
    },
    caseStudy: {
      overview: [
        "SketchRace is a real-time multiplayer drawing and guessing game that runs in the browser. Players join a room, one player draws a secret word on a shared canvas, and everyone else races to guess it in the chat before the timer runs out. Faster correct guesses score more points.",
        "It was built by a two-person team. Shreyash Tripathi built the backend: the Socket.IO game server that keeps every player in a room in sync. A teammate built the Next.js 15 and React 19 frontend, which connects to the server with socket.io-client.",
      ],
      howItWorks: [
        {
          title: "Rooms",
          text: "Every match runs in its own room, reached at /room/[roomId]. The server tracks who is in each room, whose turn it is to draw, and each player's score.",
        },
        {
          title: "Word selection",
          text: "At the start of a turn the server opens a word-selection window for the drawer, who picks one of several randomly generated words; the choice comes back to the server as a word-selected event.",
        },
        {
          title: "Live drawing",
          text: "Each stroke on the Canvas API surface is sent as a drawing event and broadcast to everyone else in the room, so all canvases show the same picture as it is drawn. A clear-canvas event wipes every canvas at once.",
        },
        {
          title: "Guessing and scoring",
          text: "Guesses arrive as chat messages during a 45-second guessing window. With 20 seconds left, the server reveals two random letters of the word, sent only to the guessers. A correct guess earns the guesser 10 points (reduced by 20% after the hint) and the drawer 5, and if everyone gets it the turn ends early with a 10-point drawer bonus.",
        },
        {
          title: "Game flow",
          text: "Each turn starts with a 7-second word-selection countdown, which the drawer can skip (force-end-timer). The pen then rotates to the next player; after everyone has drawn the round advances, and after 3 rounds the server sends final scores and ends the game.",
        },
      ],
      challenges: [
        {
          problem: "Every player's canvas has to show the drawing as it happens; sending whole images after each stroke would be slow and heavy.",
          solution: "The server relays small drawing events for each stroke to the other players in the same room, and each client replays them on its own canvas, so pictures stay in sync with very little data per update.",
        },
        {
          problem: "Timers and turns must be the same for everyone, or one player's clock could run ahead of another's.",
          solution: "The server owns the game clock: it announces the word-selection and guessing phases to the whole room, broadcasts a tick every second, and rotates the drawer after each turn, so every client follows one shared timeline.",
        },
        {
          problem: "Scoring has to reward both sides: players who guess, and the drawer whose sketch made the word guessable.",
          solution: "The server keeps every score. Guessers earn 10 points (20% less if they saw the hint); the drawer earns 5 per correct guess, 10 more if everyone gets it, and an end-of-turn bonus scaled by the share of players who guessed. Scores are broadcast after every change and totalled on the final scoreboard.",
        },
      ],
      results: [
        "Shipped and live at sketchrace.vercel.app as a playable multiplayer game in the browser.",
        "The game runs on 10 real-time Socket.IO event types, covering drawing, canvas clearing, word choice, timers, chat, scoring and game resets.",
        "Separate rooms at /room/[roomId] let multiple matches run at the same time.",
      ],
    },
    tagline: "Real-Time Multiplayer Drawing & Guessing Game",
    description:
      "A live multiplayer drawing game where players take turns sketching and guessing, racing against the clock for points.",
    tech: ["Socket.IO", "Node.js", "Canvas API", "Next.js 15", "React 19", "Tailwind CSS"],
    highlights: [
      "Backend (Shreyash): Express + Socket.IO game server for rooms, live drawing sync, server-owned timers, hints and scoring.",
      "Shared drawing surface on the Canvas API, with strokes broadcast to every player in the room.",
      "Timed rounds with random word choices, chat guessing and a final scoreboard.",
    ],
    accent: "magenta",
  },
  {
    name: "Job Portal",
    slug: "mern-job-portal",
    categories: ["web","backend"],
    image: { src: "/project-shots/mern-job-portal.webp", alt: "Job Portal home page with job search" },
    build: ["Next.js 15 pages","REST route handlers","bcrypt + JWT auth","Jobs, applications, profiles","PostgreSQL (8 tables)"],
    seo: {
      title: "Job Portal & Job Board App Case Study | Shreyash Tripathi",
      description: "Job portal and job board app by Shreyash Tripathi, built with Next.js 15, TypeScript, JWT auth and REST APIs: job search, applications and a dashboard.",
    },
    links: {
      demo: "https://v0-mern-job-portal-one.vercel.app",
      repo: "https://github.com/Yaminam/jobportal",
      article: "https://dev.to/shreyashtripathi/building-a-job-portal-with-nextjs-15-route-handlers-auth-applications-and-the-schema-behind-them-4of4",
    },
    caseStudy: {
      overview: [
        "Job Portal connects job seekers and employers in one app. Candidates search and filter openings, save jobs for later and apply; employers post new roles; and everyone gets a personal dashboard that tracks their activity.",
        "Shreyash Tripathi built it end to end as a full-stack Next.js 15 app with the App Router and TypeScript: the pages and UI, the REST API routes, authentication and the database schema.",
      ],
      howItWorks: [
        {
          title: "Authentication",
          text: "Register and login API routes hash passwords with bcrypt and issue JSON Web Tokens, with separate sign-up flows for job seekers and employers.",
        },
        {
          title: "Jobs and applications",
          text: "REST endpoints serve jobs, applications, profiles and resumes. The job board filters by keyword, location and job type, and candidates can save jobs and track every application they send.",
        },
        {
          title: "Data model",
          text: "A relational PostgreSQL schema covers users, companies, jobs, applications, saved jobs, skills, work experience and education, with seed data for development.",
        },
        {
          title: "Dashboard",
          text: "Each user gets a dashboard with application and saved-job stats and recent activity; employers post new openings from a dedicated form.",
        },
        {
          title: "Interface",
          text: "Responsive layouts from mobile to desktop, a dark/light theme that follows the system setting, and loading states while jobs load, built with Tailwind CSS and shadcn/ui components.",
        },
      ],
      challenges: [
        {
          problem: "Job seekers and employers need accounts, and passwords must never be stored or compared in plain text.",
          solution: "The register route hashes passwords with bcrypt (12 salt rounds) and the login route compares hashes before signing a JSON Web Token for the session.",
        },
        {
          problem: "A job portal's data is highly connected: people, companies, jobs, applications, saved jobs and full profiles all reference each other.",
          solution: "A relational PostgreSQL schema with foreign keys ties users, companies, jobs, applications, saved jobs, skills, work experience and education together, with seed data for testing.",
        },
        {
          problem: "A candidate must never be able to apply to the same job twice, even with a double click or a retried request.",
          solution: "The applications API rejects a second application for the same job and user with a clear error, and the database schema backs it up with a UNIQUE (job_id, user_id) constraint; saved jobs use the same rule.",
        },
      ],
      results: [
        "Shipped and live at v0-mern-job-portal-one.vercel.app, with the source public on GitHub.",
        "12 pages, including jobs, companies, dashboard, post a job, profile, resume, pricing, login and sign-up.",
        "6 REST API routes (register, login, jobs, applications, profile, resume) and an 8-table database schema.",
      ],
      note: "The live demo is a working prototype: its API routes serve in-memory sample data and the dashboard keeps state in the browser, while the SQL schema is ready for a real PostgreSQL database.",
    },
    tagline: "Full-Stack Recruitment Platform",
    description:
      "A full-stack job portal where candidates search, save and apply for jobs and employers post openings, with JWT auth, REST APIs and a personal dashboard.",
    tech: ["Next.js 15", "TypeScript", "REST API", "JWT", "bcrypt", "PostgreSQL", "Tailwind CSS", "shadcn/ui"],
    highlights: [
      "Built the full stack with the Next.js 15 App Router, TypeScript and REST API routes.",
      "JWT authentication with bcrypt password hashing for job seekers and employers.",
      "Job search with filters, saved jobs, application tracking and a user dashboard; deployed on Vercel.",
    ],
    accent: "green",
  },
  {
    // Internal tool built at work: kept anonymous on purpose (no product/company name, no repo or live link).
    name: "Asset & Credential Vault",
    slug: "asset-credential-vault",
    categories: ["web","client"],
    image: { src: "/project-shots/asset-credential-vault.webp", alt: "Zero-knowledge vault encryption flow: password, PBKDF2, AES-256-GCM, ciphertext-only database" },
    build: ["Master password (never sent)","PBKDF2 key in the browser","AES-256-GCM encryption","Database stores ciphertext only"],
    links: { article: "https://dev.to/shreyashtripathi/building-a-zero-knowledge-vault-in-the-browser-with-webcrypto-no-crypto-libraries-51k4" },
    seo: {
      title: "Zero-Knowledge Asset & Credential Vault | Shreyash Tripathi",
      description: "Zero-knowledge asset, credential and billing manager by Shreyash Tripathi, built with Next.js, Supabase and WebCrypto: QR asset labels and invoice OCR.",
    },
    caseStudy: {
      overview: [
        "An internal tool for the digital agency where Shreyash works, replacing scattered spreadsheets with one place for the team's hardware inventory, service logins, environment variables and vendor bills. Every record is encrypted in the browser under a master password, so the database only ever stores ciphertext.",
        "Shreyash Tripathi built it end to end as a Next.js 15, React 19 and TypeScript app on Supabase (Postgres, Storage and row-level security): about 16,000 lines of TypeScript, with the entire encryption layer on the browser's built-in WebCrypto API and no third-party crypto libraries.",
      ],
      howItWorks: [
        {
          title: "Unlock",
          text: "The master password and a per-vault salt go through PBKDF2-SHA256 with 600,000 iterations to derive an AES-256-GCM key. The key lives only in memory for the session and is dropped when the vault locks; the password never leaves the tab.",
        },
        {
          title: "Asset inventory and QR labels",
          text: "Each hardware asset gets a readable tag built from its category (for example LT-0007 for a laptop) and a printable 70 x 35 mm thermal label with a QR code. Scanning the label with any phone opens a read-only view of what's printed on it, without unlocking the vault.",
        },
        {
          title: "Who has what",
          text: "An allocation view lists every employee with the assets assigned to them, built around the offboarding question: what does this person need to hand back?",
        },
        {
          title: "Credentials and environments",
          text: "Logins and environment variables live alongside the assets. Provider templates pre-fill the exact key names each service expects, .env files can be imported directly, and a generator and health audit score password strength with a deliberately pessimistic entropy estimate.",
        },
        {
          title: "Bills and spend",
          text: "Invoice PDFs are read through pdf.js, with Tesseract OCR as a fallback for scans and photos, and turned into billing entries one at a time or in bulk. Spend dashboards break costs down per currency and never add INR to USD.",
        },
        {
          title: "Sharing",
          text: "One-time share links are bound to a named recipient: the key is derived from a random token in the URL fragment plus the recipient's name, so neither the database nor a link leaked into a chat can read the shared entry.",
        },
      ],
      challenges: [
        {
          problem: "The data has to stay private even from the database that stores it, including whoever administers it.",
          solution: "A zero-knowledge design: titles, usernames, URLs, owners and attached files are all encrypted in the browser with AES-256-GCM before upload, so Postgres and Storage hold only initialisation vectors and ciphertext, with no readable metadata at all.",
        },
        {
          problem: "Asset labels must work when anyone scans them with a phone, without ever exposing the vault.",
          solution: "The QR code carries only what is already printed on the label, inside the URL fragment, which browsers never send to a server. The scan page needs no unlock and makes no network request; labels print from the unlocked tab, with each QR drawn as one SVG path instead of about 5,000 rectangles to keep print jobs fast.",
        },
        {
          problem: "Every dependency that touches plaintext credentials is a supply-chain risk.",
          solution: "The dependency surface is kept small on purpose: a hand-written .xlsx reader built on the browser's DecompressionStream replaces a spreadsheet library, and service logos ship as bundled path data rather than being fetched from a logo CDN, which would reveal which services the vault holds.",
        },
      ],
      results: [
        "Built and deployed for internal use at the agency, covering hardware assets, logins, environment variables and vendor bills in one encrypted app.",
        "About 16,000 lines of TypeScript and 7 database migrations, with encryption on WebCrypto alone (no third-party crypto libraries).",
        "Zero plaintext in the database: PBKDF2-SHA256 (600,000 iterations) and AES-256-GCM for every record and file.",
      ],
      note: "This is an internal tool, so there's no public demo or source code link; details that would identify the company or its data are left out.",
    },
    tagline: "Zero-Knowledge Asset, Credential & Billing Manager",
    description:
      "An internal tool for tracking hardware assets, logins, environment variables and vendor bills, encrypted end to end in the browser so the database never sees plaintext.",
    tech: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "PostgreSQL", "WebCrypto", "pdf.js", "Tesseract.js"],
    highlights: [
      "Asset inventory with printable QR labels and a who-has-what view for offboarding.",
      "Zero-knowledge encryption: PBKDF2 + AES-256-GCM in the browser, ciphertext-only database.",
      "Invoice OCR, multi-currency spend tracking and one-time share links bound to a recipient.",
    ],
    accent: "yellow",
  },
  {
    name: "goredis",
    slug: "goredis",
    categories: ["backend"],
    image: { src: "/project-shots/goredis.webp", alt: "goredis terminal session: redis-cli commands and benchmark throughput" },
    build: ["redis-cli / any Redis client","TCP + RESP2 parser","Command engine","In-memory store + TTL heap","Append-only file (group commit)","Prometheus metrics → Grafana"],
    seo: {
      title: "goredis: Redis-Inspired Database in Go | Shreyash Tripathi",
      description: "How I built goredis, a Redis-compatible in-memory database in Go: RESP2 over TCP, TTLs, AOF persistence, Prometheus metrics, Docker and Kubernetes.",
    },
    caseStudy: {
      overview: [
        "goredis is a Redis-inspired, in-memory key-value server written from scratch in Go. It speaks the Redis wire protocol (RESP2) over TCP, so redis-cli and standard Redis client libraries work with it for the commands it supports.",
        "Shreyash Tripathi built it solo as a systems project: the protocol parser, the command engine, the storage layer with expiry, crash-safe append-only-file persistence, and the full production setup around it (metrics, health probes, Docker, Kubernetes, CI, dashboards and incident runbooks).",
      ],
      howItWorks: [
        { title: "Protocol", text: "A RESP2 parser and encoder over TCP with pipelining and inline commands, plus request size limits so a malformed or oversized request can't exhaust memory." },
        { title: "Commands", text: "21 Redis commands, including SET with EX, PX, EXAT, PXAT, NX, XX, KEEPTTL and GET, EXPIRE with NX, XX, GT and LT, TTL, PERSIST, AUTH, SELECT and BGREWRITEAOF." },
        { title: "Storage and expiry", text: "A map guarded by a read-write lock, with exact TTLs (an expired key is never visible), a min-heap so DBSIZE excludes expired keys cheaply, and one bounded background sweeper." },
        { title: "Persistence", text: "An append-only file with always, everysec or no fsync, group commit, safe recovery from a crash mid-write, AOF rewrite for compaction, an OS file lock against two writers, and a repair tool." },
        { title: "Operations", text: "Structured logs, Prometheus metrics, health and readiness endpoints, graceful shutdown, password auth, protected mode and maxmemory, with a Grafana dashboard, alerts and incident runbooks." },
        { title: "Delivery", text: "A multi-stage, distroless, non-root Docker image; Kubernetes manifests with a persistent volume, probes, NetworkPolicy and a security context; and GitHub Actions CI that builds, scans and deploys to a test cluster." },
      ],
      challenges: [
        { problem: "A crash in the middle of a write can leave a half-written record at the end of the append-only file, and blindly loading it would corrupt the data.", solution: "Recovery detects a truncated final record and loads everything before it, refuses to load files that are corrupt elsewhere, and ships a goredis-check-aof tool to repair them." },
        { problem: "fsync on every write is durable but slow: each acknowledged write waits for the disk.", solution: "Group commit batches concurrent writes into one fsync. Measured under the always policy, 449,756 writes needed only 59,752 fsyncs, about 7.5 writes per fsync." },
        { problem: "Expired keys must never be returned, but scanning the whole dataset to delete them is expensive.", solution: "Every read checks expiry exactly, while a min-heap tracks the next keys to expire so one bounded background sweeper and DBSIZE stay cheap." },
      ],
      results: [
        "137,509 commands/s for a 1:1 GET/SET mix, and 375,831 commands/s with pipelining (everysec fsync, 50 clients, 2-vCPU Linux CI runner).",
        "21 Redis commands working with redis-cli and standard client libraries, about 7,300 lines of Go, with unit, fuzz, integration and end-to-end tests.",
        "CI builds and smoke-tests the Docker image (0 known vulnerabilities in the scan) and deploys the Kubernetes manifests to a test cluster, checking auth, probes and data surviving a pod restart.",
      ],
      note: "goredis is an independent learning and portfolio project, not a Redis fork. It implements a documented subset of Redis (strings, database 0, RESP2, no TLS or ACLs), and its benchmarks were not compared with Redis.",
    },
    tagline: "Redis-Inspired In-Memory Database in Go",
    description:
      "A Redis-compatible key-value server written from scratch in Go, with TTLs, crash-safe AOF persistence, Prometheus metrics, Docker, Kubernetes and CI.",
    tech: ["Go", "RESP2 / TCP", "Prometheus", "Grafana", "Docker", "Kubernetes", "GitHub Actions"],
    highlights: [
      "Built a Redis-compatible server in Go: 21 commands, TTLs and append-only-file persistence with group commit.",
      "Measured 137k commands/s (375k/s pipelined) on a 2-vCPU Linux runner.",
      "Shipped with Prometheus metrics, a Grafana dashboard, Docker, Kubernetes manifests and CI.",
    ],
    accent: "cyan",
  },
  {
    name: "Finance Mobile App",
    slug: "finance-mobile-app",
    categories: ["mobile","client"],
    image: {
      src: "/project-shots/finance-mobile-app.webp",
      alt: "Finance mobile app case study: 20 screens, 5 role-based homes, 6 home-screen widgets"
    },
    build: [
      "Sign in + biometric app lock",
      "Role-based home (5 roles)",
      "Finance inbox: swipe to approve",
      "Live API + encrypted offline cache",
      "Invoice PDFs and reminders",
      "Push notifications + home-screen widgets"
    ],
    seo: {
      title: "React Native Finance App Case Study | Shreyash Tripathi",
      description: "How I built an Android finance app with React Native and Expo: role-based homes, swipe-to-approve, invoice PDFs, offline mode, widgets and SSL pinning."
    },
    caseStudy: {
      overview: [
        "A read-first Android companion app for a client-profitability and cash platform used by service businesses. Founders and finance leads use it to see revenue, cash and risk client by client, know who owes what, and approve bills, payments and reimbursements in one tap.",
        "Shreyash Tripathi built the app on his own, from the first screens through live data, roles, quick actions, push notifications, app lock, home-screen widgets and a security audit, shipping 15 versions in under two weeks."
      ],
      howItWorks: [
        {
          title: "Role-based homes",
          text: "Five roles (admin and finance manager, department head, accountant, employee and more) each get their own home screen, with demo accounts to switch between."
        },
        {
          title: "Finance inbox",
          text: "A mail-style approvals inbox sorted by urgency, with swipe-to-approve, multi-select and a card-by-card Review mode."
        },
        {
          title: "Money and clients",
          text: "Overdue invoices grouped by client, a needs-attention carousel, client ledgers and invoice PDFs with a GST breakdown."
        },
        {
          title: "Reminders",
          text: "Invoice reminder stages at 15, 30 and 45 days, plus daily, tax-deadline and festival reminders and push notifications."
        },
        {
          title: "Widgets",
          text: "Six Android home-screen widgets: Approvals, Next deadline, Quick actions, Collections, My requests and Today."
        },
        {
          title: "Security",
          text: "Certificate pinning, an encrypted offline cache and widget data (XChaCha20-Poly1305), biometric app lock, blocked screenshots and a rooted-device warning."
        }
      ],
      challenges: [
        {
          problem: "The home-screen widgets never drew: the React Compiler rewrote components in a way that broke when the widget library called them as plain functions.",
          solution: "Opted the widget files out of the compiler. Test renders went from 0 of 216 working to 216 of 216."
        },
        {
          problem: "The app crashed at startup because the PDF library needs a text decoder the Hermes engine doesn't have.",
          solution: "Wrote a small polyfill and loaded the PDF code only when an invoice PDF is first requested."
        },
        {
          problem: "Each role sees and can do different things, and edge cases slip through: acting on already-decided requests, financial-year maths in January to March, cache-restore races.",
          solution: "Ran a full role audit and fixed 40 issues in one pass, then hardened security in the next release."
        }
      ],
      results: [
        "Shipped to testers as an Android APK, versions 1.0.1 to 1.0.15.",
        "20 screens, 5 role-based homes and 6 home-screen widgets.",
        "APK size cut by building only phone CPU architectures and enabling R8 code shrinking."
      ],
    },
    tagline: "React Native Finance App for Service Businesses",
    description: "An Android app where founders and finance teams see revenue, cash and risk per client, and approve bills and payments in one tap.",
    tech: [
      "React Native",
      "Expo",
      "TypeScript",
      "TanStack Query",
      "SSL pinning",
      "Android widgets"
    ],
    highlights: [
      "Built solo: 20 screens, 5 role-based homes, 6 widgets.",
      "Swipe-to-approve inbox, invoice PDFs, offline mode.",
      "Security hardening: pinning, encrypted cache, biometric lock."
    ],
    accent: "cyan"
  },
  {
    name: "Affiliate-Marketing SaaS",
    slug: "affiliate-marketing-saas",
    categories: ["web","backend","client"],
    image: {
      src: "/project-shots/affiliate-marketing-saas.webp",
      alt: "Affiliate-marketing SaaS case study: 41 pages, 31 SQL migrations, 4 portals"
    },
    build: [
      "Affiliate shares /go/ link",
      "Click tracked + UTM auto-tagged",
      "Store order webhook",
      "Attribution + fraud score",
      "Commission, GST/TDS invoice",
      "Payout"
    ],
    seo: {
      title: "Affiliate-Marketing SaaS Case Study | Shreyash Tripathi",
      description: "How I built a multi-tenant affiliate-marketing SaaS: link tracking, attribution, fraud scoring, GST/TDS invoicing and payouts on Next.js and Supabase."
    },
    caseStudy: {
      overview: [
        "An India-first affiliate-marketing platform for D2C and Shopify brands: affiliates share tracked links, the platform attributes sales, scores fraud, calculates commissions with GST and TDS, and handles invoices and payouts.",
        "Shreyash Tripathi built it on his own: first a complete frontend simulation, then the real Supabase backend, the Cloudflare Workers deployment, UTM auto-tagging and promo-platform capture."
      ],
      howItWorks: [
        {
          title: "Four portals",
          text: "41 pages across a merchant app, an affiliate portal, an admin console and auth."
        },
        {
          title: "Tracked links",
          text: "A /go/[code] redirect records each click and adds UTM tags automatically before sending the visitor on."
        },
        {
          title: "Orders and attribution",
          text: "Shopify order webhooks come in, sales are attributed to affiliates, and outbound webhooks notify other systems."
        },
        {
          title: "Money",
          text: "A GST/TDS invoice engine, refund clawback, disputes and payouts."
        },
        {
          title: "Trust and safety",
          text: "A fraud-scoring engine and KYC data encrypted at rest."
        },
        {
          title: "Security model",
          text: "31 SQL migrations with row-level security and no service-role key anywhere: privileged actions go through narrow database functions."
        }
      ],
      challenges: [
        {
          problem: "The app crashed on Cloudflare Workers: Turbopack builds broke the runtime and the cache revalidation deadlocked.",
          solution: "Forced the Cloudflare build onto webpack, removed the incompatible middleware file and made routes dynamic to avoid the deadlock."
        },
        {
          problem: "A null-handling bug in a database function would have let staff of one tenant read another tenant's KYC data.",
          solution: "Caught it in review and fixed the function before release, so tenant isolation holds."
        },
        {
          problem: "Dashboards showed zero for today in India, and the scheduled webhook job sent some deliveries twice.",
          solution: "Aligned day buckets and lookups on the same time zone, and fixed the dispatch race with a migration so in-flight deliveries aren't picked again."
        }
      ],
      results: [
        "Deployed to Cloudflare Workers with a real Supabase backend.",
        "41 pages, 31 SQL migrations, 4 portals.",
        "Zero service-role keys in the app: every privileged action is a narrow, audited database function."
      ],
    },
    tagline: "Multi-Tenant Affiliate Tracking, Commissions & Payouts",
    description: "A SaaS where brands run affiliate programs: tracked links, attribution, fraud scoring, GST/TDS invoicing and payouts.",
    tech: [
      "Next.js 16",
      "Supabase",
      "Postgres RLS",
      "Cloudflare Workers",
      "Tailwind CSS"
    ],
    highlights: [
      "Built solo: 41 pages, 4 portals.",
      "Tracked links with auto UTM, fraud scoring.",
      "31 migrations, no service-role key."
    ],
    accent: "green"
  },
  {
    name: "Spirits-Brand Corporate Website",
    slug: "spirits-brand-website",
    categories: ["web","client"],
    image: {
      src: "/project-shots/spirits-brand-website.webp",
      alt: "Spirits-brand corporate website case study: scroll-driven 3D glass bottle, 16 routes, 59 components"
    },
    team: {
      part: "frontend",
      role: "Frontend and 3D: built the scroll-driven 3D glass bottle, the cinematic intro, page transitions and the custom cursor on a team-built site."
    },
    build: [
      "Cinematic intro (curtain wipe)",
      "Scroll-driven 3D glass bottle",
      "Gold-edged page transitions",
      "Heritage reel + history timeline",
      "Brand pages + careers form"
    ],
    seo: {
      title: "3D Brand Website (React Three Fiber) | Shreyash Tripathi",
      description: "How I built a scroll-driven 3D glass bottle, cinematic intro and custom cursor for a global spirits brand's corporate site with Next.js and three.js."
    },
    caseStudy: {
      overview: [
        "The Indian corporate website for a global wine and spirits group, built as a cinematic, motion-led experience rather than a product catalogue.",
        "Shreyash Tripathi built the signature interactions: a 3D glass bottle that rotates and travels as you scroll, the intro, the page transitions, the cursor and several content bands."
      ],
      howItWorks: [
        {
          title: "3D bottle",
          text: "A pinned glass bottle on the home page (three.js via React Three Fiber) rotates with scroll and travels from cap to base, with a fallback when WebGL isn't available."
        },
        {
          title: "Intro and transitions",
          text: "A cinematic intro with a curtain wipe and gold-edged transitions between pages."
        },
        {
          title: "Custom cursor",
          text: "A wine-glass cursor that releases droplets on click."
        },
        {
          title: "Storytelling",
          text: "A brand-highlights band on every page, a horizontal heritage reel and a history timeline."
        },
        {
          title: "Scale",
          text: "16 page routes, 66 brand detail pages and 59 components, with smooth scrolling (Lenis) and Framer Motion."
        }
      ],
      challenges: [
        {
          problem: "The custom cursor drifted out of place over the fixed navbar.",
          solution: "It was inside the smooth-scroll wrapper; moving it to be a direct child of the page body fixed the offset."
        },
        {
          problem: "Dense navigation links fired rapid hover events and made the glass cursor jitter.",
          solution: "Removed the hover scale on the cursor so it stays steady."
        },
        {
          problem: "A real-time 3D glass material is expensive on mid-range devices.",
          solution: "Used a lighter glass material, paused the canvas when off screen and lowered the pixel ratio."
        }
      ],
      results: [
        "A scroll-driven 3D centrepiece with a graceful fallback.",
        "16 routes, 66 brand pages and 59 components on the team site.",
        "Smooth on mid-range hardware after the 3D performance work."
      ],
    },
    tagline: "Cinematic 3D Corporate Website",
    description: "A motion-led corporate site for a global spirits group, with a scroll-driven 3D glass bottle and cinematic transitions.",
    tech: [
      "Next.js 15",
      "React Three Fiber",
      "three.js",
      "Framer Motion",
      "Lenis"
    ],
    highlights: [
      "Scroll-driven 3D glass bottle.",
      "Cinematic intro and page transitions.",
      "3D performance tuning."
    ],
    accent: "yellow"
  },
  {
    name: "Boarding-School Website",
    slug: "school-website",
    categories: ["web","client"],
    image: {
      src: "/project-shots/school-website.webp",
      alt: "Heritage boarding-school website case study: about 50 routes, campus-finder quiz, CSS and media cut"
    },
    build: [
      "3D photo-globe intro",
      "Parent journey + mega-menu",
      "6-question campus finder",
      "In-page site search + prospectus",
      "Responsive overhaul (9 phases)",
      "Playwright visual + a11y tests"
    ],
    seo: {
      title: "School Website Redesign Case Study | Shreyash Tripathi",
      description: "How I rebuilt a heritage boarding school's website: campus-finder quiz, 3D globe intro, 50 routes, CSS cut by a third and media cut by 32%, with Next.js."
    },
    caseStudy: {
      overview: [
        "A full redesign of a heritage boarding school's website with two campuses, organised around how parents actually decide: from first impression to finding the right campus to downloading the prospectus.",
        "Shreyash Tripathi led the build across several iterations (more than 750 commits), from the first redesign to the go-live version, including testing and performance work."
      ],
      howItWorks: [
        {
          title: "Parent journey",
          text: "About 50 page routes organised around the parent's decision, with a mega-menu and a prospectus download."
        },
        {
          title: "Campus finder",
          text: "An adaptive, branching 6-question quiz that recommends the right campus."
        },
        {
          title: "First impression",
          text: "A 3D rotating photo-globe intro with a loading screen."
        },
        {
          title: "Search",
          text: "Site search that looks inside page content, not just titles."
        },
        {
          title: "Quality",
          text: "About 30 Playwright test files with visual baselines for desktop, touch and page families, plus accessibility tests and a 519-screenshot device report."
        }
      ],
      challenges: [
        {
          problem: "The stylesheet had grown to over 30,000 lines.",
          solution: "Cut it from 30,843 to 21,111 lines (7,065 to 4,822 rules) and split a 4,300-line file into 13, with every page staying screenshot-identical under the visual tests."
        },
        {
          problem: "Heavy media slowed the site down.",
          solution: "Reduced site media from 1.1 GB to 751 MB, and the client's camera photos from 212 MB to 25 MB (about 91% smaller)."
        },
        {
          problem: "The client asked to stop screenshots of photos, but screen-capture blanking can't really block them and blanked the page when visitors switched tabs.",
          solution: "Dropped it and kept only the protections that actually work, so normal browsing isn't broken."
        }
      ],
      results: [
        "Taken to go-live with about 50 routes.",
        "CSS cut by about a third with no visual change, verified by screenshot tests.",
        "Media weight down by 32%, camera photos down 91%."
      ],
    },
    tagline: "Parent-First Redesign for a Two-Campus School",
    description: "A redesigned school website built around the parent's decision: campus-finder quiz, 3D intro, site search and a prospectus.",
    tech: [
      "Next.js 16",
      "Tailwind CSS",
      "GSAP",
      "Lenis",
      "Playwright"
    ],
    highlights: [
      "Campus-finder quiz and 3D intro.",
      "CSS cut by a third, screenshot-verified.",
      "Media down 32%."
    ],
    accent: "magenta"
  },
  {
    name: "Ayurvedic Wellness Store",
    slug: "ayurvedic-shopify-store",
    categories: ["shopify","client"],
    image: {
      src: "/project-shots/ayurvedic-shopify-store.webp",
      alt: "Shopify wellness store case study: theme refactor and redesign, global CSS cut almost in half"
    },
    build: [
      "Audit the live theme",
      "Pull inline CSS/JS into assets",
      "Scope styles per page",
      "New sections + mega menu",
      "Rebuild the product page",
      "Metafield-driven content"
    ],
    seo: {
      title: "Shopify Store Redesign Case Study | Shreyash Tripathi",
      description: "How I refactored and redesigned a live Shopify wellness store: CSS cut in half, new metafield sections, a rebuilt product page and a pack-pricing fix."
    },
    caseStudy: {
      overview: [
        "A live Shopify store for an Ayurvedic wellness brand selling herbal supplements, teas and skin products in ritual packs. The theme had grown hard to change: hand-written CSS sat inside the vendor build file and many sections carried their own inline styles and scripts.",
        "Shreyash Tripathi refactored the theme and then redesigned the key pages in 92 commits over three days, keeping the store running throughout."
      ],
      howItWorks: [
        {
          title: "Refactor",
          text: "Moved 2,114 lines of hand-written CSS out of the vendor Tailwind build, pulled inline CSS and JS out of more than 20 sections into named asset files, and removed dead code. Global CSS went from 1,267 to 680 lines."
        },
        {
          title: "Scoped styles",
          text: "Stylesheets now load only on the pages that use them, documented in a codebase and CSS architecture guide."
        },
        {
          title: "New sections",
          text: "A wellness assessment, concern finder, comparison and benefit tables, a claims strip and a press strip, all editable in the theme editor."
        },
        {
          title: "Navigation",
          text: "A restyled header and a shoppable mega menu, plus one shared scroll-reveal motion layer."
        },
        {
          title: "Product page",
          text: "A rebuilt product page with a sticky gallery, accordions and a pack selector; 21 sections and snippets read product metafields such as benefits, ingredients, how-to steps and FAQs."
        }
      ],
      challenges: [
        {
          problem: "Add to Cart always sent quantity 1: the page showed the price for a pack of 3 but charged for a single unit.",
          solution: "Synced pack and quantity both ways, capped quantity at the largest pack, and moved tier pricing to a Shopify automatic discount (0, 15 and 20%)."
        },
        {
          problem: "The homepage quiz and the find-your-ritual page each had their own copy of 40 weighted rules, so they could disagree.",
          solution: "Merged them into one shared ritual engine and checked all 32,768 answer combinations give identical results."
        },
        {
          problem: "Splitting a CSS file by line range caused horizontal scroll on phones, and a closed mega menu was still laid out about 5,300px wide.",
          solution: "Extracted CSS by selector instead of by line, and stopped the closed menu from taking up layout width."
        }
      ],
      results: [
        "Global CSS cut from 1,267 to 680 lines with the store live throughout.",
        "Product page height reduced from 10,164 to 9,457px at desktop width.",
        "Pack pricing now charges correctly, and the quiz gives one consistent answer everywhere."
      ]
    },
    tagline: "Shopify Theme Refactor & Redesign",
    description: "Refactored and redesigned a live Shopify wellness store: cleaner theme code, new metafield sections and a rebuilt product page.",
    tech: [
      "Shopify",
      "Liquid",
      "Online Store 2.0",
      "Metafields",
      "Tailwind CSS",
      "JavaScript"
    ],
    highlights: [
      "Global CSS cut nearly in half.",
      "Rebuilt product page and new sections.",
      "Fixed pack pricing and unified the quiz."
    ],
    accent: "green"
  },
  {
    name: "Ethnic-Wear Shopify Theme",
    slug: "ethnic-wear-shopify-theme",
    categories: ["shopify","client"],
    image: {
      src: "/project-shots/ethnic-wear-shopify-theme.webp",
      alt: "Custom Shopify theme case study: 43 sections, 11 templates, 20 metafields, 32 SEO listings"
    },
    build: [
      "Competitor research (11 stores)",
      "Catalogue + naming system",
      "Custom OS 2.0 theme",
      "Metafield-driven product pages",
      "Photo pipeline (255 images)",
      "32 SEO listings + bulk import"
    ],
    seo: {
      title: "Custom Shopify Theme Case Study | Shreyash Tripathi",
      description: "How I built a custom Online Store 2.0 Shopify theme for an ethnic-wear label: 43 sections, 20 metafields, size finder, COD check and 32 SEO listings."
    },
    caseStudy: {
      overview: [
        "A launch-ready Shopify store for an Indian women's ethnic-wear label: kurta sets, co-ords, anarkalis and dresses at a mid-premium price point.",
        "Shreyash Tripathi built the theme from scratch on Online Store 2.0 and prepared the catalogue around it: competitor research, collection structure, product photography and SEO-ready listings."
      ],
      howItWorks: [
        {
          title: "Custom theme",
          text: "43 sections, 11 snippets and 11 JSON templates, with header and footer section groups and 26 sections that come with presets for the theme editor."
        },
        {
          title: "Homepage",
          text: "Hero slideshow, category tiles, a craft atlas and craft process, artisan spotlight, shoppable looks and reels, shop-by-price, countdown and offers."
        },
        {
          title: "Product page",
          text: "Pincode delivery and COD check, a size chart and find-my-size, WhatsApp stylist, sticky add-to-cart, colour siblings, recently viewed, notify-me and Product JSON-LD."
        },
        {
          title: "Metafields",
          text: "20 product metafields (fabric, technique, size chart, model info, colour siblings, complete-the-look) so every product page fills in from data."
        },
        {
          title: "Catalogue",
          text: "717 photos audited and 255 edited (8 per product), 23 styles in 32 colourways, and 32 listings with SEO titles, meta descriptions, URLs and alt text, ready as a bulk import."
        }
      ],
      challenges: [
        {
          problem: "Craft names like Ikat or Chikankari can be protected Geographical Indications, so using them loosely is a legal risk.",
          solution: "Listings say 'ikat-inspired' and similar until the brand confirms the technique, and verified craft facts are added through metafields."
        },
        {
          problem: "Launching without real reviews, press or artisan stories risks showing fake-looking proof.",
          solution: "Built a one-step pass that hides reviews, press and artisan sections and marks unconfirmed facts, so nothing invented goes live."
        },
        {
          problem: "Product photos had to look true to the fabric colour.",
          solution: "A photo pipeline that estimates white balance only from neutral surfaces and caps the correction at 6%, keeping originals untouched."
        }
      ],
      results: [
        "A complete Online Store 2.0 theme with 43 sections and 20 metafields.",
        "32 SEO-ready product listings and a bulk-import file.",
        "Pricing positioned against research on 11 competitor stores (about 15,600 products)."
      ]
    },
    tagline: "Custom Online Store 2.0 Theme from Scratch",
    description: "A from-scratch Shopify theme and launch catalogue for an ethnic-wear label: metafield product pages, size finder, COD check and SEO listings.",
    tech: [
      "Shopify",
      "Liquid",
      "Online Store 2.0",
      "Metafields",
      "JSON-LD",
      "Python"
    ],
    highlights: [
      "43 sections, 11 templates, 20 metafields.",
      "Size finder, pincode and COD check.",
      "32 SEO-ready listings."
    ],
    accent: "magenta"
  },
  {
    name: "Portfolio Website",
    categories: ["web"],
    image: { src: "/project-shots/portfolio.webp", alt: "shreyashtripathi.in home page with terminal-style hero" },
    links: { demo: "https://shreyashtripathi.in" },
    tagline: "TypeScript Personal Site",
    description:
      "A performant, SEO-optimized personal site to showcase skills, projects and resume — the one you're on right now.",
    tech: ["TypeScript", "React", "Tailwind CSS", "Vercel"],
    highlights: [
      "Built a TypeScript-based personal website highlighting skills, projects and resume.",
      "Optimized for performance and SEO.",
      "Deployed on Vercel.",
    ],
    accent: "purple",
  },
];

export type SkillGroup = {
  label: string;
  prompt: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    prompt: "languages --list",
    items: ["TypeScript", "JavaScript", "Java", "C++", "Python", "SQL"],
  },
  {
    label: "Frontend",
    prompt: "frontend --list",
    items: [
      "React",
      "Next.js (App Router)",
      "Vite",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Radix UI",
      "shadcn/ui",
      "Responsive Design",
    ],
  },
  {
    label: "Mobile",
    prompt: "mobile --list",
    items: ["React Native", "Expo (EAS, Router)", "Android home-screen widgets", "Push notifications", "Biometric & secure storage"],
  },
  {
    label: "Animation & Motion",
    prompt: "motion --list",
    items: ["Framer Motion", "GSAP", "Three.js", "React Three Fiber", "Lenis", "Lottie"],
  },
  {
    label: "Backend & APIs",
    prompt: "backend --list",
    items: ["Node.js", "Express.js", "Go", "Hono", "REST API Design"],
  },
  {
    label: "Databases & Auth",
    prompt: "data --list",
    items: [
      "Supabase (Postgres, Auth, Storage, Realtime, RLS)",
      "MongoDB",
      "PostgreSQL",
      "Prisma ORM",
      "Clerk",
    ],
  },
  {
    label: "AI Integration",
    prompt: "ai --list",
    items: ["OpenAI API", "Anthropic Claude SDK", "AI Content & Automation Pipelines"],
  },
  {
    label: "Shopify & E-commerce",
    prompt: "shopify --list",
    items: ["Shopify themes (Liquid)", "Online Store 2.0", "Metafields", "Section Rendering API", "Product JSON-LD", "Stripe", "Razorpay"],
  },
  {
    label: "DevOps & Cloud",
    prompt: "devops --list",
    items: ["Docker", "Kubernetes", "GitHub Actions CI/CD", "Prometheus", "Grafana", "Linux", "Vercel"],
  },
  {
    label: "System Design",
    prompt: "design --list",
    items: ["Scalability & caching", "Persistence & durability", "Concurrency & locking", "Observability & SLOs", "API design", "Incident runbooks"],
  },
  {
    label: "Tools & Deployment",
    prompt: "tools --list",
    items: ["Git", "GitHub", "Vercel", "Turborepo", "Stripe", "Razorpay", "Postman", "VS Code"],
  },
];

/** Self-rated proficiency per domain (0–100) for the radar chart. */
export const skillRadar = [
  { axis: "Frontend", level: 92 },
  { axis: "Motion / 3D", level: 80 },
  { axis: "Backend", level: 78 },
  { axis: "Languages", level: 85 },
  { axis: "Databases", level: 76 },
  { axis: "Tools", level: 84 },
];

export type Education = {
  school: string;
  location: string;
  degree: string;
  period: string;
  current?: boolean;
};

export const education: Education[] = [
  {
    school: "JECRC University",
    location: "Jaipur, Rajasthan",
    degree: "B.Tech — Computer Science Engineering (CGPA: 8.1)",
    period: "2022 — 2026",
  },
  {
    school: "P.P. Savani School",
    location: "Ankleshwar, Gujarat",
    degree: "Senior Secondary (12th Grade)",
    period: "2022",
  },
  {
    school: "Swami Vivekanand Academy",
    location: "Ankleshwar, Gujarat",
    degree: "Secondary (10th Grade)",
    period: "2020",
  },
];

export const coursework = [
  "Data Structures",
  "Algorithms",
  "DBMS",
  "Operating Systems",
  "OOP",
  "Web Development",
  "Data Analytics",
];

export type Achievement = {
  title: string;
  detail: string;
  tag: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Top 10 — Smart India Hackathon",
    detail: "Top 10 rank among 200+ teams in the national-level Smart India Hackathon (SIH).",
    tag: "National",
  },
  {
    title: "Top 10 — Ideathon Competition",
    detail: "Top 10 finalist in the university Ideathon for an innovative project.",
    tag: "Finalist",
  },
  {
    title: "DSA with Java — Apna College Alpha",
    detail: "Certificate of Completion, Apna College's Alpha program (Data Structures & Algorithms with Java).",
    tag: "Certified",
    link: "/certificates/apna-college-dsa-java-certificate.pdf",
  },
  {
    title: "Summer Analytics 2024",
    detail: "Consulting & Analytics Club, IIT Guwahati — active member since Aug 2024.",
    tag: "IIT Guwahati",
  },
];

/** Technical articles on dev.to (shown on /education). */
export const articles = [
  {
    title: "How I made my React portfolio 2x faster",
    about: "Prerendering a Vite + React app: Lighthouse performance from 30 to 80.",
    tags: ["React", "Vite", "Performance"],
    url: "https://dev.to/shreyashtripathi/how-i-made-my-react-portfolio-2x-faster-lighthouse-30-to-80-by-prerendering-a-vite-app-3j03",
  },
  {
    title: "Building a real-time multiplayer drawing game with Socket.IO",
    about: "The SketchRace game server: rooms, timers, scoring and the bugs along the way.",
    tags: ["Socket.IO", "Node.js", "Real-time"],
    url: "https://dev.to/shreyashtripathi/building-a-real-time-multiplayer-drawing-game-with-socketio-rooms-timers-scoring-and-the-bugs-3i4j",
  },
  {
    title: "Building a zero-knowledge vault in the browser with WebCrypto",
    about: "PBKDF2, AES-256-GCM, key envelopes and recipient-bound share links, with no crypto libraries.",
    tags: ["WebCrypto", "Security", "TypeScript"],
    url: "https://dev.to/shreyashtripathi/building-a-zero-knowledge-vault-in-the-browser-with-webcrypto-no-crypto-libraries-51k4",
  },
  {
    title: "Building a job portal with Next.js 15 route handlers",
    about: "bcrypt + JWT auth, REST route handlers and a PostgreSQL schema with UNIQUE and CHECK constraints.",
    tags: ["Next.js", "PostgreSQL", "Auth"],
    url: "https://dev.to/shreyashtripathi/building-a-job-portal-with-nextjs-15-route-handlers-auth-applications-and-the-schema-behind-them-4of4",
  },
];

/** Sections that also live on their own page (/about, /experience, ...): title + description for SEO, blurb for the home link strip. */
export type SectionPageId = "about" | "experience" | "skills" | "projects" | "education" | "contact";
export type SectionPageHero = {
  command: string;
  h1: string;
  lead: string;
  stats: { value: string; label: string }[];
  accent: "cyan" | "magenta" | "green" | "purple" | "yellow";
};
export const sectionPages: Record<SectionPageId, { title: string; description: string; blurb: string; hero: SectionPageHero }> = {
  about: {
    title: "About Shreyash Tripathi: Full-Stack Developer in Noida",
    description: "Shreyash Tripathi is a full-stack developer and UI/UX engineer in Noida: React, Next.js, Node.js, Go and Shopify. How he works, and what leaders say.",
    blurb: "Who I am, how I work, what leaders say",
    hero: {
      command: "cat about.md",
      h1: "About Shreyash Tripathi",
      lead: "I'm a full-stack developer and UI/UX engineer in Noida. I build web apps with React, Next.js and TypeScript, Android apps with React Native, backends in Node.js and Go, and Shopify stores, and I make them fast and easy to find. Right now I ship AI-integrated SaaS products and client sites at a digital product agency, and I'm going deeper into system design and DevOps.",
      stats: [{ value: "20+", label: "client & SaaS builds" }, { value: String(projects.filter((p) => p.slug).length), label: "case studies" }, { value: "15", label: "books written" }, { value: "4", label: "technical articles" }],
      accent: "cyan",
    },
  },
  experience: {
    title: "Work Experience | Shreyash Tripathi",
    description: "Shreyash Tripathi's work at a digital product agency: a React Native finance app, SaaS dashboards, design systems, AI agents and 20+ client builds.",
    blurb: "What I've shipped at a product agency",
    hero: {
      command: "cat experience.log",
      h1: "Work Experience",
      lead: "At a digital product agency I went from AI Trainee to Junior Developer, UI/UX, working across more than 20 client and SaaS builds: a React Native finance app, multi-tenant dashboards and design systems, AI content agents, Shopify stores and marketing sites.",
      stats: [{ value: "20+", label: "client & SaaS builds" }, { value: "15", label: "app releases in 2 weeks" }, { value: "40%", label: "content work automated" }, { value: "41", label: "pages in a SaaS I built solo" }],
      accent: "magenta",
    },
  },
  skills: {
    title: "Skills & Tech Stack | Shreyash Tripathi",
    description: "Shreyash Tripathi's tech stack: React, Next.js, TypeScript, Node.js, Go, React Native, Shopify, PostgreSQL, Docker, Kubernetes, AI SDKs and SEO.",
    blurb: "Languages, frameworks, DevOps and more",
    hero: {
      command: "ls ./skills --all",
      h1: "Skills & Tech Stack",
      lead: "My stack covers the whole product: interfaces in React, Next.js and TypeScript; mobile apps in React Native and Expo; APIs and systems in Node.js and Go; data in PostgreSQL and Supabase; stores in Shopify Liquid; and shipping with Docker, Kubernetes and CI/CD. Every area below links to a project that proves it.",
      stats: [{ value: "30+", label: "tech & tools" }, { value: "7", label: "programming languages" }, { value: "4", label: "platforms: web, mobile, Shopify, servers" }, { value: "100", label: "Lighthouse SEO score" }],
      accent: "green",
    },
  },
  projects: {
    title: "Projects & Case Studies | Shreyash Tripathi",
    description: "Projects and case studies by Shreyash Tripathi: SaaS platforms, a React Native finance app, Shopify stores, a Go database, 3D websites and more.",
    blurb: "Every project, with how I built it",
    hero: {
      command: "ls ./projects --all",
      h1: "Projects & Case Studies",
      lead: "Things I've designed and built, from SaaS platforms and a React Native finance app to Shopify stores, a film studio website, a Redis-compatible database in Go and 3D brand websites. Each case study shows what it does, how it's built, the hard problems and the results. Filter by what you're hiring for.",
      stats: [{ value: String(projects.length), label: "projects" }, { value: String(projects.filter((p) => p.slug).length), label: "in-depth case studies" }, { value: String(projects.filter((p) => p.categories?.includes("client")).length), label: "client builds" }, { value: "137k", label: "commands/s (goredis)" }],
      accent: "purple",
    },
  },
  education: {
    title: "Education & Achievements | Shreyash Tripathi",
    description: "Shreyash Tripathi's education and achievements: B.Tech in Computer Science (CGPA 8.1), Smart India Hackathon top 10 finalist and certifications.",
    blurb: "Degree, hackathons and certifications",
    hero: {
      command: "cat education.md",
      h1: "Education & Achievements",
      lead: "B.Tech in Computer Science from JECRC University (2022 to 2026, CGPA 8.1), a top-10 finish at the Smart India Hackathon, and a habit of learning by building and writing: four technical articles and fifteen interview-prep books.",
      stats: [{ value: "8.1", label: "CGPA, B.Tech CSE" }, { value: "Top 10", label: "Smart India Hackathon" }, { value: "200+", label: "teams competed" }, { value: "15", label: "books written" }],
      accent: "yellow",
    },
  },
  contact: {
    title: "Contact Shreyash Tripathi: Hire or Freelance",
    description: "Contact Shreyash Tripathi for full-time roles or freelance projects: React, Next.js, full-stack, Shopify and SEO work. Email, LinkedIn and FAQs.",
    blurb: "Email, LinkedIn and common questions",
    hero: {
      command: "./contact --connect",
      h1: "Contact Shreyash Tripathi",
      lead: "Open to full-time roles (frontend, full-stack or backend) and freelance projects: web apps, mobile apps, Shopify stores and SEO. I work from Noida and Delhi NCR, and remotely with teams anywhere. Email is the fastest way to reach me.",
      stats: [{ value: "Open", label: "to full-time roles" }, { value: "Open", label: "to freelance projects" }, { value: "NCR", label: "Noida, Delhi, Gurugram" }, { value: "Remote", label: "India and worldwide" }],
      accent: "cyan",
    },
  }
};

export const navItems = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "experience", label: "experience" },
  { id: "skills", label: "skills" },
  { id: "projects", label: "projects" },
  { id: "education", label: "education" },
  { id: "contact", label: "contact" },
];

export type Faq = { q: string; a: string };

/** Visible Q&A (answer-engine friendly): plain, self-contained answers about who/what/how. */
export const faqs: Faq[] = [
  {
    q: "Who is Shreyash Tripathi?",
    a: "Shreyash Tripathi is a Full-Stack Developer and UI/UX Engineer based in Noida, India. He is a Junior Developer, UI/UX at Garage Collective, where he builds production UI with React, Next.js (App Router) and TypeScript for AI-integrated SaaS platforms and marketing sites.",
  },
  {
    q: "What technologies does Shreyash Tripathi work with?",
    a: "React, Next.js, TypeScript and JavaScript on the frontend; Tailwind CSS, Radix UI, Framer Motion and GSAP for UI and motion; Node.js and Express for backend and REST APIs; Supabase, PostgreSQL, MongoDB and Prisma for data; and the OpenAI and Anthropic Claude SDKs for AI features.",
  },
  {
    q: "What does Shreyash Tripathi do at Garage Collective?",
    a: "He builds and ships production UI and AI-powered features across the agency's client and SaaS portfolio, owning components end-to-end, from responsive layout and design-system consistency through backend integration. He was promoted to Junior Developer, UI/UX from an AI Trainee role.",
  },
  {
    q: "Is Shreyash Tripathi available for hire or freelance work?",
    a: "Yes, for both. He is open to full-time roles, full-stack, frontend or backend (Noida, Delhi NCR, Uttar Pradesh, Gujarat, remote or with relocation), and to freelance projects: full-stack web apps, backends and APIs, React/Next.js sites, UI/UX builds and AI-integrated features. Details are at shreyashtripathi.in/hire.",
  },
  {
    q: "How can I contact Shreyash Tripathi?",
    a: "Email tshreyash024@gmail.com, or connect on GitHub (github.com/Yaminam) and LinkedIn (linkedin.com/in/shreyashtripathi9). His resume is available at shreyashtripathi.in/Shreyash_Tripathi_Resume.pdf.",
  },
];

export const SITE_URL = "https://shreyashtripathi.in";

/** Projects that have their own /projects/<slug> case-study page. */
export const caseStudies = projects.filter((p): p is Project & { slug: string } => Boolean(p.slug));

/** Shape of the secondary hire pages (/hire/seo, /hire/shopify), rendered by components/ServiceLanding. */
export type ServiceLandingData = {
  seo: { title: string; description: string };
  headline: string;
  intro: string;
  terms: { title: string; text: string }[];
  services: { title: string; text: string }[];
  proofHeading: string;
  proofIntro: string;
  proof: string[];
  caseStudies?: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
  ctaHeading: string;
  ctaText: string;
};

/** /hire/seo: secondary hire page for AI-first SEO, AEO and GEO work. Facts only: the proof is this site's own results. */
export const seoServices: ServiceLandingData = {
  proofHeading: "Proof: this website",
  proofIntro: "I did all of this on shreyashtripathi.in, a brand-new domain, in its first month.",
  ctaHeading: "Want to be found?",
  ctaText: "Send your site and what you want to rank for.",
  seo: {
    title: "AI-First SEO, AEO & GEO Services | Shreyash Tripathi",
    description:
      "Get found on Google and in AI answers (ChatGPT, Perplexity, Gemini). Technical SEO, structured data, llms.txt and AI-crawler tracking by a developer.",
  },
  headline: "AI-first SEO, AEO & GEO, done by a developer",
  intro:
    "I'm Shreyash Tripathi, a full-stack developer who does search work from the code up. SEO gets you ranked on Google; AEO (answer engine optimization) gets your content used as the answer; GEO (generative engine optimization) gets you named and cited by AI assistants like ChatGPT, Perplexity and Gemini. I fix the technical side myself instead of handing you a report.",
  terms: [
    { title: "SEO", text: "Search engine optimization: crawlable pages, the right titles and descriptions, speed and structured data so Google ranks you." },
    { title: "AEO", text: "Answer engine optimization: clear question-and-answer content and FAQ sections so search features and assistants can lift your answer." },
    { title: "GEO", text: "Generative engine optimization: consistent facts about you across the web, llms.txt and open access for AI crawlers, so AI assistants name and cite you." },
  ],
  services: [
    { title: "Technical SEO audit & fixes", text: "Crawlability, indexing, canonical URLs, redirects, sitemaps and robots rules, fixed in your code, not just listed." },
    { title: "SEO for React, Vite & Next.js", text: "Prerendering or server rendering so single-page apps show real content to Google and AI crawlers instead of an empty page." },
    { title: "Structured data (Schema.org)", text: "JSON-LD for people, organizations, products, services, books, FAQs and breadcrumbs, validated for rich results." },
    { title: "AEO: answer-ready content", text: "FAQ and how-to sections written as direct answers, matched to the questions people actually search." },
    { title: "GEO: visibility in AI assistants", text: "llms.txt, AI-crawler access, consistent profiles across GitHub, LinkedIn and dev.to, and tracking of GPTBot, ClaudeBot and PerplexityBot visits in GA4." },
    { title: "Search Console, Bing & GA4 setup", text: "Verification, sitemaps, IndexNow, lead events and a simple monthly read of what's working." },
    { title: "Speed & Core Web Vitals", text: "Lighthouse and Core Web Vitals improvements: image optimization, code splitting and render-blocking fixes." },
    { title: "Data-driven keyword tuning", text: "Titles and descriptions rewritten from your real Search Console queries, so pages that are shown but not clicked start getting clicks." },
  ],
  proof: [
    "Took this site from a parked domain to 15+ indexable pages, with 18,000+ words crawlers can read (from 134).",
    "Lighthouse SEO, accessibility and best practices at 100; mobile performance 30 to 70-80.",
    "Ranking around position 3 for my name within the first month, with clicks growing week over week.",
    "New book pages earned more search clicks than the home page within 2 weeks of launch.",
    "ChatGPT identifies me and links this site when asked who I am.",
  ],
  faqs: [
    { q: "What is the difference between SEO, AEO and GEO?", a: "SEO gets your pages ranked in search results. AEO shapes your content so it can be used directly as an answer. GEO makes AI assistants like ChatGPT, Perplexity and Gemini know about you, name you and cite your site. Good AEO and GEO are built on top of solid technical SEO." },
    { q: "How long until results show?", a: "Indexing usually takes days to a couple of weeks. Ranking for your name or brand often follows within weeks; competitive keywords and AI-assistant mentions take one to three months and depend on links and mentions from other sites." },
    { q: "Do you need access to my code?", a: "For technical fixes, yes: a repository or CMS access. For an audit or a Search Console review, read access is enough." },
    { q: "Can you work on React or Next.js sites?", a: "Yes, that's my main stack. Single-page React and Vite apps often need prerendering before Google and AI crawlers can see their content, and I did exactly that on this site." },
  ],
};

/** /hire/shopify: secondary hire page for Shopify theme development. Facts from the two store projects; brand names kept private. */
export const shopifyServices: ServiceLandingData = {
  seo: {
    title: "Hire a Shopify Developer in India | Shreyash Tripathi",
    description: "Shopify theme developer for Online Store 2.0: custom Liquid sections, metafields, fast product pages and store SEO. Freelance or full-time in India."
  },
  headline: "Hire a Shopify developer who also writes the code behind the theme",
  intro: "I'm Shreyash Tripathi, a full-stack developer who builds and fixes Shopify stores: custom Online Store 2.0 themes, Liquid sections your team can edit, metafield-driven product pages, and the SEO and performance work that turns visits into orders. I've built a store theme from scratch and refactored and redesigned a live one.",
  terms: [
    {
      title: "Liquid",
      text: "Shopify's template language. Custom sections and snippets written in Liquid control exactly how your store looks and behaves."
    },
    {
      title: "Online Store 2.0",
      text: "Shopify's modern theme system: JSON templates, sections on every page and theme blocks, so you can rearrange pages without a developer."
    },
    {
      title: "Metafields",
      text: "Custom fields on products and collections (fabric, ingredients, size charts, FAQs) that feed product pages automatically instead of hard-coded text."
    }
  ],
  services: [
    {
      title: "Custom theme development",
      text: "A theme built for your brand on Online Store 2.0, with sections and presets your team can edit in the theme editor."
    },
    {
      title: "Theme refactor & redesign",
      text: "Clean up a slow, tangled theme: pull inline CSS and JS into assets, remove dead code and redesign key pages without breaking the store."
    },
    {
      title: "Product pages that convert",
      text: "Sticky galleries, accordions, pack and size selectors, colour siblings, sticky add-to-cart, delivery and COD checks."
    },
    {
      title: "Metafield-driven content",
      text: "Benefits, ingredients, comparisons, size charts and FAQs pulled from metafields, so new products fill in without code."
    },
    {
      title: "Quizzes & guided shopping",
      text: "Product finders and quizzes that recommend the right product, with one shared logic engine."
    },
    {
      title: "Store SEO",
      text: "SEO titles, meta descriptions, clean URLs, alt text and Product structured data (JSON-LD) for every listing."
    },
    {
      title: "Apps & integrations",
      text: "Reviews, shipping, WhatsApp support, currency and cart updates via the Section Rendering API."
    },
    {
      title: "Speed & mobile fixes",
      text: "Scoped stylesheets, lighter pages and fixes for horizontal scroll and layout bugs on phones."
    }
  ],
  proofHeading: "Proof: two Shopify stores",
  proofIntro: "Work on two Indian D2C brands (names kept private): one theme refactor and redesign, one theme built from scratch.",
  proof: [
    "Refactored and redesigned an Ayurvedic wellness store in 92 commits over three days: global CSS cut from 1,267 to 680 lines and 2,114 lines moved out of the vendor build.",
    "Fixed a pack-pricing bug where a pack of 3 was charged as one unit, and unified two copies of a 40-rule product quiz, verified across all 32,768 answer combinations.",
    "Built a custom Online Store 2.0 theme for an ethnic-wear label: 43 sections, 11 JSON templates and 20 product metafields.",
    "Wrote 32 SEO-ready product listings (titles, meta descriptions, URLs, alt text) and a bulk-import file, after researching 11 competitor stores."
  ],
  caseStudies: [
    {
      href: "/projects/ayurvedic-shopify-store",
      label: "case_study: wellness store redesign"
    },
    {
      href: "/projects/ethnic-wear-shopify-theme",
      label: "case_study: custom ethnic-wear theme"
    }
  ],
  faqs: [
    {
      q: "What does a Shopify developer do?",
      a: "A Shopify developer builds and customises the store's theme in Liquid, HTML, CSS and JavaScript: custom sections, product pages, metafield-driven content, app integrations, speed and SEO. Store owners then manage content in the theme editor without touching code."
    },
    {
      q: "Can you build a custom Shopify theme from scratch?",
      a: "Yes. I built a full Online Store 2.0 theme from scratch for an ethnic-wear label, with 43 sections, 11 JSON templates, 20 product metafields, a size finder, pincode and COD checks and Product structured data."
    },
    {
      q: "Can you fix or redesign my existing Shopify store?",
      a: "Yes. On a live wellness store I refactored the theme's CSS and JavaScript, redesigned the header, menu and product page, added new sections and fixed a pricing bug, without taking the store offline."
    },
    {
      q: "Do you do Shopify SEO?",
      a: "Yes: product SEO titles and meta descriptions, clean URLs, image alt text, collection structure and Product JSON-LD, plus the technical side like page speed and mobile layout."
    },
    {
      q: "Are you available for freelance Shopify work?",
      a: "Yes, for freelance projects and full-time roles, from Noida, Delhi NCR or remotely anywhere in India and worldwide."
    }
  ],
  ctaHeading: "Building or fixing a Shopify store?",
  ctaText: "Send your store link and what you want to change."
};

/** /hire page: open to full-time roles and freelance work. Facts only — no invented prices, clients or reviews. */
export const hire = {
  seo: {
    title: "Hire a Frontend & Full-Stack Developer | Shreyash Tripathi",
    description:
      "Need a React or Next.js developer? Hire Shreyash Tripathi, frontend & full-stack, for full-time or freelance work in Noida, Delhi NCR, Gujarat or remote.",
  },
  headline: "Hire a Frontend & Full-Stack Developer in India",
  /** Job titles he fits, written out on the page so searches for each title can match. Facts only. */
  roles: [
    { title: "Frontend Developer", text: "React, Next.js and TypeScript interfaces: responsive layouts, design systems, accessibility and fast pages." },
    { title: "Full-Stack Developer", text: "Complete products end to end: UI, REST APIs, auth, databases and deployment on Vercel." },
    { title: "React Developer", text: "Component-driven React apps with hooks, state management, Tailwind CSS, Radix UI and Framer Motion." },
    { title: "Next.js Developer", text: "App Router, server rendering and prerendering, SEO-ready pages and API route handlers." },
    { title: "React Native / Mobile Developer", text: "Android apps with React Native and Expo: role-based screens, offline mode, widgets, push notifications and secure sign-in, as in the finance app I built." },
    { title: "Node.js / Backend Developer", text: "Node.js and Express APIs, JWT auth, Socket.IO real-time servers, PostgreSQL, Supabase and MongoDB." },
    { title: "UI/UX Engineer", text: "Turning designs into pixel-accurate, accessible UI, and improving UX with motion and mobile-first layouts." },
    { title: "Web Developer", text: "Marketing sites, landing pages and SEO for agencies and brands, including AI-powered features." },
    { title: "Shopify Developer", text: "Custom Online Store 2.0 themes in Liquid, metafield-driven product pages, theme refactors and store SEO, as on two D2C brand stores." },
    { title: "DevOps Engineer", text: "Docker images, Kubernetes manifests, GitHub Actions CI/CD, Prometheus metrics, Grafana dashboards and incident runbooks, as shipped with goredis." },
    { title: "Backend & System Design", text: "Designing services for scale and failure: caching, persistence and durability trade-offs, concurrency, observability and APIs. I also wrote a System Design book." },
    { title: "Go Developer", text: "Systems programming in Go: a Redis-compatible database server with a TCP protocol parser, TTLs, crash-safe persistence and benchmarks." },
    { title: "AI Integration Developer", text: "Adding OpenAI and Anthropic Claude features to products: content agents, chat and automation." },
  ],
  intro:
    "I'm Shreyash Tripathi, a frontend and full-stack developer with a strong UI/UX eye: React, Next.js and TypeScript on the frontend; Node.js, Express, REST APIs, Socket.IO and PostgreSQL/Supabase on the backend; Go, Docker, Kubernetes and CI/CD for systems and DevOps work, with a solid grounding in system design. I build complete products for AI-integrated SaaS platforms and marketing sites, and I'm open to full-time roles and freelance projects in Noida, Delhi NCR, Uttar Pradesh and Gujarat, or remotely from anywhere.",
  /** Places served, shown on the page and in the Service schema (areaServed). */
  locations: [
    { name: "Noida", text: "Where I'm based today: on-site, hybrid or freelance." },
    { name: "Delhi NCR", text: "Delhi, Gurugram, Ghaziabad and Faridabad: on-site or hybrid roles and projects." },
    { name: "Uttar Pradesh", text: "Lucknow and across UP: remote-first, with on-site visits when needed." },
    { name: "Gujarat", text: "Ahmedabad and across Gujarat, where I'm originally from: on-site, hybrid or remote." },
    { name: "Remote, India & worldwide", text: "Freelance projects and remote roles for teams anywhere with working-hour overlap with IST." },
  ],
  engagements: [
    {
      title: "Full-time roles",
      text: "Full-stack, frontend or backend roles (React, Next.js, Node.js): on-site or hybrid in Noida, Delhi NCR, Uttar Pradesh or Gujarat, fully remote, or with relocation.",
      reason: "job",
      cta: "hire_full_time",
    },
    {
      title: "Freelance projects",
      text: "Projects for startups, agencies and businesses across India (Noida, Delhi NCR, UP, Gujarat and beyond) and abroad: new builds, redesigns, fixes and ongoing support.",
      reason: "freelance",
      cta: "start_a_project",
    },
  ],
  services: [
    {
      title: "Full-stack web apps",
      text: "Complete products end to end: a Next.js or React frontend, Node.js APIs and a PostgreSQL database, with auth and deployment. Built solo, like a job portal and a zero-knowledge asset and credential manager.",
    },
    {
      title: "Backend & REST APIs",
      text: "Node.js and Express services, REST API design, JWT authentication with bcrypt password hashing, role-based access, file uploads and third-party integrations like Stripe and email.",
    },
    {
      title: "Real-time features",
      text: "Live multiplayer and collaborative features with Socket.IO: rooms, server-owned timers, state sync and scoring, as in the server I built for a real-time drawing game.",
    },
    {
      title: "Databases & auth",
      text: "PostgreSQL and Supabase (row-level security, storage, migrations), MongoDB and Prisma ORM, with data models designed for the product, not bolted on later.",
    },
    {
      title: "React & Next.js frontends",
      text: "Production UI in React, Next.js (App Router) and TypeScript, from components and state to API integration, built across 20+ client and SaaS projects at a digital product agency.",
    },
    {
      title: "UI/UX implementation",
      text: "Accurate builds from designs, design-system consistency, dark mode and mobile overhauls, like rebuilding a 45-page school website for mobile.",
    },
    {
      title: "AI-integrated features",
      text: "OpenAI and Anthropic Claude SDK integrations, from content pipelines to in-app assistants. I built a daily AI content agent that cut manual content work by roughly 40%.",
    },
    {
      title: "Fast, SEO-ready websites",
      text: "Prerendered, accessible sites with structured data and strict security headers, plus performance and SEO fixes for existing React, Vite or Next.js sites. This portfolio went from a mobile Lighthouse score of 30 to 70-80.",
    },
  ],
  process: [
    { title: "Tell me what you need", text: "A role description, or the project, timeline and budget, by email or LinkedIn." },
    { title: "Scope & estimate", text: "For freelance work I reply with a written scope and estimate before anything starts." },
    { title: "Build with previews", text: "You see progress on live preview links, not just at the end." },
    { title: "Launch & handover", text: "Deployment, documentation and a clean handover, with support after launch if you need it." },
  ],
  faqs: [
    {
      q: "Is Shreyash Tripathi available for hire?",
      a: "Yes, for both full-time roles (full-stack, frontend or backend) and freelance projects. He is currently a Junior Developer, UI/UX at Garage Collective in Noida.",
    },
    {
      q: "Where does he work, and does he work remotely?",
      a: "Yes. Freelance work is remote-first for clients anywhere. For full-time roles he is open to on-site or hybrid work in Noida, Delhi NCR, Uttar Pradesh or Gujarat (Ahmedabad), fully remote roles, or relocating.",
    },
    {
      q: "Does he do backend development too?",
      a: "Yes. He is a full-stack developer: Node.js and Express APIs, REST design, JWT authentication, Socket.IO real-time servers, and PostgreSQL, Supabase and MongoDB databases, alongside React and Next.js frontends.",
    },
    {
      q: "Has Shreyash Tripathi written any books?",
      a: "Yes. He wrote the Job-Ready Series, fifteen books for developers preparing for interviews and job switches: System Design, DSA in Java, DSA in Python, DSA in C++, DevOps, Cloud (AWS, Azure, GCP), Salesforce, AI Engineering (RAG, GraphRAG, agents), DBMS, Computer Networks, Operating Systems, Full-Stack TypeScript with Next.js, Go, Excel and SQL. Free previews are at shreyashtripathi.in/books.",
    },
    {
      q: "What kind of freelance projects does he take on?",
      a: "Full-stack web apps, backends and REST APIs, real-time features, React and Next.js websites, UI/UX implementation from designs, AI-integrated features, dashboards and internal tools, and performance or SEO fixes for existing sites.",
    },
    {
      q: "How much does a freelance project cost?",
      a: "It depends on the scope. Share what you need and your timeline, and he replies with a written scope and estimate before any work starts.",
    },
    {
      q: "How do I hire Shreyash Tripathi?",
      a: "Email tshreyash024@gmail.com (the buttons on this page open a ready-made job or project message) or connect on LinkedIn at linkedin.com/in/shreyashtripathi9.",
    },
  ],
};

/**
 * Praise from leadership, quoted from real messages. At the user's request: no names and no
 * company, role only. Text is verbatim apart from joining consecutive messages into sentences.
 * Deliberately not marked up as Review/rating schema (self-hosted, anonymous reviews aren't eligible).
 */
export const testimonials = [
  {
    quote: "The email has come out great. Kudos. Keep up the great work.",
    role: "CEO",
    context: "on a company email newsletter I built",
  },
  {
    quote: "Fantastic job with the website. Keep shining. Wonderful show.",
    role: "Founder",
    context: "on the company website I built with a teammate",
  },
  {
    quote: "This looks amazing.",
    role: "AVP",
    context: "on a school website I delivered for a client",
  },
];

/** A fact rather than a quote: what leadership did after seeing the work. */
export const testimonialNote =
  "After I redesigned the company website, the CEO asked for the same approach on another of the group's brand sites.";
