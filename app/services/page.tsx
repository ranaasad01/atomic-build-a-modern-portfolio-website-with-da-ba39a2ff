"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Code, Layout, Terminal, Activity, CheckCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    id: "ui-engineering",
    icon: Layout,
    title: "UI Engineering",
    description:
      "Pixel-perfect, accessible interfaces built with React, Next.js, and Tailwind CSS. Every component ships with full keyboard navigation, ARIA labels, and responsive behavior across all breakpoints.",
    features: [
      "React & Next.js",
      "Tailwind CSS & CSS-in-JS",
      "Framer Motion animations",
      "Accessibility (WCAG 2.1 AA)",
      "Storybook documentation",
    ],
    color: "from-violet-500/20 to-purple-500/10",
    iconColor: "text-violet-400",
    iconBg: "bg-violet-500/10",
  },
  {
    id: "backend-systems",
    icon: Terminal,
    title: "Backend Systems",
    description:
      "Scalable, maintainable APIs and data pipelines. From REST to GraphQL, PostgreSQL to Redis — I design systems that handle growth gracefully and fail safely.",
    features: [
      "Node.js & Express",
      "PostgreSQL & Redis",
      "GraphQL & REST APIs",
      "AWS & Vercel deployment",
      "CI/CD pipelines",
    ],
    color: "from-indigo-500/20 to-blue-500/10",
    iconColor: "text-indigo-400",
    iconBg: "bg-indigo-500/10",
  },
  {
    id: "design-systems",
    icon: Code,
    title: "Design Systems",
    description:
      "Token-based component libraries that keep product teams aligned and ship velocity high. I build the foundation so your team can move fast without breaking things.",
    features: [
      "Design token architecture",
      "Component library (60+ components)",
      "Figma to Code sync",
      "Multi-theme support",
      "Version-controlled releases",
    ],
    color: "from-emerald-500/20 to-teal-500/10",
    iconColor: "text-emerald-400",
    iconBg: "bg-emerald-500/10",
  },
  {
    id: "performance-audits",
    icon: Activity,
    title: "Performance Audits",
    description:
      "Deep-dive profiling of Core Web Vitals, bundle size, and runtime bottlenecks. You get a prioritized remediation roadmap with estimated impact for each fix.",
    features: [
      "Core Web Vitals analysis",
      "Bundle size optimization",
      "Database query profiling",
      "Lighthouse CI integration",
      "Written remediation report",
    ],
    color: "from-amber-500/20 to-orange-500/10",
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/10",
  },
];

const PRICING = [
  {
    id: "project",
    name: "Project",
    price: "From $8K",
    period: "per project",
    description:
      "Best for well-defined, scoped projects with clear deliverables and timelines.",
    features: [
      "Fixed scope & timeline",
      "Weekly progress updates",
      "Source code handoff",
      "30-day post-launch support",
      "Up to 3 revision rounds",
    ],
    cta: "Start a Project",
    popular: false,
  },
  {
    id: "retainer",
    name: "Retainer",
    price: "$6K",
    period: "per month",
    description:
      "Ongoing partnership for teams that need a senior engineer on-call and shipping continuously.",
    features: [
      "40 hours/month dedicated",
      "Priority response (< 4 hrs)",
      "Unlimited revision cycles",
      "Monthly strategy call",
      "Access to full stack",
    ],
    cta: "Book a Call",
    popular: true,
  },
  {
    id: "consulting",
    name: "Consulting",
    price: "$250",
    period: "per hour",
    description:
      "Expert guidance for teams that need architectural review, code audits, or technical strategy.",
    features: [
      "Architecture review",
      "Code & performance audit",
      "Team workshops",
      "Written recommendations",
      "Follow-up Q&A session",
    ],
    cta: "Schedule a Session",
    popular: false,
  },
];

