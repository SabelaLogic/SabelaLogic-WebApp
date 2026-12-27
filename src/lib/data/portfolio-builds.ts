export interface RevenueLeak {
  id: string;
  code: string;
  title: string;
  stat: string;
  detail: string;
}

export interface FoundationComponent {
  index: string;
  name: string;
  detail: string;
}

export interface AgentItem {
  number: number;
  name: string;
  trigger: string;
  purpose: string;
}

export interface AgentPhase {
  id: "capture" | "convert" | "deliver" | "collect" | "retain";
  index: string;
  title: string;
  range: string;
  outcome: string;
  accent: string;
  agents: AgentItem[];
}

export interface OneGeneratorPreset {
  id: string;
  businessType: string;
  startAgents: string[];
  recommendedHeadline: string;
  whyStartHere: string;
  workflowOutline: string[];
  whatsappTemplate: string;
  configuratorModules: string[];
}

export interface DeploymentModel {
  model: string;
  pricing: string;
  bestFor: string;
  highlight?: boolean;
}

export interface SwipeVertical {
  tier: "VERY HIGH (9/10)" | "HIGH (8/10)" | "TOWNSHIP ECONOMY";
  industry: string;
  pricing: string;
  why: string;
}

export interface RoiProofRow {
  clientType: string;
  leak: string;
  recovery: string;
  math: string;
}

export interface HowIWorkStep {
  phase: string;
  title: string;
  detail: string;
}

export const PORTFOLIO_METRICS = [
  { value: "20", label: "SPECIALIST AI AGENTS" },
  { value: "5", label: "REVENUE PHASES" },
  { value: "42", label: "SA INDUSTRIES MAPPED" },
  { value: "27%", label: "AVG MISSED CALLS RECOVERED" },
];

export const FOUNDATION_LEAKS: RevenueLeak[] = [
  {
    id: "lead",
    code: "LEAK 01",
    title: "Lead Leak",
    stat: "9pm enquiry → lost by morning",
    detail: "An enquiry arrives after hours, you reply tomorrow, and the customer has already booked a competitor.",
  },
  {
    id: "phone",
    code: "LEAK 02",
    title: "Phone Leak",
    stat: "27 of 100 calls missed",
    detail: "Calls ring out while you are on a job or with a client — R850 lost per missed plumbing call, up to R179k on a vehicle sale.",
  },
  {
    id: "booking",
    code: "LEAK 03",
    title: "Booking Leak",
    stat: "20–22% no-show rate",
    detail: "Confirmed bookings without automated WhatsApp reminders leave chairs, bays, and calendar slots empty.",
  },
  {
    id: "money",
    code: "LEAK 04",
    title: "Money Leak",
    stat: "3-day invoice, 3-week payout",
    detail: "The job finishes today, the invoice goes out days later, and cash sits unpaid for weeks.",
  },
  {
    id: "memory",
    code: "LEAK 05",
    title: "Memory Leak",
    stat: "Zero review or reactivation loop",
    detail: "Happy customers leave without a Google review prompt and never hear from you again when they need a repeat service.",
  },
];

export const FOUNDATION_STACK: FoundationComponent[] = [
  {
    index: "01",
    name: "Central Inbox",
    detail: "WhatsApp, web forms, Facebook leads, and email routed into one ordered workspace.",
  },
  {
    index: "02",
    name: "Phone System That Never Misses",
    detail: "Dedicated cloud number that detects missed calls and triggers an instant callback or WhatsApp recovery within 23 seconds.",
  },
  {
    index: "03",
    name: "Calendar Sync",
    detail: "Live booking slots synced to your real schedule so clients book without endless back-and-forth.",
  },
  {
    index: "04",
    name: "Knowledge Base",
    detail: "Your real pricing, coverage areas, turnaround rules, and SOPs structured so every automated reply stays accurate.",
  },
  {
    index: "05",
    name: "Payment Link & Invoice Automation",
    detail: "ZAR-native Yoco, Paystack, or Payfast links sent automatically with clean digital receipts and POPIA consent logs.",
  },
];

