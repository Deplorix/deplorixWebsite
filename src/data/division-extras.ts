export type CaseStudy = {
  slug: string;
  title: string;
  type: string;
  challenge: string;
  approach: string[];
  outcome: string[];
};

export type DivisionExtras = {
  metrics: { value: string; label: string }[];
  testimonial: { quote: string; author: string; role: string };
  seo: { title: string; description: string; keywords?: string };
  intro: string;
  caseStudies: CaseStudy[];
};

export const divisionExtras: Record<string, DivisionExtras> = {
  learn: {
    metrics: [
      { value: "200+", label: "Learners mentored" },
      { value: "8", label: "Career-focused tracks" },
      { value: "10+", label: "Startup hiring tie-ups" },
    ],
    testimonial: {
      quote:
        "Working on a real project after the first month of training gave me actual talking points—I walked into interviews confident in what I built.",
      author: "Divya P.",
      role: "Cohort Graduate & Junior Engineer",
    },
    seo: {
      title: "EdTech, Training & Internship Outcomes | DeploriX Learn",
      description:
        "Industry-ready cohorts, final-year project mentorship, and corporate training by DeploriX Learn — hands-on builds, assessments, and startup placement pathways.",
      keywords:
        "DeploriX Learn, EdTech Bangalore, Software Internship Training, Full Stack Cohort, Data Analytics Course, AI ML Internship, Corporate Tech Training",
    },
    intro:
      "Selected DeploriX Learn programs — practical EdTech cohorts, final-year project mentorship and corporate upskilling built around real engineering workflows.",
    caseStudies: [
      {
        slug: "educonnect-platform",
        title: "EduConnect Platform",
        type: "EdTech SaaS",
        challenge:
          "Training cohorts needed a unified space for live sessions, assignments, mentor feedback and progress tracking.",
        approach: [
          "Designed structured cohort modules with weekly milestones",
          "Built live class, assignment submission and attendance tracking",
          "Added mentor review scorecards and project readiness indicators",
        ],
        outcome: [
          "Clear visibility into learner progress across every batch",
          "Consistent project reviews before cohort completion",
          "Direct conversion and referral readiness for top performers",
        ],
      },
      {
        slug: "three-month-internship-cohort",
        title: "3-Month Industry Cohort",
        type: "Training & Internship",
        challenge:
          "Fresh graduates knew classroom syntax but lacked experience with Git workflows, real project briefs and code reviews.",
        approach: [
          "1 month of structured mentor-led training across 8 engineering tracks",
          "2 months of industrial real-time project delivery in squads",
          "Performance-based stipend and mock interview preparation",
        ],
        outcome: [
          "Learners leave with deployed projects and GitHub proof",
          "Stronger demo and technical communication skills",
          "Pathway to full-time roles and 10+ partner startups",
        ],
      },
      {
        slug: "corporate-ramp-up",
        title: "Corporate Ramp-Up",
        type: "Corporate Training",
        challenge:
          "A growing team needed structured onboarding for new hires without pulling senior engineers off delivery.",
        approach: [
          "Custom curriculum mapped to the company's live stack",
          "Trainer-led sessions with practical assessments",
          "Weekly readiness reporting for team leads",
        ],
        outcome: [
          "Faster onboarding with minimal senior engineering overhead",
          "Standardised baseline quality across new hires",
          "Reusable training modules for subsequent hiring batches",
        ],
      },
    ],
  },
  paathshala: {
    metrics: [
      { value: "100%", label: "Paperless fee & attendance" },
      { value: "1", label: "Unified campus platform" },
      { value: "<1 wk", label: "Campus onboarding" },
    ],
    testimonial: {
      quote:
        "Fee reconciliation and parent circulars used to take our admin staff days. With Paathshala, everything goes out in minutes.",
      author: "Meenakshi R.",
      role: "School Principal, Bengaluru",
    },
    seo: {
      title: "School ERP Case Studies | DeploriX Paathshala",
      description:
        "Modern School ERP by DeploriX Paathshala — automated admissions, fee management, attendance alerts, exam report cards and parent communication.",
      keywords:
        "DeploriX Paathshala, School ERP India, School Management Software Bangalore, Fee Management System, Attendance & Report Card ERP",
    },
    intro:
      "Selected DeploriX Paathshala deployments — helping schools replace scattered registers and spreadsheets with one connected School ERP.",
    caseStudies: [
      {
        slug: "campus-fee-ledger-suite",
        title: "Campus Fee & Ledger Suite",
        type: "School ERP",
        challenge:
          "Manual fee registers caused receipt mismatches, delayed parent reminders and tedious end-of-month reconciliation.",
        approach: [
          "Configured term-wise fee rules, transport slabs and scholarships",
          "Enabled online payment links with automated PDF receipts",
          "Scheduled automated due reminders for parents",
        ],
        outcome: [
          "Zero manual receipt calculation errors",
          "On-time fee collection improved across terms",
          "Daily reconciliation reports ready in one click",
        ],
      },
      {
        slug: "exam-report-card-engine",
        title: "Exam & Report Card Engine",
        type: "Academics",
        challenge:
          "Teachers spent entire weekends compiling marks sheets and formatting report cards by hand.",
        approach: [
          "Built fast web marks entry with validation rules",
          "Configured board-compliant grading and remarks templates",
          "Generated bulk printable and digital report cards",
        ],
        outcome: [
          "Result publishing time reduced from days to hours",
          "Consistent formatting across every grade and section",
          "Parents can view exam summaries immediately",
        ],
      },
      {
        slug: "parent-connect-portal",
        title: "Parent Connect Portal",
        type: "Communication",
        challenge:
          "Important school circulars and daily absence notices were getting lost in noisy group chats.",
        approach: [
          "Launched instant attendance alerts to verified parent contacts",
          "Centralised homework, timetable and holiday notices",
          "Added structured digital leave requests and PTM scheduling",
        ],
        outcome: [
          "Instant parent visibility on student attendance",
          "Fewer front-office phone enquiries",
          "Clear audit trail of school-to-parent communication",
        ],
      },
    ],
  },
  flow: {
    metrics: [
      { value: "5 min", label: "Monthly payroll run" },
      { value: "0", label: "Spreadsheet errors" },
      { value: "100%", label: "Compliance-ready logs" },
    ],
    testimonial: {
      quote:
        "Attendance, leave approvals and monthly payslips finally live in one place. Payroll day stopped being stressful.",
      author: "Karthik N.",
      role: "People Operations Lead, SaaS Startup",
    },
    seo: {
      title: "HRMS & Payroll Case Studies | DeploriX Flow",
      description:
        "Automated HRMS and payroll software by DeploriX Flow — attendance tracking, leave approvals, statutory compliance and instant payslips.",
      keywords:
        "DeploriX Flow, HRMS Software India, Payroll Management System Bangalore, Attendance & Leave Tracking, Automated Payslips",
    },
    intro:
      "Selected DeploriX Flow implementations — streamlining employee onboarding, attendance, leave approvals and compliant payroll runs.",
    caseStudies: [
      {
        slug: "worksphere-hrms",
        title: "WorkSphere HRMS",
        type: "HRMS & Payroll",
        challenge:
          "A growing 60-person company tracked attendance in one sheet, leave requests on chat and salaries in another workbook.",
        approach: [
          "Unified employee directory, leave policies and shift rosters",
          "Connected approved attendance & LOP directly to salary calculation",
          "Automated monthly payslip generation and payout sheets",
        ],
        outcome: [
          "Payroll processing cut from 3 days to under 15 minutes",
          "Employees download payslips and apply for leave self-service",
          "Complete audit trail for finance and compliance reviews",
        ],
      },
      {
        slug: "multi-shift-attendance-sync",
        title: "Multi-Shift Attendance Sync",
        type: "Workforce Ops",
        challenge:
          "Hybrid and shift-based teams had inconsistent punch logs that delayed month-end payroll lock.",
        approach: [
          "Supported web check-in and shift-wise grace rules",
          "Added manager exception approvals for missed punches",
          "Automated pre-payroll attendance lock summaries",
        ],
        outcome: [
          "Clean daily attendance visibility across shifts",
          "Zero last-minute payroll corrections",
          "Clear overtime and comp-off tracking",
        ],
      },
      {
        slug: "self-service-employee-hub",
        title: "Self-Service Employee Hub",
        type: "Employee Portal",
        challenge:
          "HR spent hours every week answering routine requests for payslips, leave balances and tax letters.",
        approach: [
          "Built self-service access to payslips, letters and tax forms",
          "Added real-time leave balance and team calendar views",
          "Streamlined digital onboarding checklists for new joiners",
        ],
        outcome: [
          "Routine HR ticket volume dropped sharply",
          "Faster day-one onboarding for remote and hybrid staff",
          "Higher employee satisfaction with transparent records",
        ],
      },
    ],
  },
  guild: {
    metrics: [
      { value: "40+", label: "Products & sites shipped" },
      { value: "3x", label: "Avg. digital reach growth" },
      { value: "98%", label: "On-time delivery" },
    ],
    testimonial: {
      quote:
        "They shipped our dashboard in six weeks and aligned our digital presence right alongside it—like having an in-house tech and growth team.",
      author: "Rahul M.",
      role: "Founder, FinTech Startup (Bangalore)",
    },
    seo: {
      title: "Software & Digital Services Case Studies | DeploriX Guild",
      description:
        "Websites, web & mobile apps, brand identity and performance marketing delivered by DeploriX Guild, Bangalore.",
      keywords:
        "DeploriX Guild, Software Development Bangalore, Web Development, Mobile App Development, Digital Marketing Agency, Founder Personal Branding",
    },
    intro:
      "Selected DeploriX Guild engagements — custom web & mobile builds, e-commerce suites and digital growth systems delivered end to end.",
    caseStudies: [
      {
        slug: "finflow-dashboard",
        title: "FinFlow Dashboard",
        type: "Web App",
        challenge:
          "A finance team ran invoicing and reporting across spreadsheets, losing hours every week to manual reconciliation.",
        approach: [
          "Mapped the existing workflow and designed a single source of truth",
          "Built a role-based dashboard with real-time analytics",
          "Automated invoice generation and payment reminders",
        ],
        outcome: [
          "Weekly reporting time cut from hours to minutes",
          "One dashboard replaced five spreadsheets",
          "Audit-ready records exportable in one click",
        ],
      },
      {
        slug: "healthtrack-mobile",
        title: "HealthTrack Mobile",
        type: "Mobile App",
        challenge:
          "A health brand needed one cross-platform app to sync wearable data and present it clearly to users.",
        approach: [
          "Cross-platform build shipped to iOS and Android from one codebase",
          "Wearable and device API integrations with offline-first sync",
          "Clear visual language for vitals and activity data",
        ],
        outcome: [
          "One codebase serving both app stores",
          "Reliable background sync with wearables",
          "Store-ready release with post-launch support",
        ],
      },
      {
        slug: "shopease-commerce",
        title: "ShopEase Commerce",
        type: "E-Commerce & Growth",
        challenge:
          "A growing D2C brand outgrew its template storefront and needed custom operations tooling plus paid funnel traction.",
        approach: [
          "Custom storefront focused on speed and conversion",
          "Payments, shipping and inventory admin suite",
          "Structured Meta & Google creative testing campaigns",
        ],
        outcome: [
          "Faster page loads and a cleaner checkout flow",
          "Operations managed in-house without external tools",
          "Consistent lead and order growth from paid channels",
        ],
      },
    ],
  },
  labs: {
    metrics: [
      { value: "6 wks", label: "Avg. 0-to-1 MVP timeline" },
      { value: "4", label: "Flagship products in pipeline" },
      { value: "AI + IoT", label: "Full-stack R&D capability" },
    ],
    testimonial: {
      quote:
        "DeploriX Labs took our rough concept, cut the scope down to what mattered for launch, and got a real V1 into customers' hands in six weeks.",
      author: "Arjun V.",
      role: "Co-Founder, Logistics Venture",
    },
    seo: {
      title: "Product Development & MVP Studio | DeploriX Labs",
      description:
        "0-to-1 MVP engineering, AI workflows, IoT systems and flagship SaaS product development by DeploriX Labs.",
      keywords:
        "DeploriX Labs, Product Development Bangalore, MVP Development Startup, AI Systems, IoT Prototyping, SaaS Engineering",
    },
    intro:
      "Selected DeploriX Labs product builds — rapid V1 MVPs, AI workflows, IoT systems and our flagship vertical SaaS suite.",
    caseStudies: [
      {
        slug: "collevento",
        title: "Collevento",
        type: "Product Build",
        challenge:
          "Colleges managed fest registrations, ticketing, passes and post-event attendance across disconnected forms and spreadsheets.",
        approach: [
          "Designed unified event creation, QR ticketing and gate check-in",
          "Built organiser dashboards with live registration analytics",
          "Streamlined participant notifications and certificate dispatch",
        ],
        outcome: [
          "Minutes-to-launch event setup for student committees",
          "Instant QR entry verification at venues",
          "Real-time attendance and revenue visibility",
        ],
      },
      {
        slug: "truckbook",
        title: "TruckBook",
        type: "Logistics MVP",
        challenge:
          "Shippers and fleet owners coordinated freight bookings over endless phone calls with zero shipment visibility.",
        approach: [
          "Built an on-demand booking workflow matching loads and trucks",
          "Added real-time GPS trip tracking and status milestones",
          "Created digital POD and trip settlement summaries",
        ],
        outcome: [
          "Faster load-to-truck matching without manual brokerage",
          "Live visibility for shippers from dispatch to delivery",
          "Ready foundation for scale across regional corridors",
        ],
      },
      {
        slug: "localbank",
        title: "LocalBank",
        type: "FinTech Suite",
        challenge:
          "Community credit societies needed modern digital tooling for accounts, deposits and loan tracking.",
        approach: [
          "Architected role-based customer, ledger and loan modules",
          "Implemented maker-checker approvals and audit logs",
          "Built intuitive daily collection and repayment views",
        ],
        outcome: [
          "Accurate, audit-ready transaction records",
          "Faster customer onboarding and loan servicing",
          "Secure interface usable with minimal training",
        ],
      },
    ],
  },
  samvad: {
    metrics: [
      { value: "24/7", label: "Voice & chat coverage" },
      { value: "<2 wks", label: "Team ramp-up" },
      { value: "3+", label: "Languages supported" },
    ],
    testimonial: {
      quote:
        "Handing over our voice and WhatsApp desk to Samvad gave our engineering team their week back—and response times improved immediately.",
      author: "Vikram S.",
      role: "Operations Head, D2C Brand",
    },
    seo: {
      title: "BPO & Voice Operations Case Studies | DeploriX Samvad",
      description:
        "Managed voice support, outbound sales calling, L1 technical helpdesk and back-office BPO operations by DeploriX Samvad.",
      keywords:
        "DeploriX Samvad, BPO Operations Bangalore, Voice Support Outsourcing, Outbound Sales Calling, Technical L1 Helpdesk, Customer Support Team",
    },
    intro:
      "Selected DeploriX Samvad engagements — dedicated voice floors, outbound sales pods and L1 support desks managed end-to-end.",
    caseStudies: [
      {
        slug: "d2c-voice-whatsapp-desk",
        title: "D2C Voice & WhatsApp Desk",
        type: "Voice Support",
        challenge:
          "A fast-growing D2C brand was missing inbound order calls and answering WhatsApp queries hours too late.",
        approach: [
          "Deployed trained multilingual voice & chat agents",
          "Configured ticketing SLAs, return workflows and escalation rules",
          "Introduced daily QA audits and CSAT tracking",
        ],
        outcome: [
          "First-response times cut to minutes across voice and WhatsApp",
          "Higher repeat order confidence through proactive delivery updates",
          "Founders freed from daily support firefighting",
        ],
      },
      {
        slug: "edtech-outbound-sales-pod",
        title: "EdTech Outbound Sales Pod",
        type: "Sales Ops",
        challenge:
          "Paid ad leads went cold because counsellors could not call new sign-ups fast enough.",
        approach: [
          "Set up rapid first-call cadence for incoming leads",
          "Standardised qualification scripts and CRM dispositioning",
          "Booked qualified demos straight onto senior closers' calendars",
        ],
        outcome: [
          "Consistent same-day contact rate across all campaigns",
          "Cleaner CRM pipeline and higher demo show-up rates",
          "Transparent daily call and conversion reporting",
        ],
      },
      {
        slug: "saas-l1-support-desk",
        title: "SaaS L1 Support Desk",
        type: "Technical Helpdesk",
        challenge:
          "Routine setup and login questions were going directly to senior product engineers.",
        approach: [
          "Documented troubleshooting runbooks and macro responses",
          "Trained an L1 voice/ticket desk for first-level resolution",
          "Defined clean bug-reproduction rules for L2 escalation",
        ],
        outcome: [
          "Majority of routine tickets resolved at L1 without engineering",
          "Faster bug reports when L2 escalation is needed",
          "Predictable SLA coverage during peak business hours",
        ],
      },
    ],
  },
  riseup: {
    metrics: [
      { value: "15+", label: "UGC variations per sprint" },
      { value: "2.4x", label: "Avg. ad creative CTR lift" },
      { value: "50+", label: "Creator network reach" },
    ],
    testimonial: {
      quote:
        "RiseUp's creator videos outperformed our studio-shot ads from week one—authentic hooks, fast turnaround, zero micro-management.",
      author: "Ananya T.",
      role: "Growth Lead, Consumer Brand",
    },
    seo: {
      title: "UGC & Creator Ecosystem Case Studies | DeploriX RiseUp",
      description:
        "Creator-led UGC production, influencer campaigns and campus creator activations managed by DeploriX RiseUp.",
      keywords:
        "DeploriX RiseUp, UGC Agency India, Creator Ecosystem Bangalore, Influencer Marketing, UGC Video Production, Campus Creator Network",
    },
    intro:
      "Selected DeploriX RiseUp campaigns — performance UGC production, regional creator collaborations and campus launches built to convert.",
    caseStudies: [
      {
        slug: "d2c-ugc-ad-sprint",
        title: "D2C UGC Ad Sprint",
        type: "UGC Production",
        challenge:
          "Polished studio ads were fatiguing quickly on Meta, driving up customer acquisition costs.",
        approach: [
          "Matched 6 niche creators aligned to the target buyer demographic",
          "Scripted 3 distinct opening hooks per creator for testing",
          "Delivered edited vertical ad cuts ready for paid media",
        ],
        outcome: [
          "15+ ad-ready UGC assets shipped inside 2 weeks",
          "Higher thumb-stop rates and lower CPA across winning hooks",
          "Repeatable monthly creator pipeline established",
        ],
      },
      {
        slug: "campus-creator-launch",
        title: "Campus Creator Launch",
        type: "Creator Network",
        challenge:
          "A student-focused app needed organic trust across engineering campuses without heavy paid spend.",
        approach: [
          "Activated micro-creators and campus ambassadors across colleges",
          "Coordinated demo reels, app walkthroughs and referral codes",
          "Tracked engagement and sign-ups per creator cohort",
        ],
        outcome: [
          "Strong word-of-mouth traction across target campuses",
          "Authentic regional-language video proof on Instagram & YouTube",
          "Cost-effective early user acquisition",
        ],
      },
      {
        slug: "founder-creator-collabs",
        title: "Founder & Creator Collabs",
        type: "Brand Storytelling",
        challenge:
          "A SaaS product struggled to explain real-world value in short-form social feeds.",
        approach: [
          "Paired tech creators with practical workflow use-case stories",
          "Produced repeatable short-form tutorials and customer stories",
          "Repurposed clips across Reels, Shorts and LinkedIn",
        ],
        outcome: [
          "Steady weekly short-form reach and inbound product demos",
          "Clearer positioning among early-adopter audiences",
          "Unified creator library for ongoing brand use",
        ],
      },
    ],
  },
};
