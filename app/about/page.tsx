"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Mail, Download, Briefcase, GraduationCap, Code2, Layers, Terminal, Globe } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, slideInLeft, slideInRight, scaleIn } from "@/lib/motion";
import { OWNER_NAME, OWNER_ROLE, OWNER_LOCATION } from "@/lib/data";
type OWNER_EMAIL = any;
const OWNER_EMAIL: any = [];
import { cn } from "@/lib/utils";

const SKILLS = [
  {
    category: "Frontend",
    icon: Layers,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vue.js"],
  },
  {
    category: "Backend",
    icon: Terminal,
    items: ["Node.js", "Express", "PostgreSQL", "Redis", "GraphQL", "REST APIs"],
  },
  {
    category: "DevOps & Cloud",
    icon: Globe,
    items: ["AWS", "Vercel", "Docker", "CI/CD", "GitHub Actions", "Terraform"],
  },
  {
    category: "Languages",
    icon: Code2,
    items: ["TypeScript", "JavaScript", "Python", "Go", "SQL", "Bash"],
  },
];

const EXPERIENCES = [
  {
    id: "exp-1",
    date: "2022 — Present",
    title: "Senior Full-Stack Engineer",
    company: "Veritas Labs",
    description:
      "Lead a team of five engineers building a real-time analytics platform serving 2M+ monthly active users. Architected a micro-frontend system that cut deployment time by 60% and introduced a design-token pipeline that unified the product's visual language across six surfaces.",
    isEducation: false,
  },
  {
    id: "exp-2",
    date: "2020 — 2022",
    title: "Full-Stack Developer",
    company: "Meridian Digital",
    description:
      "Built and shipped a SaaS invoicing product from zero to 10k paying customers. Owned the full stack: React frontend, Node/Express API, and PostgreSQL schema. Reduced page load times by 45% through aggressive code-splitting and edge caching strategies.",
    isEducation: false,
  },
  {
    id: "exp-3",
    date: "2019 — 2020",
    title: "Frontend Engineer",
    company: "Pixel & Co.",
    description:
      "Developed interactive marketing sites and campaign microsites for Fortune 500 clients. Introduced component-driven development with Storybook, cutting QA cycles in half and enabling the design team to iterate independently.",
    isEducation: false,
  },
  {
    id: "exp-4",
    date: "2015 — 2019",
    title: "B.S. Computer Science",
    company: "UC Berkeley",
    description:
      "Graduated with honors. Focused on distributed systems and human-computer interaction. Senior thesis on adaptive UI rendering for low-bandwidth environments, awarded best paper at the departmental symposium.",
    isEducation: true,
  },
];