export const AI_AGENT_PHASES: AgentPhase[] = [
  {
    id: "capture",
    index: "01",
    title: "Capture",
    range: "Agents 1–5",
    outcome: "Recovers 20–30% lost leads. 23-sec callback, 11–19% come back.",
    accent: "#e04a3a",
    agents: [
      { number: 1, name: "Lead Capture", trigger: "Web form, WhatsApp, or FB Lead Ad", purpose: "Logs every incoming enquiry immediately with source attribution and POPIA consent." },
      { number: 2, name: "Qualification", trigger: "New lead created", purpose: "Asks structured WhatsApp questions (budget, area, urgency) before you pick up the phone." },
      { number: 3, name: "Routing", trigger: "Qualified lead scored", purpose: "Assigns the right team member or priority queue based on service type and location." },
      { number: 4, name: "Missed Call Recovery", trigger: "Unanswered inbound call", purpose: "Triggers an instant WhatsApp text and 23-second callback while the caller still has their phone in hand." },
      { number: 5, name: "Instant Response", trigger: "After-hours or busy-hour enquiry", purpose: "Greets enquiries in seconds at 9pm or on weekends so leads stay warm until booking." },
    ],
  },
  {
    id: "convert",
    index: "02",
    title: "Convert",
    range: "Agents 6–10",
    outcome: "Cuts no-shows 22% → 6%. Clean quotes in minutes, not hours.",
    accent: "#f2a93b",
    agents: [
      { number: 6, name: "FAQ", trigger: "Common price or availability question", purpose: "Answers pricing, areas covered, and policy questions straight from your verified Knowledge Base." },
      { number: 7, name: "Quote Prep", trigger: "Scope details captured", purpose: "Assembles clean, itemised ZAR quotes in minutes instead of waiting until late at night." },
      { number: 8, name: "Booking Agent", trigger: "Lead ready to schedule", purpose: "Offers open calendar times on WhatsApp and locks the appointment without double-booking." },
      { number: 9, name: "Customer Intake", trigger: "Booking confirmed", purpose: "Collects ID, site address, gate code, vehicle details, or photos ahead of arrival." },
      { number: 10, name: "Reminder", trigger: "24h and 2h before appointment", purpose: "Sends crisp WhatsApp confirmations and easy reschedule links to slash no-shows." },
    ],
  },
  {
    id: "deliver",
    index: "03",
    title: "Deliver",
    range: "Agents 11–15",
    outcome: "Staff know what to bring, client gets 'Job in progress' updates.",
    accent: "#34d399",
    agents: [
      { number: 11, name: "Job Prep", trigger: "Morning of scheduled job", purpose: "Sends a concise checklist of tools, parts, and client notes before the crew leaves." },
      { number: 12, name: "Internal Handoff", trigger: "Stage change from sales to ops", purpose: "Passes full intake context cleanly to technicians or stylists with zero lost WhatsApp voice notes." },
      { number: 13, name: "On-Site Support", trigger: "Field team lookup request", purpose: "Gives staff quick access to SOPs, pricing add-ons, and site history from their phone." },
      { number: 14, name: "Progress Updates", trigger: "Milestone checked off", purpose: "Sends automatic 'on the way', 'in progress', and 'ready for collection' messages." },
      { number: 15, name: "Escalation", trigger: "Delay, complaint, or SLA breach", purpose: "Flags exceptions directly to the owner before a small snag turns into a bad review." },
    ],
  },
  {
    id: "collect",
    index: "04",
    title: "Collect",
    range: "Agents 16–18",
    outcome: "Invoice same day, polite chase, proof of work.",
    accent: "#8ab4f8",
    agents: [
      { number: 16, name: "Completion Summary", trigger: "Job marked complete", purpose: "Bundles before/after photos, work completed, and sign-off into a neat client summary." },
      { number: 17, name: "Invoice Agent", trigger: "Completion approved", purpose: "Issues a same-day ZAR invoice with an instant Yoco, Paystack, or Payfast payment link." },
      { number: 18, name: "Payment Follow-Up", trigger: "Invoice unpaid after due window", purpose: "Sends polite, timed WhatsApp and email reminders so cash arrives without awkward chasing." },
    ],
  },
  {
    id: "retain",
    index: "05",
    title: "Retain",
    range: "Agents 19–20",
    outcome: "5-star engine + win-back 'Welcome back' campaigns.",
    accent: "#e04a3a",
    agents: [
      { number: 19, name: "Review Request", trigger: "Payment settled & positive check-in", purpose: "Prompts satisfied customers with a direct Google review link while the great service is fresh." },
      { number: 20, name: "Reactivation", trigger: "60–90 days since last visit", purpose: "Runs targeted 'Welcome back' WhatsApp check-ins and seasonal offers to dormant clients." },
    ],
  },
];

