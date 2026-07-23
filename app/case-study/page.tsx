"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Clock, Users, TrendingUp, Zap, CheckCircle, ArrowRight } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Research",
    description:
      "Conducted 24 user interviews across 8 SaaS companies. Mapped existing workflows, identified the top 5 pain points, and defined success metrics with stakeholders.",
  },
  {
    step: "02",
    title: "Architecture Design",
    description:
      "Designed a micro-frontend architecture with a shared component library. Chose Next.js, Supabase, and Recharts as the core stack after evaluating 12 alternatives.",
  },
  {
    step: "03",
    title: "Iterative Build",
    description:
      "Shipped in 6-week sprints with weekly demos to beta users. Maintained a 94% test coverage throughout. Introduced feature flags for safe progressive rollouts.",
  },
  {
    step: "04",
    title: "Performance Optimization",
    description:
      "Reduced initial bundle size by 48% through code splitting and lazy loading. Achieved sub-200ms TTFB globally using Vercel Edge Network and aggressive caching.",
  },
  {
    step: "05",
    title: "Launch & Scale",
    description:
      "Launched to 500 beta users, scaled to 2M MAU in 14 months. Implemented auto-scaling infrastructure that handled 10x traffic spikes without downtime.",
  },
];

const STATS = [
  { value: "2M+", label: "Monthly Active Users" },
  { value: "14mo", label: "Time to Launch" },
  { value: "60%", label: "Faster Deployments" },
  { value: "4.8★", label: "App Store Rating" },
];

const OUTCOMES = [
  {
    metric: "2M+",
    label: "Monthly Active Users",
    description:
      "Grew from 0 to 2M MAU in 14 months through word-of-mouth and a Product Hunt launch that hit #1 of the day.",
    color: "text-[var(--primary)]",
  },
  {
    metric: "60%",
    label: "Faster Deployments",
    description:
      "The micro-frontend architecture and CI/CD pipeline cut deployment time from 45 minutes to under 18 minutes.",
    color: "text-[var(--accent)]",
  },
  {
    metric: "$4.2M",
    label: "ARR at 18 Months",
    description:
      "Achieved $4.2M ARR with a 94% gross retention rate, validating the product-market fit hypothesis from day one.",
    color: "text-emerald-400",
  },
];

const META_CHIPS = [
  { icon: Users, label: "Role: Lead Engineer" },
  { icon: Clock, label: "Timeline: 14 months" },
  { icon: Zap, label: "Team: 5 engineers" },
];