const PROCESS_STEPS = [
  {
    id: "step-01",
    step: "01",
    title: "Discovery Call",
    description:
      "We spend 30 minutes understanding your goals, constraints, and timeline. No sales pitch — just honest conversation.",
  },
  {
    id: "step-02",
    step: "02",
    title: "Proposal & Scope",
    description:
      "I send a detailed proposal within 48 hours: scope, timeline, deliverables, and pricing. No surprises.",
  },
  {
    id: "step-03",
    step: "03",
    title: "Build & Iterate",
    description:
      "Weekly check-ins, async updates, and a shared project board. You always know exactly where things stand.",
  },
  {
    id: "step-04",
    step: "04",
    title: "Launch & Support",
    description:
      "Smooth handoff with documentation, source code, and 30 days of post-launch support included.",
  },
];

const FAQS = [
  {
    id: "faq-1",
    question: "Do you work with startups or enterprise clients?",
    answer:
      "Both. About 60% of my work is with early-stage startups, 40% with growth-stage and enterprise teams. The engagement model adapts to your context.",
  },
  {
    id: "faq-2",
    question: "What's your typical project timeline?",
    answer:
      "Most projects run 6 to 12 weeks. Retainer engagements are ongoing. I'll give you a realistic estimate in the proposal — I'd rather under-promise and over-deliver.",
  },
  {
    id: "faq-3",
    question: "Do you work with a team or solo?",
    answer:
      "Primarily solo, but I have a trusted network of designers and engineers I can bring in for larger projects. You always have a single point of contact.",
  },
  {
    id: "faq-4",
    question: "What if I need changes after launch?",
    answer:
      "All project engagements include 30 days of post-launch support. After that, we can move to a retainer or hourly arrangement — whatever fits your needs.",
  },
  {
    id: "faq-5",
    question: "Can I see examples of your work?",
    answer:
      "Absolutely. Head to the Projects page for case studies and live demos. I'm also happy to share relevant work samples on a discovery call.",
  },
];