export const ONE_GENERATOR_PRESETS: OneGeneratorPreset[] = [
  {
    id: "plumbing",
    businessType: "Plumbing / HVAC",
    startAgents: ["#4 Missed Call Recovery", "#5 Instant Response"],
    recommendedHeadline: "Stop losing R850+ emergency calls while your hands are on a pipe.",
    whyStartHere: "Plumbers miss roughly 27–30% of calls while on site. Recovering even 12 jobs a month adds R10,200+ in extra revenue.",
    workflowOutline: [
      "Detect unanswered call on dedicated business number",
      "Fire instant WhatsApp message + 23-second callback prompt",
      "Capture address, fault photo, and urgency into Central Inbox",
    ],
    whatsappTemplate: "Hi! Sorry we missed your call — we're currently on a job. Reply with your area and a quick photo of the issue and we'll confirm our earliest slot.",
    configuratorModules: ["whatsapp", "booking", "seo"],
  },
  {
    id: "salon",
    businessType: "Salon / Barber",
    startAgents: ["#8 Booking Agent", "#10 Reminder"],
    recommendedHeadline: "Fill empty chairs and cut 20–22% no-shows down to 6%.",
    whyStartHere: "Salons lose thousands monthly to forgotten bookings and late WhatsApp replies. Automated reminders and deposit links protect every slot.",
    workflowOutline: [
      "Share live service menu & open chair times on WhatsApp",
      "Lock booking with optional Paystack / Yoco deposit link",
      "Trigger 24-hour and 2-hour WhatsApp reminders automatically",
    ],
    whatsappTemplate: "Hi! Your chair at the salon is confirmed for tomorrow at 10:00. Reply YES to keep your slot or RESCHEDULE if you need a new time.",
    configuratorModules: ["website", "booking", "whatsapp", "paystack"],
  },
  {
    id: "auto-dealer",
    businessType: "Auto Dealer",
    startAgents: ["#1 Lead Capture", "#9 Customer Intake", "#14 Progress Updates"],
    recommendedHeadline: "Turn 10pm Facebook vehicle leads into 2–3× more showroom visits.",
    whyStartHere: "Dealers spend heavily on Facebook Lead Ads, yet night-time enquiries go cold without instant WhatsApp qualification and intake.",
    workflowOutline: [
      "Pull Facebook Lead Ads straight into WhatsApp within seconds",
      "Qualify budget, licence status, finance readiness, and trade-in",
      "Book test-drive slot, collect intake docs, and send prep updates",
    ],
    whatsappTemplate: "Hi! Thanks for enquiring about the vehicle on Facebook. Are you looking at cash or finance, and do you have a trade-in? Let's book your viewing.",
    configuratorModules: ["website", "whatsapp", "crm", "booking"],
  },
  {
    id: "solar-roofing",
    businessType: "Solar & Roofing",
    startAgents: ["#2 Qualification", "#7 Quote Prep"],
    recommendedHeadline: "Qualify roof specs and electricity bills before you drive out.",
    whyStartHere: "At R180+ per lead and R65k average margin, closing just 4 extra installations transforms quarterly profit.",
    workflowOutline: [
      "Capture roof photo, average monthly electricity bill, and suburb",
      "Generate a clean preliminary ZAR estimate range automatically",
      "Schedule site inspection with automated calendar reminder",
    ],
    whatsappTemplate: "Hi! To prepare your solar estimate, reply with your suburb and average monthly electricity spend — we'll send your ballpark quote in minutes.",
    configuratorModules: ["website", "whatsapp", "booking", "analytics"],
  },
  {
    id: "electrical",
    businessType: "Electrical",
    startAgents: ["#4 Missed Call Recovery", "#17 Invoice Agent"],
    recommendedHeadline: "Recover missed call-outs and get paid the same day you issue the CoC.",
    whyStartHere: "Eliminates missed emergency calls while fixing the 3-week invoice lag with same-day payment links.",
    workflowOutline: [
      "Auto-text missed callers with call-out fee & availability window",
      "Log job completion photos and compliance notes from your phone",
      "Send same-day invoice with instant ZAR payment link",
    ],
    whatsappTemplate: "Hi! We missed your call while on site. Send your suburb and whether it's a trip/fault or CoC inspection and we'll respond right away.",
    configuratorModules: ["whatsapp", "paystack", "booking"],
  },
  {
    id: "cleaning",
    businessType: "Cleaning Service",
    startAgents: ["#6 FAQ", "#8 Booking Agent", "#20 Reactivation"],
    recommendedHeadline: "Quote bedrooms/bathrooms in seconds and turn once-off cleans into monthly retainers.",
    whyStartHere: "Fast quotes win residential cleans, and 30-day reactivation turns one booking into recurring revenue.",
    workflowOutline: [
      "Collect home size, deep vs standard clean, and suburb on WhatsApp",
      "Confirm price and crew arrival window automatically",
      "Trigger 30-day 'Welcome back' booking prompt after service",
    ],
    whatsappTemplate: "Hi! Need a clean this week? Reply with your suburb, bedrooms/bathrooms, and preferred day for an instant quote.",
    configuratorModules: ["website", "booking", "whatsapp"],
  },
  {
    id: "driving-school",
    businessType: "Driving School / Tutoring",
    startAgents: ["#8 Booking Agent", "#10 Reminder", "#18 Payment Follow-Up"],
    recommendedHeadline: "Keep lessons full, packages tracked, and test dates stress-free.",
    whyStartHere: "High-frequency lessons need clean scheduling, package tracking, and zero forgotten pickups.",
    workflowOutline: [
      "Book Code 8 / Code 10 lesson slots via WhatsApp",
      "Send pickup-location & time reminders 2 hours prior",
      "Track remaining package lessons and prompt renewals",
    ],
    whatsappTemplate: "Hi! Your driving lesson is locked for 14:00 today. Please confirm your pickup pin so your instructor arrives on time.",
    configuratorModules: ["booking", "whatsapp", "paystack"],
  },
  {
    id: "township",
    businessType: "Township Kota / Car Wash / Shisanyama",
    startAgents: ["#5 Instant Response", "#19 Review Request", "#20 Reactivation"],
    recommendedHeadline: "WhatsApp-only order & repeat-customer engine priced for local trade.",
    whyStartHere: "No heavy apps required — at R650/mo, two extra regular customers already put you in profit.",
    workflowOutline: [
      "Send menu, daily specials, and queue ETA on WhatsApp",
      "Confirm order ready for collection with payment link or cash tag",
      "Run Friday payday 'Welcome back' specials to regulars",
    ],
    whatsappTemplate: "Sharp! Here's today's menu and specials. Reply with your order number and pickup time so we start prepping.",
    configuratorModules: ["whatsapp", "paystack"],
  },
  {
    id: "agency",
    businessType: "Agency / Consultant",
    startAgents: ["#1 Lead Capture", "#9 Customer Intake", "#12 Internal Handoff"],
    recommendedHeadline: "White-label ready client onboarding and milestone delivery.",
    whyStartHere: "Removes manual onboarding chase and aligns your delivery team from day one.",
    workflowOutline: [
      "Qualify inbound briefs and book discovery calls automatically",
      "Collect brand assets and access credentials via guided intake",
      "Route milestones into a private client portal with sign-off",
    ],
    whatsappTemplate: "Hi! Thanks for reaching out. Share your project goals and target launch date here, and pick a 15-minute slot on our calendar.",
    configuratorModules: ["website", "portal", "crm", "paystack"],
  },
];

