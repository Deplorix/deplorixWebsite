import {
  Code2,
  FlaskConical,
  GraduationCap,
  Headset,
  School,
  Video,
  Workflow,
} from "lucide-react";

export type SubService = {
  title: string;
  summary: string;
  includes: string[];
};

export const divisions = [
  {
    id: "learn",
    icon: GraduationCap,
    name: "DeploriX Learn",
    short: "Learn",
    tagline: "EdTech & Industry-Ready Training",
    blurb:
      "Practical EdTech programs, technical cohorts and workforce training built around real skills and career readiness.",
    overview:
      "DeploriX Learn is our EdTech and training division—equipping students, fresh graduates and corporate teams with hands-on engineering skills, live project cohorts, mentorship and placement preparation.",
    subServices: [
      {
        title: "Industry-Ready Cohorts",
        summary: "Structured technical training across web, AI/ML, data and IoT.",
        includes: [
          "Full-Stack, Java, Python, Data Analytics & AI/ML tracks",
          "Embedded Systems & IoT and Cloud Computing cohorts",
          "1 month intensive training + 2 months live project work",
          "Weekly mentor code reviews and portfolio guidance",
        ],
      },
      {
        title: "Final-Year Project Mentorship",
        summary: "Guided academic builds with full documentation and viva prep.",
        includes: [
          "Domain selection across CSE, IT, ECE, BCA, MCA and MBA",
          "Working source code, architecture and database setup",
          "Complete project reports, UML diagrams and PPT decks",
          "1-on-1 code walkthroughs and mock viva preparation",
        ],
      },
      {
        title: "Job-Readiness & Placement Prep",
        summary: "Practical skills that help candidates clear real interviews.",
        includes: [
          "Git workflow, demo confidence and team communication",
          "Resume, GitHub and LinkedIn portfolio strengthening",
          "Technical mock interviews and role simulations",
          "Referral pathways across our 10+ startup network",
        ],
      },
      {
        title: "Corporate Upskilling",
        summary: "Custom training programs built around your team’s stack.",
        includes: [
          "Custom engineering and support curricula",
          "Fresher onboarding and ramp-up bootcamps",
          "Hands-on workshops and module assessments",
          "Trainer-led sessions with progress reporting",
        ],
      },
    ] as SubService[],
    audience:
      "Students, fresh graduates, career switchers and companies seeking practical technical training, internships and job-ready talent pipelines.",
    process: [
      "Assess current skill level and target career or team track",
      "Structured mentor-led sessions with daily practical builds",
      "Industrial real-time projects, assessments and reviews",
      "Certification, portfolio proof and placement pathways",
    ],
    work: [
      {
        title: "EduConnect Platform",
        type: "EdTech SaaS",
        note: "Live classes, course management and student performance dashboards",
      },
      {
        title: "Engineering Cohort Track",
        type: "Training & Internship",
        note: "3-month training + live project cohorts across 8 tech tracks",
      },
      {
        title: "Corporate Ramp-Up",
        type: "Corporate Training",
        note: "Custom onboarding curriculum for growing engineering and support teams",
      },
    ],
    cta: "Looking to upskill, apply for an internship, or train a team? Let's talk.",
    ctaLabel: "Book a Free 20-Minute Training Call",
    subject: "DeploriX Learn — Free 20-minute call",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
  {
    id: "paathshala",
    icon: School,
    name: "DeploriX Paathshala",
    short: "Paathshala",
    tagline: "School ERP Built for Modern Campuses",
    blurb:
      "All-in-one School ERP managing admissions, attendance, fees, timetables, exams and parent communication.",
    overview:
      "DeploriX Paathshala digitises day-to-day school operations in one clean, reliable platform—giving principals, teachers, parents and students real-time visibility without paperwork bottlenecks.",
    subServices: [
      {
        title: "Admissions & Student Records",
        summary: "Paperless admissions, student profiles and class transfers.",
        includes: [
          "Online admission enquiries, forms and document tracking",
          "Centralised student directory and academic history",
          "Section allocation, roll numbers and ID card generation",
          "Transfer certificates and compliance exports",
        ],
      },
      {
        title: "Fees & Accounting Automation",
        summary: "Transparent fee collection, receipts and overdue reminders.",
        includes: [
          "Term-wise fee structures, scholarships and concessions",
          "Online payment links with instant digital receipts",
          "Automated SMS/WhatsApp due reminders for parents",
          "Daily collection reports and ledger reconciliation",
        ],
      },
      {
        title: "Attendance, Timetables & Exams",
        summary: "Daily academic operations streamlined for teachers.",
        includes: [
          "One-tap class attendance with instant parent alerts",
          "Smart timetable scheduling and substitute tracking",
          "Marks entry, grade calculation and report card PDFs",
          "Homework, circulars and assignment sharing",
        ],
      },
      {
        title: "Parent & Transport Portals",
        summary: "Keep parents informed and campuses connected.",
        includes: [
          "Dedicated parent & student portal access",
          "Bus route, stop mapping and transport fee tracking",
          "Event notices, PTMs and digital leave requests",
          "Role-based access for admin, staff and parents",
        ],
      },
    ] as SubService[],
    audience:
      "K-12 schools, CBSE/ICSE/State board institutions, coaching academies and multi-branch educational trusts replacing spreadsheets and legacy software.",
    process: [
      "Audit existing school workflows, fee rules and academic structure",
      "Configure campus modules, roles and migrate student data",
      "Onboard administrators and teachers with guided training",
      "Dedicated term-round support, backups and feature updates",
    ],
    work: [
      {
        title: "Campus Fee & Ledger Suite",
        type: "School ERP",
        note: "Automated fee billing, receipts and parent payment alerts",
      },
      {
        title: "Exam & Report Card Engine",
        type: "Academics",
        note: "Marks entry and instant board-compliant report generation",
      },
      {
        title: "Parent Connect Portal",
        type: "Communication",
        note: "Real-time attendance alerts, homework and circulars",
      },
    ],
    cta: "Want to simplify school operations across your campus? Let's schedule a demo.",
    ctaLabel: "Book a Free 20-Minute ERP Demo",
    subject: "DeploriX Paathshala — School ERP demo",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
  {
    id: "flow",
    icon: Workflow,
    name: "DeploriX Flow",
    short: "Flow",
    tagline: "HRMS & Payroll That Runs on Time",
    blurb:
      "End-to-end HRMS and payroll platform for attendance, leave workflows, payslips, compliance and employee lifecycle.",
    overview:
      "DeploriX Flow eliminates manual payroll spreadsheets and scattered HR tools—unifying onboarding, attendance, leave approvals, statutory compliance and one-click payroll runs in a single workspace.",
    subServices: [
      {
        title: "Automated Payroll & Payslips",
        summary: "Accurate monthly payroll runs with statutory compliance.",
        includes: [
          "Configurable salary structures, allowances and deductions",
          "PF, ESI, PT and TDS calculation support",
          "One-click bank payout files and downloadable payslips",
          "Reimbursements, bonuses and arrears handling",
        ],
      },
      {
        title: "Attendance & Leave Management",
        summary: "Clean daily tracking synced directly to payroll.",
        includes: [
          "Web/geo check-in, shift rosters and biometric sync",
          "Custom leave policies, accruals and holiday calendars",
          "Multi-level manager approval workflows",
          "Automatic LOP and overtime calculation before pay run",
        ],
      },
      {
        title: "Employee Lifecycle & Onboarding",
        summary: "Structured records from offer letter to exit.",
        includes: [
          "Digital onboarding checklists and KYC document vault",
          "Offer, increment and experience letter templates",
          "Asset allocation and department org charts",
          "Full-and-final settlement tracking",
        ],
      },
      {
        title: "Performance & HR Analytics",
        summary: "Clear visibility for founders and HR leads.",
        includes: [
          "Department headcount and payroll cost summaries",
          "Review cycles, goal tracking and feedback logs",
          "Audit-ready compliance and tax registers",
          "Role-based access for HR, finance and managers",
        ],
      },
    ] as SubService[],
    audience:
      "Startups, SMBs and growing agencies tired of manual attendance reconciliations and error-prone payroll spreadsheets.",
    process: [
      "Map salary structures, leave policies and shift rules",
      "Import employee master data and compliance settings",
      "Run parallel trial payroll to verify every calculation",
      "Go live with automated monthly runs and ongoing HR support",
    ],
    work: [
      {
        title: "WorkSphere HRMS",
        type: "HRMS & Payroll",
        note: "Attendance, payroll automation, leave workflows and performance tracking",
      },
      {
        title: "Multi-Shift Attendance Sync",
        type: "Workforce Ops",
        note: "Biometric and remote check-in synced straight to salary runs",
      },
      {
        title: "Self-Service Employee Hub",
        type: "Employee Portal",
        note: "Instant payslips, tax declarations and leave requests",
      },
    ],
    cta: "Ready to put attendance and monthly payroll on autopilot? Let's talk.",
    ctaLabel: "Book a Free 20-Minute Flow Demo",
    subject: "DeploriX Flow — HRMS & Payroll demo",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
  {
    id: "guild",
    icon: Code2,
    name: "DeploriX Guild",
    short: "Guild",
    tagline: "Software Development & Digital Services",
    blurb:
      "Custom websites, web & mobile apps, brand identity and digital growth campaigns—built and shipped by one studio team.",
    overview:
      "DeploriX Guild is our client engineering and digital services arm—bringing software development, UI/UX design, brand positioning and performance marketing together under one accountable team.",
    subServices: [
      {
        title: "Websites & Web Applications",
        summary: "Fast, conversion-focused sites, portals and SaaS dashboards.",
        includes: [
          "Business websites, landing pages and SEO architecture",
          "Custom React/Next.js web apps and admin portals",
          "Role-based auth, APIs and database integrations",
          "Performance optimisation and analytics tracking",
        ],
      },
      {
        title: "Mobile App & Custom Software",
        summary: "Android/iOS apps and bespoke systems tailored to your ops.",
        includes: [
          "Cross-platform mobile builds (React Native / Flutter)",
          "Payment gateways, maps and third-party APIs",
          "Migration from spreadsheets and legacy tools",
          "Ongoing maintenance and feature sprints",
        ],
      },
      {
        title: "Brand Identity & Founder Branding",
        summary: "Visual systems and public voices that earn credibility.",
        includes: [
          "Logo, design systems and marketing collateral",
          "LinkedIn & X positioning and ghostwriting for founders",
          "Consistent monthly content calendars",
          "Pitch deck and launch creative kits",
        ],
      },
      {
        title: "Performance Marketing & SEO",
        summary: "Paid campaigns and search growth measured by real leads.",
        includes: [
          "Meta, Google and LinkedIn ad campaign execution",
          "High-converting landing pages and funnel tracking",
          "Technical SEO and Google ranking optimisation",
          "Weekly cost-per-lead reporting and iteration",
        ],
      },
    ] as SubService[],
    audience:
      "Businesses, founders and startups needing dependable software engineering alongside brand and digital growth without managing multiple agencies.",
    process: [
      "Discovery call to align on goals, scope and timelines",
      "Clear milestone plan across engineering and digital channels",
      "Build and ship in short, reviewable weekly sprints",
      "Launch, performance tracking and post-launch support",
    ],
    work: [
      {
        title: "FinFlow Dashboard",
        type: "Web App",
        note: "Real-time financial analytics and invoicing platform",
      },
      {
        title: "HealthTrack Mobile",
        type: "Mobile App",
        note: "Cross-platform health tracking with wearable sync",
      },
      {
        title: "ShopEase Commerce",
        type: "E-Commerce",
        note: "Storefront, payments and admin operations suite",
      },
    ],
    cta: "Need software built or digital growth handled end-to-end? Let's scope it.",
    ctaLabel: "Book a Free 20-Minute Scoping Call",
    subject: "DeploriX Guild — Free 20-minute call",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
  {
    id: "labs",
    icon: FlaskConical,
    name: "DeploriX Labs",
    short: "Labs",
    tagline: "Product Development & Rapid Prototyping",
    blurb:
      "Taking bold ideas from 0 to 1—MVP engineering, SaaS architecture, AI systems and flagship in-house products.",
    overview:
      "DeploriX Labs is our product innovation studio—incubating in-house SaaS products and partnering with founders to validate, architect and ship V1 products, AI workflows and IoT systems rapidly.",
    subServices: [
      {
        title: "0-to-1 MVP Engineering",
        summary: "Go from rough concept to a live, testable product in weeks.",
        includes: [
          "Product scoping and rapid clickable prototyping",
          "Lean V1 architecture built to validate with real users",
          "Core workflows, auth, billing and telemetry",
          "Fast post-beta iteration based on user feedback",
        ],
      },
      {
        title: "AI Systems & Automation",
        summary: "Practical AI agents, LLM workflows and smart analytics.",
        includes: [
          "Custom LLM assistants and RAG knowledge pipelines",
          "Automated document, support and ops workflows",
          "Predictive ML models and sensor data analytics",
          "Guardrails, evaluation and cost-controlled deployment",
        ],
      },
      {
        title: "In-House Product Incubation",
        summary: "Building DeploriX's own vertical SaaS product suite.",
        includes: [
          "Collevento (College Event Management Platform)",
          "TruckBook (On-Demand Freight & Logistics App)",
          "LocalBank (Community Banking Management Suite)",
          "Continuous R&D in vertical SaaS and mobile systems",
        ],
      },
      {
        title: "Embedded & Smart IoT Systems",
        summary: "Connected hardware-software prototypes ready for pilot.",
        includes: [
          "ESP32, Arduino and Raspberry Pi firmware builds",
          "Sensor telemetry, MQTT pipelines and cloud dashboards",
          "Real-time monitoring and automated alerts",
          "ML-powered predictive fault detection",
        ],
      },
    ] as SubService[],
    audience:
      "Startup founders launching a first product, product teams testing AI/IoT initiatives, and partners collaborating on new venture builds.",
    process: [
      "Problem validation, user journey mapping and V1 feature cut",
      "Interactive prototype and scalable system architecture",
      "Rapid sprint engineering with weekly working builds",
      "Pilot launch, telemetry review and scale-up roadmap",
    ],
    work: [
      {
        title: "Collevento",
        type: "Product Build",
        note: "End-to-end college event planning, ticketing and analytics platform",
      },
      {
        title: "TruckBook",
        type: "Logistics MVP",
        note: "On-demand truck booking and live shipment tracking app",
      },
      {
        title: "LocalBank",
        type: "FinTech Suite",
        note: "Modern account, loan and transaction management for local banks",
      },
    ],
    cta: "Building a new product or AI/IoT prototype from scratch? Let's build V1.",
    ctaLabel: "Book a Free 20-Minute Product Call",
    subject: "DeploriX Labs — Product development call",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
  {
    id: "samvad",
    icon: Headset,
    name: "DeploriX Samvad",
    short: "Samvad",
    tagline: "BPO & Voice Operations, Managed End-to-End",
    blurb:
      "Trained, dedicated voice operations, customer support, technical helpdesk and outbound sales teams.",
    overview:
      "DeploriX Samvad gives growing businesses dedicated, managed voice and BPO operations—combining trained multilingual agents, structured QA supervision and transparent SLA reporting without building an in-house call floor.",
    subServices: [
      {
        title: "Inbound Voice & Customer Support",
        summary: "Responsive voice, chat, email and WhatsApp coverage.",
        includes: [
          "Dedicated voice agents trained on your product & tone",
          "Multilingual support across English, Hindi and regional languages",
          "Ticketing setup, SLA tracking and escalation matrix",
          "CSAT monitoring and daily call summaries",
        ],
      },
      {
        title: "Outbound Sales & Lead Qualification",
        summary: "Consistent calling cadences that keep your pipeline moving.",
        includes: [
          "Inbound lead follow-up within minutes",
          "Qualification calls and appointment booking for closers",
          "CRM updates, call dispositioning and follow-up reminders",
          "Conversion tracking and script optimisation",
        ],
      },
      {
        title: "Technical L1 Helpdesk",
        summary: "Structured troubleshooting with clean engineering escalations.",
        includes: [
          "L1 issue diagnosis and guided resolution",
          "Runbooks, macros and knowledge base maintenance",
          "Clean ticket escalation to your dev team",
          "Incident logging and recurring issue reporting",
        ],
      },
      {
        title: "Back-Office & Data Operations",
        summary: "Reliable day-to-day operational processing.",
        includes: [
          "KYC verification, onboarding calls and data validation",
          "Order, billing and claims coordination",
          "SOP documentation and QA audit sampling",
          "Dedicated team lead oversight on every seat",
        ],
      },
    ] as SubService[],
    audience:
      "SaaS, D2C, EdTech, logistics, healthcare and fintech companies scaling voice support, lead calling or back-office ops quickly.",
    process: [
      "Define seat count, shift hours, languages and target SLAs",
      "Recruit and train dedicated agents on your scripts and tools",
      "Mock calls, QA calibration and supervised go-live",
      "Ongoing floor management with weekly QA & SLA reports",
    ],
    work: [
      {
        title: "D2C Voice & WhatsApp Desk",
        type: "Voice Support",
        note: "Order tracking, returns and multilingual customer care pod",
      },
      {
        title: "EdTech Outbound Sales Pod",
        type: "Sales Ops",
        note: "Lead qualification and counsellor appointment booking",
      },
      {
        title: "SaaS L1 Support Desk",
        type: "Technical Helpdesk",
        note: "Ticket triage, onboarding calls and SLA reporting",
      },
    ],
    cta: "Need a reliable voice or BPO team without the hiring overhead? Let's talk.",
    ctaLabel: "Book a Free 20-Minute Ops Call",
    subject: "DeploriX Samvad — BPO & voice operations call",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
  {
    id: "riseup",
    icon: Video,
    name: "DeploriX RiseUp",
    short: "RiseUp",
    tagline: "UGC & Creator Ecosystem for Modern Brands",
    blurb:
      "Creator-led UGC production, influencer collaborations and short-form content engines that turn attention into trust.",
    overview:
      "DeploriX RiseUp connects D2C, SaaS and consumer brands with vetted creators—handling scripting, creator matching, UGC ad production and short-form distribution so campaigns convert authentically.",
    subServices: [
      {
        title: "UGC Ad & Reel Production",
        summary: "Scroll-stopping creator videos engineered for paid & organic reach.",
        includes: [
          "Hook-driven video scripts, product demos and testimonials",
          "Creator-shot Reels, Shorts and performance ad variations",
          "Raw + edited deliverables optimised for Meta & YouTube",
          "A/B creative hooks to lower customer acquisition costs",
        ],
      },
      {
        title: "Creator Matching & Campaign Ops",
        summary: "End-to-end management across micro and niche creators.",
        includes: [
          "Creator shortlisting by niche, region and audience fit",
          "Briefing, product seeding coordination and timelines",
          "Content review, usage rights and deliverable QA",
          "Campaign reach, engagement and conversion reporting",
        ],
      },
      {
        title: "Campus & Community Creators",
        summary: "Grassroots creator networks for youth and regional growth.",
        includes: [
          "Student ambassador and campus creator activations",
          "Regional language storytelling across Tier 1 & 2 markets",
          "App launch seeding and referral challenges",
          "Community events and brand advocacy programs",
        ],
      },
      {
        title: "Creator Growth & Enablement",
        summary: "Helping emerging creators build sustainable brand partnerships.",
        includes: [
          "Creator onboarding, media kits and pitching support",
          "Storytelling, scripting and production playbooks",
          "Structured brand briefs with transparent payouts",
          "Long-term retainer opportunities with partner brands",
        ],
      },
    ] as SubService[],
    audience:
      "D2C brands, mobile apps, EdTech companies and startups wanting authentic UGC and scalable creator campaigns—plus creators looking for structured brand collaborations.",
    process: [
      "Understand product positioning, target audience and campaign KPIs",
      "Curate matching creators and write high-converting video briefs",
      "Manage production, edits and brand-safe revisions",
      "Deliver ready-to-run UGC assets and campaign performance insights",
    ],
    work: [
      {
        title: "D2C UGC Ad Sprint",
        type: "UGC Production",
        note: "15+ hook-tested creator videos driving lower paid CPA",
      },
      {
        title: "Campus Creator Launch",
        type: "Creator Network",
        note: "Regional student creator campaign for a consumer app",
      },
      {
        title: "Founder & Creator Collabs",
        type: "Brand Storytelling",
        note: "Always-on short-form video engine across Instagram & YouTube",
      },
    ],
    cta: "Want authentic UGC and creator campaigns that actually convert? Let's talk.",
    ctaLabel: "Book a Free 20-Minute Creator Call",
    subject: "DeploriX RiseUp — UGC & creator ecosystem call",
    bg: "bg-secondary",
    iconBg: "bg-accent",
  },
];

export type Division = (typeof divisions)[number];

export const getDivision = (id: string) => divisions.find((d) => d.id === id);
