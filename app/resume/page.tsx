"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Download, Briefcase, GraduationCap, Code2, Award, MapPin, Mail, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { OWNER_NAME, OWNER_ROLE, OWNER_LOCATION } from "@/lib/data";

// ─── Data ────────────────────────────────────────────────────────────────────

const EXPERIENCES = [
  {
    id: "exp-1",
    date: "2022 — Present",
    title: "Senior Full-Stack Engineer",
    company: "Veritas Labs",
    location: "San Francisco, CA",
    description:
      "Lead a team of five engineers building a real-time analytics platform serving 2M+ monthly active users.",
    bullets: [
      "Architected a micro-frontend system that cut deployment time by 60%",
      "Introduced a design-token pipeline unifying the product visual language across 6 surfaces",
      "Mentored 3 junior engineers; 2 promoted to mid-level within 12 months",
      "Reduced p95 API latency from 800ms to 120ms through query optimization and caching",
    ],
  },
  {
    id: "exp-2",
    date: "2020 — 2022",
    title: "Full-Stack Developer",
    company: "Meridian Digital",
    location: "Remote",
    description:
      "Built and shipped a SaaS invoicing product from zero to 10k paying customers.",
    bullets: [
      "Owned full stack: React frontend, Node/Express API, PostgreSQL schema",
      "Reduced page load times by 45% through code-splitting and edge caching",
      "Integrated Stripe billing, handling $2M+ in annual transaction volume",
      "Wrote 800+ unit and integration tests, achieving 91% code coverage",
    ],
  },
  {
    id: "exp-3",
    date: "2019 — 2020",
    title: "Frontend Engineer",
    company: "Pixel & Co.",
    location: "New York, NY",
    description:
      "Developed interactive marketing sites and campaign microsites for Fortune 500 clients.",
    bullets: [
      "Introduced component-driven development with Storybook, cutting QA cycles in half",
      "Delivered 12 client projects on time and under budget",
      "Built a reusable animation library used across 8 client sites",
    ],
  },
  {
    id: "exp-4",
    date: "2018 — 2019",
    title: "Junior Developer",
    company: "Freelance",
    location: "Remote",
    description:
      "Worked with early-stage startups to build MVPs and landing pages.",
    bullets: [
      "Delivered 6 MVP products in under 3 months each",
      "Established long-term relationships with 3 clients who became retainer customers",
    ],
  },
];

const EDUCATION = [
  {
    id: "edu-1",
    date: "2015 — 2019",
    degree: "B.S. Computer Science",
    institution: "UC Berkeley",
    location: "Berkeley, CA",
    gpa: "3.8 / 4.0",
    honors: "Graduated with Honors",
    notes:
      "Focus: Distributed Systems & Human-Computer Interaction. Senior thesis on adaptive UI rendering for low-bandwidth environments — awarded Best Paper at departmental symposium.",
  },
  {
    id: "edu-2",
    date: "2023",
    degree: "AWS Certified Solutions Architect",
    institution: "Amazon Web Services",
    location: "Online",
    gpa: null,
    honors: "Professional Certification",
    notes:
      "Passed with a score of 892/1000. Covers cloud architecture, security, and cost optimization at scale.",
  },
];

const SKILL_CATEGORIES = [
  {
    id: "sk-1",
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vue.js",
      "Storybook",
      "Radix UI",
    ],
  },
  {
    id: "sk-2",
    category: "Backend",
    items: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "Redis",
      "GraphQL",
      "REST APIs",
      "Prisma",
      "Supabase",
    ],
  },
  {
    id: "sk-3",
    category: "DevOps & Cloud",
    items: [
      "AWS (EC2, S3, Lambda)",
      "Vercel",
      "Docker",
      "GitHub Actions",
      "Terraform",
      "Datadog",
    ],
  },
  {
    id: "sk-4",
    category: "Tools & Methods",
    items: [
      "Figma",
      "Linear",
      "Notion",
      "Agile/Scrum",
      "TDD",
      "System Design",
      "Code Review",
    ],
  },
];