export const DEPLOYMENT_MODELS: DeploymentModel[] = [
  {
    model: "Done-For-You Install",
    pricing: "R8.5k–R35k setup + R2.95k–R12k/mo",
    bestFor: "Busy owner who wants the full stack live quickly",
    highlight: true,
  },
  {
    model: "SaaS + Per Agent",
    pricing: "R4.5k setup + R1.5k/mo + R450/agent",
    bestFor: "Cleaning, barbers, detailing, and growing teams",
  },
  {
    model: "Pay-Per-Recovery",
    pricing: "R0 setup + R75/call + R150/booking",
    bestFor: "Zero-risk close and fastest 48-hour live pilot",
    highlight: true,
  },
  {
    model: "White-Label",
    pricing: "R25k licence + R5k/mo",
    bestFor: "Agencies that want to resell under their own brand",
  },
  {
    model: "Franchise",
    pricing: "R45k HQ + R2.2k/location",
    bestFor: "Multi-branch retail, salon, and service franchises",
  },
  {
    model: "Workshop & Templates",
    pricing: "R1,950 + R990 templates",
    bestFor: "Team training and DIY implementation teams",
  },
];

export const SWIPE_VERTICALS: SwipeVertical[] = [
  {
    tier: "VERY HIGH (9/10)",
    industry: "Plumbers, Electricians & HVAC",
    pricing: "R9.5k + R3,450/mo",
    why: "Every missed emergency call costs R850–R2,000 immediately.",
  },
  {
    tier: "VERY HIGH (9/10)",
    industry: "Solar & Roofing",
    pricing: "R18k–R22k + R5.5k–R6.5k/mo",
    why: "Leads cost R180+; one extra installation pays for the entire system.",
  },
  {
    tier: "VERY HIGH (9/10)",
    industry: "Auto Dealers (Harvey Road Model)",
    pricing: "R18k + R4,950/mo + R350/car",
    why: "Facebook leads arrive after hours with no structured WhatsApp intake.",
  },
  {
    tier: "VERY HIGH (9/10)",
    industry: "Dentists & Aesthetics",
    pricing: "R12k–R15k + R3,950–R5,500/mo",
    why: "High chair value where cutting no-shows recovers immediate margin.",
  },
  {
    tier: "VERY HIGH (9/10)",
    industry: "Driving Schools & Tutoring",
    pricing: "R6k–R7.5k + R2.2k/mo (township R3.5k + R950)",
    why: "High-frequency bookings and reminders across mobile-first students.",
  },
  {
    tier: "HIGH (8/10)",
    industry: "Cleaning, Salons, Gyms, Physios, Vets, Real Estate, Security & ISPs",
    pricing: "Salons from R3k + R750 (township tier)",
    why: "Repeat appointments, recurring billing, and Google review velocity.",
  },
  {
    tier: "TOWNSHIP ECONOMY",
    industry: "Kota Shops, Car Washes & Shisanyama",
    pricing: "R2.5k + R650/mo (WhatsApp-only)",
    why: "R650/mo equals two extra regular customers to break into profit.",
  },
];

