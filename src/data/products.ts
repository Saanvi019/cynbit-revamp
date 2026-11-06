import { Product } from "@/types/products";

export const productsData: Product[] = [
  {
    id: "cynbit-studio",
    number: "(01)",
    name: "Cynbit studio",
    categoryTag: "AI-POWERED CAREER GROWTH LAB",
    leadHeadline: "Not just another coding platform.",
    description:
      "Cynbit Studio helps students and developers move from learning to employability through adaptive coding paths, AI-evaluated missions, and institutional-grade career tools.",
    ctaText: "START BUILDING LEGACY",
    ctaLink: "https://cynbit.in",
    iconName: "rocket",
    theme: {
      primary: "#006067",
      primaryHover: "#004e54",
      primaryLight: "#e6f4f2",
      accentBg: "#f2f7f6",
      accentBorder: "#d6e5e3",
      textColor: "#006067",
      cardBg: "#ffffff",
    },
    mainEngine: {
      overline: "THE SKILL ENGINE",
      heading: "ADAPTIVE LEARNING & AI EVALUATION",
      description:
        "Every user gets a personalized journey. Identify your level with a placement assessment, follow structured paths, and receive real-time AI feedback on your code quality.",
      features: [
        { title: "Placement Assessment", subtitle: "SKIP WHAT YOU KNOW", icon: "assessment" },
        { title: "AI Coding Missions", subtitle: "ADAPTIVE CHALLENGES", icon: "terminal" },
        { title: "AI Code Evaluation", subtitle: "QUALITY FEEDBACK", icon: "shield" },
        { title: "AI Mentor Support", subtitle: "HINTS & GUIDANCE", icon: "support" },
      ],
    },
    modules: [
      {
        overline: "BUILT FOR EMPLOYABILITY",
        title: "CAREER PREP ECOSYSTEM.",
        items: [
          { label: "AI MOCK INTERVIEWS", icon: "interview" },
          { label: "AI RESUME ENGINE", icon: "resume" },
          { label: "JOB MATCHER ANALYSIS", icon: "matcher" },
          { label: "LEGACY PROFILES", icon: "profiles" },
        ],
      },
      {
        overline: "VERIFIED PROOF",
        title: "SKILL RADAR.",
        description:
          "Track technical growth across logic and execution. XP and certificates turn effort into visible proof.",
        items: [
          { label: "GAMIFIED PROGRESS", sub: "XP & streaks", icon: "star" },
          { label: "CERTIFICATES (B/I/A)", sub: "Tiered verification", icon: "badge" },
        ],
      },
    ],
    vision: {
      quote:
        "\"What if your coding platform knew where you stand, challenged you at the right level, and helped you present yourself to companies?\"",
      subtitle: "THE STUDIO VISION",
    },
    usps: [
      {
        number: "USP 01",
        title: "ONE PLATFORM ECOSYSTEM",
        description: "Connects learning, proof of skill, and career documents in one place.",
      },
      {
        number: "USP 02",
        title: "ADAPTIVE SKILL JOURNEY",
        description: "Placement tests personalize your path from day one.",
      },
      {
        number: "USP 03",
        title: "AI QUALITY EVALUATION",
        description: "Feedback on code quality instead of just simple output matching.",
      },
      {
        number: "USP 04",
        title: "VISIBLE PROGRESS PROOF",
        description: "XP and certificates turn invisible effort into verified career proof.",
      },
      {
        number: "USP 05",
        title: "EMPLOYABILITY BUILT-IN",
        description: "Resume generation and job matching make this more than just a learning app.",
      },
      {
        number: "USP 06",
        title: "AI CAREER COMPANION",
        description: "Mentor, evaluator, and interviewer integrated into one experience.",
      },
    ],
  },
  {
    id: "tenantease",
    number: "(02)",
    name: "TenantEase",
    categoryTag: "SMART PROPERTY MANAGEMENT",
    leadHeadline: "Smart Property & Tenant Management Platform",
    description:
      "Replaces manual chaos with a single smart system. Manage properties, track tenants, and automate rent collection in one centralized dashboard.",
    ctaText: "SCHEDULE TOUR",
    ctaLink: "https://cynbit.in",
    iconName: "building",
    theme: {
      primary: "#0284c7",
      primaryHover: "#0369a1",
      primaryLight: "#e0f2fe",
      accentBg: "#f0f9ff",
      accentBorder: "#bae6fd",
      textColor: "#0369a1",
      cardBg: "#ffffff",
    },
    mainEngine: {
      overline: "FINANCIAL CONTROL",
      heading: "RENT & PAYMENT INTELLIGENCE",
      description:
        "Never miss or forget payments. Track monthly rent, record transactions, and view pending dues with automated system-driven reminders.",
      features: [
        { title: "Auto Reminders", subtitle: "System-driven chasing", icon: "bell" },
        { title: "Payment Audit", subtitle: "Full digital history", icon: "history" },
      ],
    },
    modules: [
      {
        overline: "PORTFOLIO VISIBILITY",
        title: "UNIT TRACKING",
        description:
          "Add buildings and rooms. Track availability instantly. No more confusion about vacancy status.",
        items: [
          { label: "Building Hierarchy", sub: "Rooms & units", icon: "building" },
          { label: "Live Availability", sub: "Instant vacancy status", icon: "check" },
        ],
      },
      {
        overline: "VERIFIED RECORDS",
        title: "TENANT PROFILES",
        description:
          "Structured digital profiles with ID verification, contacts, and historical data all in one secure place.",
        items: [
          { label: "ID Verification", sub: "Secure digital KYC", icon: "user" },
          { label: "Contact Vault", sub: "Direct communication", icon: "phone" },
        ],
      },
      {
        overline: "PERFORMANCE METRICS",
        title: "BUSINESS DASHBOARD",
        description:
          "Occupancy rates and revenue trends for data-driven property management.",
        metricLabel: "COLLECTION EFFICIENCY",
        metricValue: "100% TARGET",
      },
    ],
    vision: {
      quote:
        "\"RUN YOUR PROPERTY BUSINESS WITHOUT THE CHAOS OF NOTEBOOKS AND SCATTERED CHATS.\"",
      subtitle: "ARCHITECTURAL SIMPLICITY",
    },
  },
  {
    id: "revio",
    number: "(03)",
    name: "Revio",
    categoryTag: "AI REPUTATION & SENTIMENT HUB",
    leadHeadline: "The Definitive Review Management System",
    description:
      "Revio is an AI-first reputation engine built to automate customer feedback management, sync reviews across platforms, and protect brand prestige through intelligent sentiment analysis.",
    ctaText: "AUDIT REPUTATION ARCHITECTURE",
    ctaLink: "https://cynbit.in",
    iconName: "sparkles",
    theme: {
      primary: "#7c3aed",
      primaryHover: "#6d28d9",
      primaryLight: "#ede9fe",
      accentBg: "#f5f3ff",
      accentBorder: "#ddd6fe",
      textColor: "#6d28d9",
      cardBg: "#ffffff",
    },
    mainEngine: {
      overline: "REPUTATION MANAGEMENT",
      heading: "AI-DRIVEN REVIEW SYNC",
      description:
        "Monitor positive and negative feedback across Google, social media, and industry sites. Deploy AI-generated, professional responses to every review automatically.",
      features: [
        { title: "CROSS-PLATFORM SYNC", subtitle: "Multi-channel reviews", icon: "sync" },
        { title: "AI RESPONSE ENGINE", subtitle: "Automated brand replies", icon: "sparkles" },
        { title: "SENTIMENT INTELLIGENCE", subtitle: "Emotion & intent parsing", icon: "smile" },
        { title: "CRISIS DETECTION", subtitle: "Early warning alerts", icon: "alert" },
      ],
    },
    modules: [
      {
        overline: "DISTRIBUTED OPERATIONS",
        title: "MULTI-LOCATION CONTROL",
        description:
          "Centralized control for brands with multiple branches. Track location-wise ratings and sentiment from a single dashboard.",
        metricLabel: "SENTIMENT SCORE",
        metricValue: "94%",
      },
      {
        overline: "SECURITY MODEL",
        title: "ACCESS HIERARCHY.",
        description:
          "Structured role-based access for global admins, brand managers, and location-level advisors.",
        items: [
          { label: "Admin", sub: "SYSTEM GOVERNANCE", icon: "shield" },
          { label: "Manager", sub: "BRAND PRESTIGE", icon: "star" },
          { label: "Advisor", sub: "BRANCH OPERATIONS", icon: "gauge" },
        ],
      },
    ],
    vision: {
      quote:
        "\"REVIO IS THE CENTRALIZED ECOSYSTEM FOR THE MODERN REPUTATION-DRIVEN BUSINESS.\"",
      subtitle: "CUSTOMER ADVOCACY",
      description:
        "Improve customer satisfaction while automating the repetitive overhead of review management.",
      pills: ["AI-First Responses", "Multi-Site Sync"],
    },
  },
];