const STATS = [
  { value: "8+", label: "Years of experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "12", label: "Open-source packages" },
  { value: "3", label: "Startups co-founded" },
];

export default function AboutPage() {
  const t = useTranslations();
  const [activeTab, setActiveTab] = useState<"work" | "education">("work");

  const filteredExperiences =
    activeTab === "work"
      ? EXPERIENCES.filter((e) => !e.isEducation)
      : EXPERIENCES.filter((e) => e.isEducation);

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.06] pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[var(--accent)]/[0.06] blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeInUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {t("about.hero.eyebrow")}
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="mb-6 text-5xl font-bold tracking-tight text-[var(--text-primary)] md:text-6xl lg:text-7xl"
            >
              {t("about.hero.title")}
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mb-8 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {t("about.hero.subtitle")}
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{OWNER_LOCATION}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <a
                  href={`mailto:${OWNER_EMAIL}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {OWNER_EMAIL}
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bio Section — two-column split */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            {/* Portrait */}
            <Reveal>
              <motion.div
                variants={slideInLeft}
                className="relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.08] shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
                  <img
                    src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/da9d95f732994cef8edc6d3e0d11d849.jpg"
                    alt={`${OWNER_NAME} — ${OWNER_ROLE}`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-lg font-semibold text-white">{OWNER_NAME}</p>
                    <p className="text-sm text-white/70">{OWNER_ROLE}</p>
                  </div>
                </div>
                {/* Floating stat card */}
                <div className="absolute -right-6 top-12 hidden rounded-xl border border-white/[0.08] bg-[var(--bg-surface)] p-4 shadow-[0_4px_24px_rgba(0,0,0,0.3)] lg:block">
                  <p className="text-3xl font-bold text-[var(--accent)]">8+</p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{t("about.bio.yearsLabel")}</p>
                </div>
              </motion.div>
            </Reveal>

            {/* Narrative */}
            <Reveal delay={0.1}>
              <motion.div variants={slideInRight} className="flex flex-col justify-center">
                <h2 className="mb-6 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                  {t("about.bio.heading")}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  <p>{t("about.bio.p1")}</p>
                  <p>{t("about.bio.p2")}</p>
                  <p>{t("about.bio.p3")}</p>
                </div>

                {/* Stats row */}
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {STATS.map((stat, i) => (
                    <Reveal key={stat.label} delay={i * 0.07}>
                      <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 text-center">
                        <p className="text-2xl font-bold text-[var(--accent)]">{stat.value}</p>
                        <p className="mt-1 text-xs leading-snug text-[var(--text-secondary)]">{stat.label}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>

                <div className="mt-10">
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_24px_var(--accent)/40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {t("about.bio.resumeCta")}
                  </a>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="border-t border-white/[0.06] bg-white/[0.015] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-14 max-w-xl">
              <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
                {t("about.skills.eyebrow")}
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                {t("about.skills.heading")}
              </h2>
              <p className="mt-4 text-[var(--text-secondary)]">
                {t("about.skills.subheading")}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((group, i) => {
              const Icon = group.icon;
              return (
                <Reveal key={group.category} delay={i * 0.08}>
                  <motion.div
                    variants={scaleIn}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="group rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] transition-all duration-300 hover:border-[var(--accent)]/30 hover:bg-white/[0.05]"
                  >
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                        <Icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                      </div>
                      <h3 className="font-semibold text-[var(--text-primary)]">{group.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors group-hover:border-[var(--accent)]/20 group-hover:text-[var(--text-primary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
                  {t("about.timeline.eyebrow")}
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                  {t("about.timeline.heading")}
                </h2>
              </div>
              {/* Tab toggle */}
              <div className="flex rounded-full border border-white/[0.08] bg-white/[0.03] p-1">
                <button
                  onClick={() => setActiveTab("work")}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
                    activeTab === "work"
                      ? "bg-[var(--accent)] text-black shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("about.timeline.workTab")}
                </button>
                <button
                  onClick={() => setActiveTab("education")}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-200",
                    activeTab === "education"
                      ? "bg-[var(--accent)] text-black shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  )}
                >
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("about.timeline.educationTab")}
                </button>
              </div>
            </div>
          </Reveal>

          {/* Timeline entries */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-[var(--accent)]/30 via-white/[0.06] to-transparent md:left-1/2 md:block" />

            <div className="space-y-10">
              {filteredExperiences.map((exp, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <Reveal key={exp.id} delay={i * 0.1}>
                    <div
                      className={cn(
                        "relative flex flex-col gap-4 md:flex-row md:gap-0",
                        isLeft ? "md:flex-row" : "md:flex-row-reverse"
                      )}
                    >
                      {/* Content card */}
                      <div
                        className={cn(
                          "w-full md:w-[calc(50%-2rem)]",
                          isLeft ? "md:pr-10" : "md:pl-10"
                        )}
                      >
                        <motion.div
                          whileHover={{ y: -3, transition: { duration: 0.2 } }}
                          className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.2)] transition-all duration-300 hover:border-[var(--accent)]/25 hover:bg-white/[0.05]"
                        >
                          <div className="mb-3 flex items-start justify-between gap-3">
                            <div>
                              <h3 className="font-semibold text-[var(--text-primary)]">{exp.title}</h3>
                              <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">{exp.company}</p>
                            </div>
                            <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-[var(--text-secondary)]">
                              {exp.date}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                            {exp.description}
                          </p>
                          <div className="mt-4 flex items-center gap-2">
                            <div
                              className={cn(
                                "flex h-7 w-7 items-center justify-center rounded-full",
                                exp.isEducation
                                  ? "bg-purple-500/10 text-purple-400"
                                  : "bg-[var(--accent)]/10 text-[var(--accent)]"
                              )}
                            >
                              {exp.isEducation ? (
                                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </div>
                            <span className="text-xs text-[var(--text-secondary)]">
                              {exp.isEducation ? t("about.timeline.educationBadge") : t("about.timeline.workBadge")}
                            </span>
                          </div>
                        </motion.div>
                      </div>

                      {/* Center dot */}
                      <div className="absolute left-6 top-6 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-base)] shadow-[0_0_12px_var(--accent)] md:left-1/2 md:block" />

                      {/* Spacer for opposite side */}
                      <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <Reveal>
        <section className="border-t border-white/[0.06] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/[0.08] via-transparent to-transparent p-10 text-center md:p-16">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-[80px]" />
              </div>
              <h2 className="relative mb-4 text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                {t("about.cta.heading")}
              </h2>
              <p className="relative mx-auto mb-8 max-w-xl text-[var(--text-secondary)]">
                {t("about.cta.body")}
              </p>
              <a
                href={`mailto:${OWNER_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_32px_var(--accent)/50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {t("about.cta.button")}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}