export const HARVEY_ROAD_BUILD = {
  id: "harvey-road-dealer-intake",
  tag: "AUTOMOTIVE INTAKE SYSTEM",
  name: "Harvey Road Auto Dealer Intake System",
  status: "LIVE BLUEPRINT" as const,
  problem:
    "Auto dealers spend heavily on Facebook Lead Ads, yet leads arrive at 10pm with no structured intake and zero follow-up — bleeding showroom visits.",
  solution:
    "Ten specialist agents (#1, #2, #6, #8, #9, #10, #14, #17, #18, #19) wired directly to Facebook Lead Ads: instant WhatsApp qualification (budget, licence, trade-in), test-drive booking, structured intake (ID, address, gate code), live progress updates, invoice, and Google review prompt.",
  result: "Same ad spend, 2–3× more showroom show-ups.",
  pricingAnchor: "R18,000 setup + R4,950/mo + R350 per vehicle moved",
  pipeline: [
    "FB Lead Ad (10pm)",
    "WhatsApp Qualify",
    "Booking & Reminder",
    "Structured Intake",
    "Progress & Invoice",
    "5-Star Review",
  ],
};

export const JOURNEY_VISUALIZER_SHOWCASE = {
  id: "journey-visualizer",
  tag: "AGENCY OPERATIONS TOOL",
  name: "Journey Visualizer",
  summary:
    "Visualizes the entire customer lifecycle — Lead → Qualification → Internal Handoff → Delivery → Collection → Retention — with clear human and agent ownership at every stage so nothing falls through the cracks.",
  stages: [
    { step: "01", name: "Lead", owner: "Capture Agents 1–5", signal: "23-sec recovery" },
    { step: "02", name: "Qualification", owner: "Agent #2 + Inbox", signal: "Budget & area scored" },
    { step: "03", name: "Internal Handoff", owner: "Agent #12 + Portal", signal: "Zero lost notes" },
    { step: "04", name: "Delivery", owner: "Ops + Agents 11–15", signal: "Live status updates" },
    { step: "05", name: "Collection", owner: "Agents 16–18", signal: "Same-day ZAR link" },
    { step: "06", name: "Retention", owner: "Agents 19–20", signal: "Reviews & win-back" },
  ],
};