// ─── FAQ Accordion Item ───────────────────────────────────────────────────────

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-[var(--border)] rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-[var(--surface)] hover:bg-white/[0.03] transition-colors duration-200 group"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--primary)] transition-colors duration-200">
          {question}
        </span>
        <ChevronDown
          size={18}
          className={`text-[var(--muted)] flex-shrink-0 ml-4 transition-transform duration-300 ${
            open ? "rotate-180 text-[var(--primary)]" : ""
          }`}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <p className="px-6 py-5 text-sm text-[var(--muted)] leading-relaxed border-t border-[var(--border)] bg-[var(--surface)]">
          {answer}
        </p>
      </motion.div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-20">
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[var(--primary)]/[0.07] blur-[140px]" />
          <div className="absolute top-20 right-0 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/[0.05] blur-[100px]" />
          <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[var(--primary)]/[0.04] blur-[80px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-6">
                Services
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-6xl md:text-8xl font-bold tracking-tight text-[var(--foreground)] mb-6"
            >
              What I{" "}
              <span className="gradient-text">Do</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="max-w-2xl text-base md:text-lg text-[var(--muted)] leading-relaxed mb-10"
            >
              End-to-end product engineering — from pixel-perfect interfaces to
              resilient backend systems. I partner with founders and product teams
              to ship software that scales.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_32px_rgba(168,85,247,0.5)] transition-all duration-300 hover:scale-[1.02]"
              >
                Start a Project
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-transparent px-7 py-3.5 text-sm font-semibold text-[var(--foreground)] hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-all duration-300"
              >
                View My Work
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. SERVICES GRID ────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3">
              Core Offerings
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
              Built for real products
            </h2>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Four disciplines, one engineer. I cover the full product surface so
              you don't have to coordinate across multiple vendors.
            </p>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  variants={scaleIn}
                  className="card-surface rounded-2xl p-8 relative overflow-hidden group hover:border-[var(--primary)]/30 transition-all duration-300"
                >
                  {/* Gradient overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-60 pointer-events-none`}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${service.iconBg} ${service.iconColor} mb-6`}
                    >
                      <Icon size={22} />
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-3">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Feature checklist */}
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-sm text-[var(--foreground)]/80"
                        >
                          <CheckCircle
                            size={14}
                            className={`flex-shrink-0 ${service.iconColor}`}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── 3. ENGAGEMENT MODELS / PRICING ──────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3">
              Pricing
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
              Engagement Models
            </h2>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              Flexible structures designed to fit your stage, budget, and working
              style. All engagements include clear communication and no hidden fees.
            </p>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {PRICING.map((tier) => (
              <motion.div
                key={tier.id}
                variants={fadeInUp}
                className={`card-surface rounded-2xl p-8 flex flex-col relative overflow-hidden transition-all duration-300 ${
                  tier.popular
                    ? "border-[var(--primary)]/60 shadow-[0_0_32px_rgba(168,85,247,0.15)] scale-[1.02]"
                    : "hover:border-[var(--primary)]/20"
                }`}
              >
                {tier.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)] mb-2">
                    {tier.name}
                  </p>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="font-heading text-4xl font-bold text-[var(--foreground)]">
                      {tier.price}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)]">{tier.period}</p>
                </div>

                <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                  {tier.description}
                </p>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 text-sm text-[var(--foreground)]/80"
                    >
                      <CheckCircle
                        size={14}
                        className="flex-shrink-0 text-[var(--primary)]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                    tier.popular
                      ? "bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] text-white shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_28px_rgba(168,85,247,0.45)] hover:scale-[1.02]"
                      : "border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]/50 hover:text-[var(--primary)]"
                  }`}
                >
                  {tier.cta}
                  <ArrowRight size={15} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 4. PROCESS ──────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3">
              Process
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
              How We Work Together
            </h2>
            <p className="text-[var(--muted)] max-w-xl mx-auto">
              A straightforward, transparent process designed to keep you informed
              and in control at every stage.
            </p>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.id}
                variants={fadeInUp}
                className="card-surface rounded-2xl p-6 relative group hover:border-[var(--primary)]/20 transition-all duration-300"
              >
                {/* Connector line (desktop) */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-[var(--border)] z-10" />
                )}

                <span className="font-heading text-5xl font-bold text-[var(--primary)]/20 group-hover:text-[var(--primary)]/30 transition-colors duration-300 block mb-4">
                  {step.step}
                </span>
                <h3 className="font-heading text-xl font-bold text-[var(--foreground)] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 5. FAQ ──────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)] mb-3">
              FAQ
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[var(--foreground)] mb-4">
              Common Questions
            </h2>
            <p className="text-[var(--muted)]">
              Straight answers to the questions I hear most often.
            </p>
          </Reveal>

          <Reveal>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <FaqItem
                  key={faq.id}
                  question={faq.question}
                  answer={faq.answer}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 6. CTA BANNER ───────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="bg-gradient-to-r from-[var(--primary)]/20 to-[var(--accent)]/20 border border-[var(--primary)]/30 rounded-3xl px-8 py-16 md:py-20 text-center relative overflow-hidden">
              {/* Subtle glow */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-1/2 left-1/2 h-[400px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--primary)]/[0.08] blur-[100px]" />
              </div>

              <div className="relative z-10">
                <h2 className="font-heading text-4xl md:text-6xl font-bold text-[var(--foreground)] mb-4">
                  Ready to Build Something{" "}
                  <span className="gradient-text">Great?</span>
                </h2>
                <p className="text-[var(--muted)] max-w-xl mx-auto mb-10 leading-relaxed">
                  Whether you have a fully scoped project or just an idea on a
                  napkin, I'd love to hear about it. Let's figure out if we're a
                  good fit.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] px-8 py-4 text-sm font-semibold text-white shadow-[0_0_28px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.55)] transition-all duration-300 hover:scale-[1.03]"
                >
                  Get in Touch
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