const AWARDS = [
  {
    id: "aw-1",
    title: "Product Hunt — #1 Product of the Day",
    year: "2023",
    description:
      "Pulse Analytics launched to #1 on Product Hunt with 1,200+ upvotes.",
  },
  {
    id: "aw-2",
    title: "Best Paper Award — UC Berkeley CS Symposium",
    year: "2019",
    description:
      "Senior thesis on adaptive UI rendering recognized as best paper in the department.",
  },
  {
    id: "aw-3",
    title: "Open Source Contributor of the Month",
    year: "2022",
    description:
      "Recognized by the Radix UI team for significant contributions to the accessibility layer.",
  },
];

// ─── Section heading component ────────────────────────────────────────────────

function SectionHeading({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
        <Icon size={20} />
      </span>
      <h2 className="font-heading text-3xl md:text-4xl text-[var(--foreground)]">
        {children}
      </h2>
      <div className="flex-1 h-px bg-[var(--border)] ml-2" />
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── 1. HERO ── */}
      <section className="relative overflow-hidden border-b border-[var(--border)] pt-32 pb-12">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 right-0 h-[500px] w-[600px] rounded-full bg-[var(--primary)]/[0.06] blur-[120px]" />
          <div className="absolute bottom-0 left-0 h-[300px] w-[400px] rounded-full bg-[var(--accent)]/[0.05] blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col md:flex-row md:items-start md:justify-between gap-10"
          >
            {/* Left: identity */}
            <div className="flex-1 max-w-xl">
              <motion.p
                variants={fadeInUp}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)] mb-4"
              >
                Resume
              </motion.p>

              <motion.h1
                variants={fadeInUp}
                className="font-heading text-5xl md:text-6xl lg:text-7xl gradient-text leading-tight mb-4"
              >
                {OWNER_NAME}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg md:text-xl text-[var(--muted)] font-medium mb-5"
              >
                {OWNER_ROLE}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-2 text-sm text-[var(--muted)] mb-6"
              >
                <MapPin size={14} className="text-[var(--primary)]" />
                <span>{OWNER_LOCATION}</span>
              </motion.div>

              <motion.p
                variants={fadeInUp}
                className="text-sm text-[var(--muted)] leading-relaxed max-w-md"
              >
                Six years building products at the intersection of design and
                engineering. I care deeply about developer experience, system
                thinking, and shipping work that holds up under real-world
                conditions.
              </motion.p>

              <motion.p
                variants={fadeInUp}
                className="mt-2 text-xs text-[var(--muted)]/60 italic"
              >
                Last updated: January 2025
              </motion.p>
            </div>

            {/* Right: actions */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-col gap-4 md:items-end md:pt-4"
            >
              <a
                href="#"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_32px_rgba(168,85,247,0.5)] transition-all duration-300"
              >
                <Download size={16} />
                Download PDF
              </a>

              <a
                href="https://linkedin.com/in/alexcarter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-[var(--foreground)] border border-[var(--border)] hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-all duration-300"
              >
                <ExternalLink size={16} />
                View LinkedIn
              </a>

              <div className="flex items-center gap-2 text-xs text-[var(--muted)]/60 mt-1">
                <Mail size={12} />
                <span>hello@alexcarter.dev</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. EXPERIENCE ── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading icon={Briefcase}>Experience</SectionHeading>
          </Reveal>

          <div className="space-y-0">
            {EXPERIENCES.map((exp, index) => (
              <Reveal key={exp.id} delay={index * 0.08}>
                <div className="relative flex gap-6 md:gap-10 pb-12 last:pb-0">
                  {/* Timeline spine */}
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-[var(--primary)] ring-4 ring-[var(--primary)]/20 mt-1 shrink-0" />
                    {index < EXPERIENCES.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-[var(--primary)]/40 to-[var(--border)] mt-2" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-2">
                    {/* Date badge */}
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)] rounded-full px-3 py-1 mb-3">
                      <Calendar size={11} />
                      {exp.date}
                    </div>

                    <div className="card-surface rounded-2xl p-6 md:p-8">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-lg font-semibold text-[var(--foreground)]">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[var(--primary)] font-medium text-sm">
                              {exp.company}
                            </span>
                            <ExternalLink
                              size={12}
                              className="text-[var(--muted)]"
                            />
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-[var(--muted)] shrink-0">
                          <MapPin size={11} />
                          {exp.location}
                        </div>
                      </div>

                      <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, bi) => (
                          <li
                            key={bi}
                            className="flex items-start gap-2.5 text-sm text-[var(--muted)]"
                          >
                            <CheckCircle
                              size={14}
                              className="text-[var(--primary)] mt-0.5 shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. EDUCATION ── */}
      <section className="py-20 md:py-28 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading icon={GraduationCap}>Education</SectionHeading>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, index) => (
              <Reveal key={edu.id} delay={index * 0.1}>
                <div className="card-surface rounded-2xl p-6 md:p-8 h-full flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] bg-[var(--accent)]/10 rounded-full px-3 py-1 mb-3">
                        <Calendar size={11} />
                        {edu.date}
                      </div>
                      <h3 className="text-lg font-semibold text-[var(--foreground)]">
                        {edu.degree}
                      </h3>
                      <p className="text-[var(--primary)] font-medium text-sm mt-1">
                        {edu.institution}
                      </p>
                    </div>
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center">
                      <GraduationCap size={22} className="text-[var(--primary)]" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-medium text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)] rounded-full px-3 py-1 flex items-center gap-1.5">
                      <MapPin size={10} />
                      {edu.location}
                    </span>
                    <span className="text-xs font-medium text-[var(--primary)] bg-[var(--primary)]/10 rounded-full px-3 py-1">
                      {edu.honors}
                    </span>
                    {edu.gpa && (
                      <span className="text-xs font-medium text-[var(--muted)] bg-[var(--surface)] border border-[var(--border)] rounded-full px-3 py-1">
                        GPA: {edu.gpa}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {edu.notes}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. SKILLS ── */}
      <section className="py-20 md:py-28 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading icon={Code2}>Skills</SectionHeading>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((cat, index) => (
              <Reveal key={cat.id} delay={index * 0.08}>
                <div className="card-surface rounded-2xl p-6 h-full">
                  <h3 className="font-heading text-2xl text-[var(--foreground)] mb-4">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-medium rounded-full px-3 py-1 bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20 transition-colors duration-200 hover:bg-[var(--primary)]/20"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. AWARDS ── */}
      <section className="py-20 md:py-28 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <SectionHeading icon={Award}>Awards & Recognition</SectionHeading>
          </Reveal>

          <div className="space-y-4">
            {AWARDS.map((award, index) => (
              <Reveal key={award.id} delay={index * 0.1}>
                <div className="card-surface rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 group hover:border-[var(--primary)]/30 transition-colors duration-300">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center group-hover:bg-[var(--primary)]/20 transition-colors duration-300">
                    <Award size={22} className="text-[var(--primary)]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                      <h3 className="text-base font-semibold text-[var(--foreground)] leading-snug">
                        {award.title}
                      </h3>
                      <span className="text-xs font-medium text-[var(--accent)] bg-[var(--accent)]/10 rounded-full px-3 py-1 shrink-0">
                        {award.year}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {award.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. DOWNLOAD CTA ── */}
      <section className="py-20 md:py-28 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl card-surface p-10 md:p-16 text-center">
              {/* Background glow */}
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[300px] w-[500px] rounded-full bg-[var(--primary)]/[0.08] blur-[80px]" />
              </div>

              <div className="relative">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--primary)]/10 mb-6">
                  <Download size={26} className="text-[var(--primary)]" />
                </div>

                <h2 className="font-heading text-4xl md:text-5xl text-[var(--foreground)] mb-4">
                  Want the full PDF?
                </h2>

                <p className="text-[var(--muted)] text-base leading-relaxed max-w-md mx-auto mb-8">
                  Get a print-ready version of this resume, formatted for
                  recruiters and hiring managers. One click, no sign-up.
                </p>

                <a
                  href="#"
                  download
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-base text-white bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] shadow-[0_0_32px_rgba(168,85,247,0.4)] hover:shadow-[0_0_48px_rgba(168,85,247,0.6)] hover:scale-[1.02] transition-all duration-300"
                >
                  <Download size={18} />
                  Download Resume (PDF)
                </a>

                <p className="mt-6 text-xs text-[var(--muted)]/60">
                  Or{" "}
                  <Link
                    href="/contact"
                    className="text-[var(--primary)] hover:underline underline-offset-2"
                  >
                    reach out directly
                  </Link>{" "}
                  if you have questions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