export const LECTURE_VIDEO_SYSTEM = {
  id: "lecture-info-video-system",
  tag: "EXECUTIVE BRIEFING & DEMO SYSTEM",
  name: "Dummy-Proof Lecture & Info Video System",
  summary:
    "A 15-minute info video and 30-minute live lecture system built to close rooms — explaining what was actually built, how South African business tech evolved, the five revenue leaks, and why adapting now pays for itself.",
  evolution: ["Notebook", "Cellphone", "Facebook / WhatsApp", "App Chaos", "AI Team"],
  storyboard: [
    { slide: "01", title: "Hook Stats", detail: "27% missed calls · R850+ lost per miss" },
    { slide: "02", title: "5 Leaks Bucket", detail: "Lead, Phone, Booking, Money & Memory" },
    { slide: "03", title: "Tech Timeline", detail: "Notebook to connected AI infrastructure" },
    { slide: "04", title: "Foundation Checklist", detail: "5 prerequisites before any automation" },
    { slide: "05", title: "ROI Table", detail: "Real ZAR recovery math on a phone screen" },
    { slide: "06", title: "Live Demo & CTA", detail: "Call the live number → 23-sec callback on stage" },
  ],
};

export const ROI_PROOF_ROWS: RoiProofRow[] = [
  {
    clientType: "Plumber (JHB North)",
    leak: "90 enquiries/mo, 30% missed",
    recovery: "12 jobs back × R850",
    math: "R10,200 extra − R3,450 cost = +R6,750 net/mo",
  },
  {
    clientType: "Salon (Mangaung)",
    leak: "50 no-shows/mo",
    recovery: "35 chairs saved × R220",
    math: "R7,700 saved − R1,850 cost = +R5,850 net/mo",
  },
  {
    clientType: "Kota Shop (Township)",
    leak: "No system, WhatsApp only",
    recovery: "10 extra kotas × R35",
    math: "R350 extra day one · R650/mo = 2 regulars to profit",
  },
  {
    clientType: "Solar Installer",
    leak: "Lead R180, close 12%",
    recovery: "4 extra closes × R65k margin",
    math: "R260k extra − R6.5k cost",
  },
];

export const HOW_I_WORK_STEPS: HowIWorkStep[] = [
  {
    phase: "DAY 0",
    title: "Foundation Audit",
    detail: "We pull your real missed calls, WhatsApp response time, and booking no-show rate before touching a line of code.",
  },
  {
    phase: "DAY 1",
    title: "Foundation + ONE Agent",
    detail: "Install the five-part Foundation Stack and switch on your fastest win first — usually #4 Missed Call Recovery.",
  },
  {
    phase: "DAY 2–3",
    title: "48-Hour Recovery Pilot",
    detail: "Run Pay-Per-Recovery on real missed calls. If we bring back 5+, we convert into a monthly retainer; if not, you keep the data.",
  },
  {
    phase: "WEEK 2",
    title: "Booking, Reminder & Invoice",
    detail: "Layer automated scheduling, no-show reminders, and same-day ZAR payment links into your live calendar.",
  },
  {
    phase: "MONTH 1",
    title: "Review & Reactivation Engine",
    detail: "Activate 5-star Google review loops and 60-day 'Welcome back' campaigns. You pay for recovered revenue, not software.",
  },
];

export interface BrandedGameItem {
  id: string;
  name: string;
  badge: string;
  status: "LIVE SERVICE" | "LIVE" | "CLIENT BUILD";
  summary: string;
  image: string;
  frame?: "phone" | "landscape" | "contain";
  href?: string;
  hrefLabel?: string;
  href2?: string;
  href2Label?: string;
  featured?: boolean;
}