export default function CaseStudyPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── 1. FULL-WIDTH HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[70vh] flex flex-col justify-end overflow-hidden">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80"
          alt="Pulse Analytics dashboard"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Gradient fade at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-black/20 to-transparent" />

        {/* Back link */}
        <div className="absolute top-24 left-0 right-0 z-10">
          <div className="max-w-6xl mx-auto px-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors duration-200 group"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform duration-200"
              />
              Back to Projects
            </Link>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-20 pt-40">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-[var(--primary)]/20 text-[var(--primary)] border border-[var(--primary)]/30">
                Case Study — 2024
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-6xl md:text-8xl font-bold gradient-text mb-4 leading-tight"
            >
              Pulse Analytics
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl"
            >
              From zero to 2M monthly active users in 14 months
            </motion.p>

            {/* Meta chips */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
              {META_CHIPS.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white/10 backdrop-blur-sm border border-white/20 text-white/90"
                >
                  <chip.icon size={14} className="text-[var(--primary)]" />
                  {chip.label}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. PROJECT OVERVIEW ────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left: prose */}
            <Reveal>
              <div className="space-y-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
                  The Challenge
                </span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)] leading-tight">
                  A fragmented data landscape
                </h2>
                <p className="text-[var(--muted)] leading-relaxed">
                  SaaS teams were drowning in disconnected analytics tools. Every department had its
                  own dashboard, its own definitions, and its own source of truth — which meant no
                  single source of truth at all. Decisions were slow, debates were endless, and
                  trust in data had eroded.
                </p>
                <p className="text-[var(--muted)] leading-relaxed">
                  Engineers were spending nearly 30% of their time building custom reporting
                  pipelines for stakeholders instead of shipping product. The opportunity cost was
                  staggering — and the problem was only getting worse as the company scaled.
                </p>
                <p className="text-[var(--muted)] leading-relaxed">
                  Pulse Analytics was born from a simple conviction: every team deserves a single,
                  beautiful, real-time view of what matters. We set out to build the analytics layer
                  that SaaS companies actually want to use — not the one they're forced to tolerate.
                </p>
              </div>
            </Reveal>

            {/* Right: stat cards */}
            <Reveal delay={0.15}>
              <div className="grid grid-cols-2 gap-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="card-surface rounded-2xl p-6 flex flex-col gap-2 hover:border-[var(--primary)]/40 transition-colors duration-300"
                  >
                    <span className="font-heading text-4xl font-bold gradient-text">
                      {stat.value}
                    </span>
                    <span className="text-sm text-[var(--muted)] leading-snug">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 3. PROCESS SECTION ─────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3 block">
              Process
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)]">
              How We Built It
            </h2>
          </Reveal>

          {/* Desktop stepper */}
          <div className="hidden md:block">
            <div className="relative">
              {/* Connecting line */}
              <div className="absolute top-8 left-8 right-8 h-px bg-gradient-to-r from-[var(--primary)]/40 via-[var(--accent)]/40 to-transparent" />

              <div className="grid grid-cols-5 gap-6">
                {PROCESS_STEPS.map((step, index) => (
                  <Reveal key={step.step} delay={index * 0.1}>
                    <div className="relative flex flex-col gap-4 pt-2">
                      {/* Step badge */}
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                        <span className="font-heading text-xl font-bold text-white">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-[var(--foreground)] leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile vertical list */}
          <div className="md:hidden space-y-8">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.08}>
                <div className="flex gap-5">
                  {/* Badge + line */}
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center flex-shrink-0">
                      <span className="font-heading text-base font-bold text-white">
                        {step.step}
                      </span>
                    </div>
                    {index < PROCESS_STEPS.length - 1 && (
                      <div className="w-px flex-1 mt-3 bg-gradient-to-b from-[var(--primary)]/40 to-transparent" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="pb-6">
                    <h3 className="text-base font-semibold text-[var(--foreground)] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. VISUAL SHOWCASE ─────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3 block">
              Visual Showcase
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)]">
              The Product in Action
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Screenshot 1 */}
            <Reveal delay={0.05}>
              <div className="card-surface rounded-2xl overflow-hidden group">
                <div className="overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
                    alt="Real-time metrics dashboard"
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-[var(--muted)] flex items-center gap-2">
                    <CheckCircle size={14} className="text-[var(--primary)]" />
                    Real-time metrics dashboard
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Screenshot 2 */}
            <Reveal delay={0.12}>
              <div className="card-surface rounded-2xl overflow-hidden group">
                <div className="overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                    alt="User behavior funnel analysis"
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-[var(--muted)] flex items-center gap-2">
                    <CheckCircle size={14} className="text-[var(--accent)]" />
                    User behavior funnel analysis
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 5. OUTCOMES SECTION ────────────────────────────────────────── */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface)] via-[var(--background)] to-[var(--surface)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary)]/5 via-transparent to-[var(--accent)]/5" />
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[var(--primary)]/10 blur-[100px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-3 block">
              Impact
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)]">
              The Results
            </h2>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {OUTCOMES.map((outcome) => (
              <motion.div
                key={outcome.label}
                variants={scaleIn}
                className="card-surface rounded-2xl p-8 flex flex-col gap-4 hover:border-[var(--primary)]/40 transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.12)]"
              >
                <span className={`font-heading text-5xl font-bold ${outcome.color}`}>
                  {outcome.metric}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[var(--foreground)] mb-2">
                    {outcome.label}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {outcome.description}
                  </p>
                </div>
                <TrendingUp size={18} className={`${outcome.color} opacity-60 mt-auto`} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 6. NEXT PROJECT CTA ────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-4 block">
              What's Next
            </span>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-[var(--foreground)] mb-4 leading-tight">
              Next Project{" "}
              <span className="gradient-text">→</span>
            </h2>
            <p className="text-[var(--muted)] leading-relaxed mb-10">
              Curious about more of my work? Browse the full project archive or reach out to
              discuss how we can build something great together.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:bg-[var(--accent)] transition-all duration-200 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.4)]"
              >
                View All Projects
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[var(--border)] text-[var(--foreground)] font-semibold text-sm hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-all duration-200"
              >
                Work With Me
                <ExternalLink size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
