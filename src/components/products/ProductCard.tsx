import Link from "next/link";
import { Product } from "@/types/products";
import MovingBorderCaterpillar from "./MovingBorderCaterpillar";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // ──────────────────────────────────────────────────────────
  // 1. FIRST CARD: Cynbit Studio (Green Moving Border Glow)
  // ──────────────────────────────────────────────────────────
  if (product.id === "cynbit-studio") {
    return (
      <article className="relative w-full max-w-7xl lg:max-w-[1340px] mx-auto rounded-3xl p-[2px] overflow-hidden bg-gray-200/90 shadow-xs">
        {/* Moving Green Caterpillar Glow along the border */}
        <MovingBorderCaterpillar color="green" />

        {/* Inner White Card Surface */}
        <div className="relative z-10 w-full h-full rounded-[22px] bg-white text-stone-900 p-7 sm:p-9 md:p-10 lg:p-12 flex flex-col justify-between overflow-hidden">
          {/* Top Section */}
          <div className="relative pb-8 border-b border-gray-100">
            {/* Massive Exceeding Block Heading on Right (Top of CYNBIT clipped, Right of STUDIO 'O' clipped) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-8 sm:-top-12 md:-top-16 lg:-top-20 -right-6 sm:-right-8 md:-right-12 lg:-right-14 select-none text-right z-0"
            >
              <div
                className="font-black uppercase tracking-[-0.04em] leading-[0.8] text-right font-sans text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9.5rem]"
                style={{
                  color: "rgba(16, 185, 129, 0.16)",
                }}
              >
                CYNBIT
                <br />
                STUDIO
              </div>
            </div>

            {/* Left Content */}
            <div className="relative z-10 max-w-xl">
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#047857] block">
                AI-POWERED CAREER GROWTH LAB (01)
              </span>

              <h3 className="sr-only">Cynbit Studio</h3>

              <p className="text-xl sm:text-2xl font-bold text-[#047857] mt-2.5 tracking-tight">
                Not just another coding platform.
              </p>

              <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-3 max-w-lg">
                Cynbit Studio helps students and developers move from learning to employability through adaptive coding paths, AI-evaluated missions, and institutional-grade career tools.
              </p>

              {/* Action CTA */}
              <div className="mt-5">
                <Link
                  href={product.ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-stone-900 pb-1 border-b border-stone-800 hover:border-black transition-all group"
                >
                  <span>START BUILDING LEGACY</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>

        {/* Middle Section: Two Columns */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-8 border-b border-gray-100">
          {/* Left Column (The Skill Engine & 2x2 Feature Matrix) - 7 cols */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#047857] block">
                THE SKILL ENGINE
              </span>
              <h4 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase text-stone-950 mt-1.5 tracking-tight">
                Adaptive Learning & AI Evaluation
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2.5 max-w-md">
                Every user gets a personalized journey. Identify your level with a placement assessment, follow structured paths, and receive real-time AI feedback on your code quality.
              </p>
            </div>

            {/* 2x2 Grid of Sub-Features */}
            <div className="mt-8 pt-4">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pb-4 border-b border-gray-100">
                <div>
                  <h6 className="text-sm font-semibold text-stone-900">Placement Assessment</h6>
                  <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                    SKIP WHAT YOU KNOW
                  </span>
                </div>
                <div>
                  <h6 className="text-sm font-semibold text-stone-900">AI Coding Missions</h6>
                  <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                    ADAPTIVE CHALLENGES
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4">
                <div>
                  <h6 className="text-sm font-semibold text-stone-900">AI Code Evaluation</h6>
                  <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                    QUALITY FEEDBACK
                  </span>
                </div>
                <div>
                  <h6 className="text-sm font-semibold text-stone-900">AI Mentor Support</h6>
                  <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                    HINTS & GUIDANCE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Career Prep Ecosystem & Skill Radar) - 5 cols */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Top: Career Prep Ecosystem with 4 Pills */}
            <div>
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#047857] block">
                BUILT FOR EMPLOYABILITY
              </span>
              <h4 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase text-stone-950 mt-1.5 tracking-tight">
                Career Prep Ecosystem.
              </h4>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <span className="rounded-full px-3.5 py-1.5 bg-gray-50 border border-gray-200 text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-stone-900 text-center">
                  AI MOCK INTERVIEWS
                </span>
                <span className="rounded-full px-3.5 py-1.5 bg-gray-50 border border-gray-200 text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-stone-900 text-center">
                  AI RESUME ENGINE
                </span>
                <span className="rounded-full px-3.5 py-1.5 bg-gray-50 border border-gray-200 text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-stone-900 text-center">
                  JOB MATCHER ANALYSIS
                </span>
                <span className="rounded-full px-3.5 py-1.5 bg-gray-50 border border-gray-200 text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-stone-900 text-center">
                  LEGACY PROFILES
                </span>
              </div>
            </div>

            {/* Bottom: Skill Radar Card with Pentagon Chart */}
            <div className="rounded-2xl bg-gray-50 border border-gray-200/80 p-5 relative shadow-2xs">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#047857] font-bold block">
                    VERIFIED PROOF
                  </span>
                  <h5 className="text-xl sm:text-2xl font-black uppercase text-stone-950 mt-1 tracking-tight">
                    Skill Radar.
                  </h5>
                </div>

                {/* Radar Pentagon Graphic */}
                <svg
                  className="w-14 h-14 text-[#047857] shrink-0"
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <polygon
                    points="50,5 95,38 77,90 23,90 5,38"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    opacity="0.35"
                  />
                  <polygon
                    points="50,22 82,45 69,82 31,82 18,45"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    opacity="0.55"
                  />
                  <polygon
                    points="50,15 86,40 73,85 27,85 12,40"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="currentColor"
                    fillOpacity="0.2"
                  />
                </svg>
              </div>

              <p className="text-xs text-stone-600 mt-2 max-w-[280px] leading-relaxed">
                Track technical growth across logic and execution. XP and certificates turn effort into visible proof.
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="rounded-full px-3.5 py-1 bg-gray-100 border border-gray-200 text-[10px] font-mono font-medium tracking-wider text-stone-900">
                  GAMIFIED PROGRESS
                </span>
                <span className="rounded-full px-3.5 py-1 bg-gray-100 border border-gray-200 text-[10px] font-mono font-medium tracking-wider text-stone-900">
                  CERTIFICATES (B/I/A)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Quote */}
        <div className="mt-8 pt-2">
          <blockquote className="font-editorial-serif italic text-2xl sm:text-3xl md:text-4xl text-stone-950 leading-snug tracking-tight">
            “What if your coding platform knew where you stand, challenged you at the right level, and helped you present yourself to companies?”
          </blockquote>
          <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-500 mt-3 block">
            THE STUDIO VISION
          </span>
        </div>

        {/* 6 USPs Grid for Cynbit Studio */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-[#047857] uppercase tracking-wider block">
                USP 01
              </span>
              <h6 className="text-xs font-bold text-stone-900 mt-1 leading-snug uppercase">
                ONE PLATFORM ECOSYSTEM
              </h6>
              <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                Connects learning, proof of skill, and career documents in one place.
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold text-[#047857] uppercase tracking-wider block">
                USP 02
              </span>
              <h6 className="text-xs font-bold text-stone-900 mt-1 leading-snug uppercase">
                ADAPTIVE SKILL JOURNEY
              </h6>
              <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                Placement tests personalize your path from day one.
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold text-[#047857] uppercase tracking-wider block">
                USP 03
              </span>
              <h6 className="text-xs font-bold text-stone-900 mt-1 leading-snug uppercase">
                AI QUALITY EVALUATION
              </h6>
              <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                Feedback on code quality instead of just simple output matching.
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold text-[#047857] uppercase tracking-wider block">
                USP 04
              </span>
              <h6 className="text-xs font-bold text-stone-900 mt-1 leading-snug uppercase">
                VISIBLE PROGRESS PROOF
              </h6>
              <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                XP and certificates turn invisible effort into verified career proof.
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold text-[#047857] uppercase tracking-wider block">
                USP 05
              </span>
              <h6 className="text-xs font-bold text-stone-900 mt-1 leading-snug uppercase">
                EMPLOYABILITY BUILT-IN
              </h6>
              <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                Resume generation and job matching make this more than just a learning app.
              </p>
            </div>

            <div>
              <span className="text-[10px] font-mono font-bold text-[#047857] uppercase tracking-wider block">
                USP 06
              </span>
              <h6 className="text-xs font-bold text-stone-900 mt-1 leading-snug uppercase">
                AI CAREER COMPANION
              </h6>
              <p className="text-[11px] text-stone-600 mt-1.5 leading-relaxed">
                Mentor, evaluator, and interviewer integrated into one experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

// ──────────────────────────────────────────────────────────
// 2. SECOND CARD: TenantEase (Blue Moving Border Glow)
// ──────────────────────────────────────────────────────────
if (product.id === "tenantease") {
  return (
    <article className="relative w-full max-w-7xl lg:max-w-[1340px] mx-auto rounded-3xl p-[2px] overflow-hidden bg-gray-200/90 shadow-xs">
      {/* Moving Blue Caterpillar Glow along the border */}
      <MovingBorderCaterpillar color="blue" />

      {/* Inner White Card Surface */}
      <div className="relative z-10 w-full h-full rounded-[22px] bg-white text-stone-900 p-7 sm:p-9 md:p-10 lg:p-12 flex flex-col justify-between overflow-hidden">
        {/* Top Section */}
        <div className="relative pb-8 border-b border-gray-100">
          {/* Massive Exceeding Block Heading on Right (Top clipped, Right of EASE clipped) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 sm:-top-12 md:-top-16 lg:-top-20 -right-6 sm:-right-8 md:-right-12 lg:-right-14 select-none text-right z-0"
          >
            <div
              className="font-black uppercase tracking-[-0.04em] leading-[0.8] text-right font-sans text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9.5rem]"
              style={{
                color: "rgba(2, 132, 199, 0.16)",
              }}
            >
              TENANT
              <br />
              EASE
            </div>
          </div>

          {/* Left Content */}
          <div className="relative z-10 max-w-xl">
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#0284c7] block">
              SMART PROPERTY MANAGEMENT (02)
            </span>

            <h3 className="sr-only">TenantEase</h3>

            <p className="text-xl sm:text-2xl font-bold text-[#0284c7] mt-2.5 tracking-tight">
              Smart Property & Tenant Management Platform
            </p>

            <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-3 max-w-lg">
              Replaces manual chaos with a single smart system. Manage properties, track tenants, and automate rent collection in one centralized dashboard.
            </p>

            {/* Action CTA */}
            <div className="mt-5">
              <Link
                href={product.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-stone-900 pb-1 border-b border-stone-800 hover:border-black transition-all group"
              >
                <span>SCHEDULE TOUR</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Middle Section: Two Columns */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-8 border-b border-gray-100">
          {/* Left Column (Financial Control & Metric Card) - 7 cols */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#0284c7] block">
                FINANCIAL CONTROL
              </span>
              <h4 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase text-stone-950 mt-1.5 tracking-tight">
                Rent & Payment Intelligence
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2.5 max-w-md">
                Never miss or forget payments. Track monthly rent, record transactions, and view pending dues with automated system-driven reminders.
              </p>
            </div>

            {/* Metric Box with 5-Bar Visualization */}
            <div className="mt-7 rounded-2xl bg-gray-50 border border-gray-200/80 p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono tracking-wider uppercase text-[#0284c7] font-bold block">
                    PERFORMANCE METRICS
                  </span>
                  <h5 className="text-sm sm:text-base font-semibold text-stone-950 mt-0.5">
                    Collection Efficiency
                  </h5>
                </div>
                <span className="text-xs font-mono font-bold text-[#0284c7]">
                  100% Target
                </span>
              </div>

              {/* 5 Bars graduating up to light cyan */}
              <div className="flex items-end gap-2.5 sm:gap-3.5 h-14 mt-5">
                <div className="w-full rounded-xs bg-gray-200 h-[18%]" />
                <div className="w-full rounded-xs bg-[#90b8cf] h-[35%]" />
                <div className="w-full rounded-xs bg-[#5ea1c7] h-[52%]" />
                <div className="w-full rounded-xs bg-[#2e88bf] h-[72%]" />
                <div className="w-full rounded-xs bg-[#0284c7] h-full shadow-xs" />
              </div>
            </div>

            {/* Sub-Features below Metric Card */}
            <div className="grid grid-cols-2 gap-4 mt-6 pt-1">
              <div>
                <h6 className="text-sm font-semibold text-stone-900">Auto Reminders</h6>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                  SYSTEM-DRIVEN CHASING
                </span>
              </div>
              <div>
                <h6 className="text-sm font-semibold text-stone-900">Payment Audit</h6>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                  FULL DIGITAL HISTORY
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (Modules with Divider) - 5 cols */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Unit Tracking */}
            <div>
              <h4 className="text-xl sm:text-2xl font-black uppercase text-stone-950 tracking-tight">
                Unit Tracking
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2">
                Add buildings and rooms. Track availability instantly. No more confusion about vacancy status.
              </p>
            </div>

            <div className="border-b border-gray-100 my-7" />

            {/* Tenant Profiles */}
            <div>
              <h4 className="text-xl sm:text-2xl font-black uppercase text-stone-950 tracking-tight">
                Tenant Profiles
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2">
                Structured digital profiles with ID verification, contacts, and historical data all in one secure place.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section: Quote */}
        <div className="mt-8 pt-2">
          <blockquote className="font-editorial-serif italic text-2xl sm:text-3xl md:text-4xl text-stone-950 leading-snug tracking-tight">
            “Run your property business without the chaos of notebooks and scattered chats.”
          </blockquote>
          <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-500 mt-3 block">
            ARCHITECTURAL SIMPLICITY
          </span>
        </div>
      </div>
    </article>
  );
}

// ──────────────────────────────────────────────────────────
// 3. THIRD CARD: Revio (Purple Moving Border Glow)
// ──────────────────────────────────────────────────────────
return (
  <article className="relative w-full max-w-7xl lg:max-w-[1340px] mx-auto rounded-3xl p-[2px] overflow-hidden bg-gray-200/90 shadow-xs">
    {/* Moving Purple Caterpillar Glow along the border */}
    <MovingBorderCaterpillar color="purple" />

    {/* Inner White Card Surface */}
    <div className="relative z-10 w-full h-full rounded-[22px] bg-white text-stone-900 p-7 sm:p-9 md:p-10 lg:p-12 flex flex-col justify-between overflow-hidden">
      {/* Top Section */}
      <div className="relative pb-8 border-b border-gray-100">
        {/* Massive Exceeding Block Heading on Right (Top clipped, Right of REVIO 'O' clipped) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 sm:-top-12 md:-top-16 lg:-top-20 -right-6 sm:-right-8 md:-right-12 lg:-right-14 select-none text-right z-0"
        >
          <div
            className="font-black uppercase tracking-[-0.04em] leading-[0.78] text-right font-sans text-7xl sm:text-8xl md:text-9xl lg:text-[9.5rem] xl:text-[11.5rem]"
            style={{
              color: "rgba(124, 58, 237, 0.16)",
            }}
          >
            REVIO
          </div>
        </div>

        {/* Left Content */}
        <div className="relative z-10 max-w-xl">
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#7c3aed] block">
            AI REPUTATION & SENTIMENT HUB (03)
          </span>

          <h3 className="sr-only">Revio</h3>

          <p className="text-xl sm:text-2xl font-bold text-[#7c3aed] mt-2.5 tracking-tight">
            The Definitive Review Management System
          </p>

          <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-3 max-w-lg">
            Revio is an AI-first reputation engine built to automate customer feedback management, sync reviews across platforms, and protect brand prestige through intelligent sentiment analysis.
          </p>

          {/* Action CTA */}
          <div className="mt-5">
            <Link
              href={product.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-stone-900 pb-1 border-b border-stone-800 hover:border-black transition-all group"
            >
              <span>AUDIT REPUTATION ARCHITECTURE</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Middle Section: Two Columns */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 pb-8 border-b border-gray-100">
        {/* Left Column (Reputation Management & 2x2 Feature Grid) - 7 cols */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#7c3aed] block">
              REPUTATION MANAGEMENT
            </span>
            <h4 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase text-stone-950 mt-1.5 tracking-tight">
              AI-Driven Review Sync
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2.5 max-w-md">
              Monitor positive and negative feedback across Google, social media, and industry sites. Deploy AI-generated, professional responses to every review automatically.
            </p>
          </div>

          {/* 2x2 Feature Grid */}
          <div className="mt-8 pt-4">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 pb-4 border-b border-gray-100">
              <div>
                <h6 className="text-sm font-semibold text-stone-900">Cross-Platform Sync</h6>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                  MULTI-CHANNEL REVIEWS
                </span>
              </div>
              <div>
                <h6 className="text-sm font-semibold text-stone-900">AI Response Engine</h6>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                  AUTOMATED BRAND REPLIES
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4">
              <div>
                <h6 className="text-sm font-semibold text-stone-900">Sentiment Intelligence</h6>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                  EMOTION & INTENT PARSING
                </span>
              </div>
              <div>
                <h6 className="text-sm font-semibold text-stone-900">Crisis Detection</h6>
                <span className="text-[10px] font-mono tracking-wider text-stone-500 uppercase mt-0.5 block">
                  EARLY WARNING ALERTS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Distributed Operations & Security Model) - 5 cols */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-7">
          {/* Top: Distributed Operations & 94% Metric */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#7c3aed]">
                DISTRIBUTED OPERATIONS
              </span>
              <span className="text-2xl sm:text-3xl font-black text-stone-950">
                94%
              </span>
            </div>

            <h4 className="text-xl sm:text-2xl font-black uppercase text-stone-950 mt-1 tracking-tight">
              Multi-Location Control
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2">
              Centralized control for brands with multiple branches. Track location-wise ratings and sentiment from a single dashboard.
            </p>

            {/* Progress Bar */}
            <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mt-4">
              <div className="bg-[#7c3aed] h-full w-[94%] rounded-full shadow-xs" />
            </div>
          </div>

          {/* Bottom: Security Model & Access Hierarchy */}
          <div>
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.16em] uppercase text-[#7c3aed] block">
              SECURITY MODEL
            </span>
            <h4 className="text-xl sm:text-2xl font-black uppercase text-stone-950 mt-1 tracking-tight">
              Access Hierarchy.
            </h4>
            <p className="text-xs sm:text-sm text-stone-600 font-normal leading-relaxed mt-2">
              Structured role-based access for global admins, brand managers, and location-level advisors.
            </p>

            {/* 3-Box Role Grid */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-4 rounded-xl bg-gray-50 border border-gray-200/80 p-3.5 sm:p-4 text-center">
              <div>
                <span className="block text-sm font-semibold text-stone-900">Admin</span>
                <span className="block text-[9px] font-mono tracking-wider text-stone-500 uppercase mt-0.5">
                  GOV
                </span>
              </div>
              <div>
                <span className="block text-sm font-semibold text-stone-900">Manager</span>
                <span className="block text-[9px] font-mono tracking-wider text-stone-500 uppercase mt-0.5">
                  PRESTIGE
                </span>
              </div>
              <div>
                <span className="block text-sm font-semibold text-stone-900">Advisor</span>
                <span className="block text-[9px] font-mono tracking-wider text-stone-500 uppercase mt-0.5">
                  BRANCH
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Quote with 2 Pills on Right */}
      <div className="mt-8 pt-2 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <blockquote className="font-editorial-serif italic text-2xl sm:text-3xl md:text-4xl text-stone-950 leading-snug tracking-tight max-w-2xl">
            “Revio is the centralized ecosystem for the modern reputation-driven business.”
          </blockquote>
          <span className="text-[10px] sm:text-xs font-mono font-bold tracking-[0.2em] uppercase text-stone-500 mt-3 block">
            CUSTOMER ADVOCACY
          </span>
        </div>

        {/* 2 Pill Badges */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="rounded-full px-4 py-1.5 bg-gray-50 border border-gray-200 text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-stone-900">
            AI-FIRST RESPONSES
          </span>
          <span className="rounded-full px-4 py-1.5 bg-gray-50 border border-gray-200 text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-stone-900">
            MULTI-SITE SYNC
          </span>
        </div>
      </div>
    </div>
  </article>
);
}