export const BRANDED_GAMES: BrandedGameItem[] = [
  {
    id: "brand-blast",
    name: "Brand Blast",
    badge: "BRANDED GAMES FOR BUSINESSES",
    status: "LIVE SERVICE",
    summary:
      "Turn your business, products, and promotions into a custom playable game customers share on their phones.",
    image: "/builds/brand-blast.webp",
    href: "https://brand-blast.pages.dev",
    hrefLabel: "Explore Brand Blast",
    href2: "https://demos.spaza-shelf-sort.pages.dev/?theme=demo-bloemcoffee",
    href2Label: "Try Coffee Shop Edition",
    featured: true,
  },
  {
    id: "spaza-shelf-sort",
    name: "Spaza Shelf Sort",
    badge: "TOWNSHIP PUZZLE GAME",
    status: "LIVE",
    summary:
      "Fast shelf-sorting puzzle inspired by South African spaza shops, playable straight in the browser or on mobile.",
    image: "/builds/spaza-shelf-sort.webp",
    href: "https://spaza-shelf-sort.pages.dev",
    hrefLabel: "Play in Browser",
    href2: "https://sabelalogic.itch.io/spaza-shelf-sort",
    href2Label: "View on itch.io",
  },
  {
    id: "showroom-shuffle",
    name: "Showroom Shuffle",
    badge: "CAR DEALER GAME",
    status: "LIVE",
    summary:
      "Playable car-dealership sorting game built to keep showroom visitors engaged and prompt test-drive bookings.",
    image: "/builds/showroom-shuffle.webp",
    frame: "phone",
    href: "https://showroom-shuffle.pages.dev",
    hrefLabel: "Play Live",
  },
  {
    id: "mag-rack-rush",
    name: "Mag Rack Rush",
    badge: "BLOEMFONTEIN MAG REPAIRS",
    status: "CLIENT BUILD",
    summary:
      "Custom wheel-and-rim sorting game built for Bloemfontein Mag Repairs as a companion to their customer loyalty app.",
    image: "/builds/mag-rack-rush.webp",
    frame: "phone",
  },
];

export interface SystemProductBuild {
  id: string;
  name: string;
  category: string;
  status: "LIVE" | "SHIPPING" | "R&D";
  summary: string;
  image: string;
  href?: string;
  hrefLabel?: string;
}

export const SYSTEM_PRODUCT_BUILDS: SystemProductBuild[] = [
  {
    id: "shiftsmart",
    name: "ShiftSmart",
    category: "E-HAILING DRIVER EARNINGS",
    status: "LIVE",
    summary:
      "Helps Bolt and e-hailing drivers map which hours and areas pay best and spot dead zones to avoid.",
    image: "/builds/shiftsmart.webp",
    href: "https://shiftsmart.sabelalogic.workers.dev",
    hrefLabel: "Open ShiftSmart",
  },
  {
    id: "llm-council",
    name: "LLM Council",
    category: "MULTI-MODEL DECISION TOOL",
    status: "LIVE",
    summary:
      "Stress-tests business and product ideas across five independent perspectives, peer-ranked into one verdict.",
    image: "/builds/llm-council.webp",
    href: "https://llm-council.sabelalogic.workers.dev",
    hrefLabel: "Open LLM Council",
  },
  {
    id: "sabela-flow",
    name: "Sabela Flow",
    category: "LOCAL SERVICE FRONT OFFICE",
    status: "SHIPPING",
    summary:
      "AI front office for local service businesses, guiding enquiries from first message and quote to final payment.",
    image: "/builds/sabela-flow.webp",
  },
  {
    id: "sabela-studio",
    name: "Sabela Studio",
    category: "CLIENT ROOMS & APPROVALS",
    status: "SHIPPING",
    summary:
      "Private client rooms for African freelancers and studios with monthly request credits and one-tap approvals in rand.",
    image: "/builds/sabela-studio.webp",
  },
  {
    id: "skillgate",
    name: "SkillGate",
    category: "AGENT QUALITY GATE",
    status: "R&D",
    summary:
      "Structured security and quality review gate for AI agent skills before they reach production.",
    image: "/builds/skillgate.webp",
  },
];
