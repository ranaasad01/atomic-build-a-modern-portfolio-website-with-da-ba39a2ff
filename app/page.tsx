"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight, Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Star, Sparkles, Code, Layout, Terminal, Activity, Mail, MapPin } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { OWNER_NAME, OWNER_ROLE, SITE_TAGLINE, OWNER_LOCATION } from "@/lib/data";
type OWNER_EMAIL = any;
const OWNER_EMAIL: any = [];
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";

// ─── Inline data ────────────────────────────────────────────────────────────

const FEATURED_PROJECTS = [
  {
    id: "1",
    title: "Pulse Analytics",
    description:
      "Real-time data dashboard for SaaS teams. Tracks user behavior, funnel drop-offs, and revenue metrics in a single unified view.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/3c0b9942b38541e6bf42fe53062d03be.png",
    tags: ["Next.js", "TypeScript", "Recharts", "Supabase"],
    href: "/projects",
    accent: "from-violet-500/20 to-indigo-500/10",
  },
  {
    id: "2",
    title: "Orbit Design System",
    description:
      "A component library and token system built for scale. Ships with Storybook docs, dark mode, and full accessibility coverage.",
    image: "https://s3-alpha.figma.com/hub/file/2243703585588860846/d997dd94-8b16-423d-a2c7-d20249967617-cover.png",
    tags: ["React", "Radix UI", "Tailwind CSS", "Storybook"],
    href: "/projects",
    accent: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: "3",
    title: "Relay Messaging",
    description:
      "End-to-end encrypted chat platform with presence indicators, file sharing, and threaded conversations for remote teams.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/c16ad2b78b2f41c391253f91ad3fa711.jpg",
    tags: ["React Native", "WebSockets", "Node.js", "Redis"],
    href: "/projects",
    accent: "from-amber-500/20 to-orange-500/10",
  },
];

const SERVICES = [
  {
    icon: Layout,
    title: "UI Engineering",
    description:
      "Pixel-perfect interfaces built with React and Tailwind. Every component is accessible, responsive, and production-ready.",
  },
  {
    icon: Terminal,
    title: "Backend Systems",
    description:
      "Scalable APIs and data pipelines using Node.js, PostgreSQL, and serverless infrastructure on AWS and Vercel.",
  },
  {
    icon: Code,
    title: "Design Systems",
    description:
      "Token-based component libraries that keep teams aligned and ship velocity high across large codebases.",
  },
  {
    icon: Activity,
    title: "Performance Audits",
    description:
      "Deep-dive profiling of Core Web Vitals, bundle size, and runtime bottlenecks with a clear remediation roadmap.",
  },
];

const STATS = [
  { value: "6+", label: "Years of experience" },
  { value: "40+", label: "Projects shipped" },
  { value: "12", label: "Open-source packages" },
  { value: "99%", label: "Client satisfaction" },
];

const TESTIMONIALS = [
  {
    quote:
      "Alex rewrote our entire frontend in three months. The new codebase is faster, cleaner, and our team actually enjoys working in it.",
    name: "Priya Nair",
    role: "CTO, Stackline",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Client%20satisfaction",
  },
  {
    quote:
      "The design system Alex built cut our component duplication by 70%. It became the foundation every new product is built on.",
    name: "Marcus Webb",
    role: "Head of Product, Forma",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus%20Webb",
  },
  {
    quote:
      "Rare combination of strong design instincts and deep engineering chops. Alex shipped features our previous team said were impossible.",
    name: "Lena Schulz",
    role: "Founder, Driftly",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lena%20Schulz",
  },
];

const SOCIAL_LINKS = [
  { platform: "GitHub", url: "https://github.com", icon: Github, handle: "@alexcarter" },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: Linkedin, handle: "in/alexcarter" },
  { platform: "Twitter", url: "https://twitter.com", icon: Twitter, handle: "@alexcarter" },
];

// ─── Hero background blob variant ───────────────────────────────────────────

const blobVariant: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: "easeOut" },
  },
};

const heroTextVariant: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: i * 0.12 },
  }),
};

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] overflow-x-hidden">
      {/* ── Hero ── */}
      <section
        id="home"
        className="relative flex min-h-[92vh] flex-col items-center justify-center px-6 pt-24 pb-20 text-center"
      >
        {/* Radial glow */}
        <motion.div
          variants={blobVariant}
          initial="hidden"
          animate="visible"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="h-[600px] w-[600px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          custom={0}
          variants={heroTextVariant}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-sm font-medium text-[var(--accent)]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {t("hero.eyebrow")}
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={heroTextVariant}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-balance text-5xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl md:text-7xl"
        >
          {t("hero.headline.line1")}{" "}
          <span className="text-[var(--accent)]">{t("hero.headline.accent")}</span>
          {t("hero.headline.line2")}
        </motion.h1>

        {/* Subhead */}
        <motion.p
          custom={2}
          variants={heroTextVariant}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-[var(--text-secondary)]"
        >
          {t("hero.subhead")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={heroTextVariant}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_24px_rgba(var(--accent-rgb),0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_36px_rgba(var(--accent-rgb),0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            {t("hero.cta.primary")}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          >
            {t("hero.cta.secondary")}
          </Link>
        </motion.div>

        {/* Social row */}
        <motion.div
          custom={4}
          variants={heroTextVariant}
          initial="hidden"
          animate="visible"
          className="mt-12 flex items-center gap-5"
        >
          {SOCIAL_LINKS.map(({ platform, url, icon: Icon, handle }) => (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${platform} — ${handle}`}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ))}
          <span className="ml-1 text-xs text-[var(--text-muted)]">{t("hero.social.label")}</span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-8 w-5 rounded-full border-2 border-[var(--border)] flex items-start justify-center pt-1.5"
          >
            <div className="h-1.5 w-1 rounded-full bg-[var(--accent)]" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats strip ── */}
      <Reveal>
        <section
          id="stats"
          className="border-y border-[var(--border)] bg-[var(--bg-surface)] py-12"
        >
          <div className="mx-auto max-w-5xl px-6">
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              {STATS.map((stat, i) => (
                <motion.li
                  key={stat.label}
                  variants={scaleIn}
                  className="flex flex-col items-center gap-1 text-center"
                >
                  <span className="text-4xl font-bold tracking-tight text-[var(--accent)]">
                    {stat.value}
                  </span>
                  <span className="text-sm text-[var(--text-secondary)]">{stat.label}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>
      </Reveal>

      {/* ── Featured Projects ── */}
      <Reveal>
        <section id="projects" className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            {/* Section header */}
            <div className="mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {t("projects.eyebrow")}
                </span>
                <h2 className="text-balance text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
                  {t("projects.heading")}
                </h2>
              </div>
              <Link
                href="/projects"
                className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
              >
                {t("projects.viewAll")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>

            {/* Project cards — asymmetric bento */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURED_PROJECTS.map((project, i) => (
                <motion.div
                  key={project.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-gradient-to-br ${project.accent} bg-[var(--bg-surface)] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_8px_24px_-8px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-[var(--accent)]/40 hover:shadow-[0_4px_32px_-8px_rgba(0,0,0,0.28)] ${i === 0 ? "md:col-span-2 lg:col-span-1" : ""}`}
                >
                  {/* Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-[var(--bg-elevated)]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)]/60 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={project.href}
                      className="group/link mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                    >
                      {t("projects.card.viewProject")}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Services / What I do ── */}
      <Reveal>
        <section
          id="services"
          className="bg-[var(--bg-surface)] py-24 md:py-32"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:items-start">
              {/* Left: copy */}
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {t("services.eyebrow")}
                </span>
                <h2 className="text-balance text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
                  {t("services.heading")}
                </h2>
                <p className="mt-5 text-pretty leading-relaxed text-[var(--text-secondary)]">
                  {t("services.body")}
                </p>
                <Link
                  href="/about"
                  className="group mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                >
                  {t("services.cta")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </motion.div>

              {/* Right: service grid */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="grid gap-4 sm:grid-cols-2"
              >
                {SERVICES.map((service) => (
                  <motion.div
                    key={service.title}
                    variants={scaleIn}
                    whileHover={{ y: -3 }}
                    className="flex flex-col gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-base)] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_16px_-4px_rgba(0,0,0,0.12)] transition-all duration-300 hover:border-[var(--accent)]/40"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                      <service.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-semibold text-[var(--text-primary)]">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Testimonials ── */}
      <Reveal>
        <section id="testimonials" className="py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("testimonials.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
                {t("testimonials.heading")}
              </h2>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-6 md:grid-cols-3"
            >
              {TESTIMONIALS.map((testimonial, i) => (
                <motion.figure
                  key={testimonial.name}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  className="flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_24px_-8px_rgba(0,0,0,0.14)] transition-all duration-300 hover:border-[var(--accent)]/30"
                >
                  {/* Stars */}
                  <div className="flex gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="h-10 w-10 rounded-full border border-[var(--border)] object-cover"
                      onError={(e) => {
                        const el = e.currentTarget as HTMLImageElement;
                        el.style.display = "none";
                      }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">{testimonial.role}</p>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA banner ── */}
      <Reveal>
        <section id="contact" className="py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6">
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="relative overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/10 via-[var(--bg-surface)] to-[var(--bg-elevated)] p-10 text-center shadow-[0_2px_4px_rgba(0,0,0,0.08),0_16px_48px_-12px_rgba(0,0,0,0.22)] md:p-16"
            >
              {/* Glow */}
              <div
                className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--accent)]/15 blur-[80px]"
                aria-hidden="true"
              />

              <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("cta.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-[var(--text-primary)] md:text-5xl">
                {t("cta.heading")}
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-[var(--text-secondary)]">
                {t("cta.body")}
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-[var(--accent-fg)] shadow-[0_0_24px_rgba(var(--accent-rgb),0.35)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_40px_rgba(var(--accent-rgb),0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t("cta.button")}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>

              {/* Location + email strip */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {OWNER_LOCATION}
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {OWNER_EMAIL}
                </span>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}