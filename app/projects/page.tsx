"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ArrowRight, ExternalLink, Code2 as Github } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const PROJECTS = [
  {
    id: "1",
    title: "Horizon Dashboard",
    description:
      "A real-time analytics platform for SaaS businesses. Tracks MRR, churn, and user behavior with interactive charts and exportable reports.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e587825fe5fb4de4954eea742e34c98f.jpg",
    tags: ["Next.js", "TypeScript", "Recharts", "Tailwind CSS"],
    category: "Web",
    href: "#",
    github: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Bloom Mobile App",
    description:
      "A mindfulness and habit-tracking app for iOS and Android. Features streak tracking, guided meditations, and personalized insights.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e330dc7b692b457f801d40444f9f8023.png",
    tags: ["React Native", "Expo", "Supabase", "Reanimated"],
    category: "Mobile",
    href: "#",
    github: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Folio Design System",
    description:
      "A comprehensive component library and design system built for product teams. Includes 60+ components, dark mode, and Figma tokens.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/48efe92a2c674bd2bb1b56153b13ec28.png",
    tags: ["Figma", "Storybook", "Radix UI", "CSS Variables"],
    category: "Design",
    href: "#",
    github: "#",
    featured: false,
  },
  {
    id: "4",
    title: "Cartify E-Commerce",
    description:
      "A headless commerce storefront with blazing-fast performance. Integrates Stripe, inventory management, and a custom CMS.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/ae0e154517fe4a0d8eedbe288724f4b7.png",
    tags: ["Next.js", "Stripe", "Sanity", "Vercel"],
    category: "Web",
    href: "#",
    github: "#",
    featured: false,
  },
  {
    id: "5",
    title: "Pulse Health Tracker",
    description:
      "A wearable-connected health app that visualizes heart rate, sleep, and activity data. Built with real-time BLE device sync.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/20fbf6337f234853a7cfcf0ac8ae85db.png",
    tags: ["React Native", "BLE", "HealthKit", "Firebase"],
    category: "Mobile",
    href: "#",
    github: "#",
    featured: false,
  },
  {
    id: "6",
    title: "Arcadia Brand Identity",
    description:
      "Full brand identity for a boutique architecture studio. Covers logo, typography system, print collateral, and digital guidelines.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/c1b99a9350cb4528b8c0602cd3dd2ebc.jpg",
    tags: ["Figma", "Illustrator", "Brand Strategy", "Typography"],
    category: "Design",
    href: "#",
    github: null,
    featured: false,
  },
  {
    id: "7",
    title: "Relay Chat Platform",
    description:
      "A team messaging platform with threaded conversations, file sharing, and end-to-end encryption. Supports 10k+ concurrent users.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/3eed0c59f45f4692a1a940846a11c5e0.jpg",
    tags: ["React", "WebSockets", "Node.js", "PostgreSQL"],
    category: "Web",
    href: "#",
    github: "#",
    featured: false,
  },
  {
    id: "8",
    title: "Nomad Travel App",
    description:
      "A trip planning app for digital nomads. Aggregates visa requirements, cost-of-living data, and co-working space reviews.",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e5af61fbd8e549baa8120db1ad962724.png",
    tags: ["React Native", "Maps SDK", "REST APIs", "Redux"],
    category: "Mobile",
    href: "#",
    github: "#",
    featured: false,
  },
  {
    id: "9",
    title: "Spectrum UI Kit",
    description:
      "A Figma UI kit with 200+ hand-crafted components for web and mobile. Includes auto-layout, variants, and dark/light themes.",
    image: "https://s3-figma-hubfile-images-production-cdn-cgi.figma.com/cdn-cgi/image/format=auto,quality=85/hub/file/carousel/img/91fbc233de73b777ee026a7d6fd9d7eb3d0e616c/6c6a94a3cfab9fe4abbc7d0cb8de65a2303bb575",
    tags: ["Figma", "Auto Layout", "Component Variants", "Design Tokens"],
    category: "Design",
    href: "#",
    github: null,
    featured: false,
  },
];

const CATEGORIES = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))] as const;
type Category = (typeof CATEGORIES)[number];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

export default function ProjectsPage() {
  const t = useTranslations();
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Page Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/8 blur-[120px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="mb-4 inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              {t("projects.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-[var(--text-primary)] md:text-6xl lg:text-7xl">
              {t("projects.hero.title")}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--text-secondary)]">
              {t("projects.hero.subtitle")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter Bar */}
      <Reveal>
        <section className="sticky top-16 z-30 border-b border-white/[0.06] bg-[var(--bg-base)]/80 backdrop-blur-xl">
          <div className="mx-auto max-w-6xl px-6 py-4">
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "relative shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                    activeCategory === cat
                      ? "bg-[var(--accent)] text-black shadow-[0_0_20px_rgba(var(--accent-rgb),0.35)]"
                      : "border border-white/10 bg-white/[0.04] text-[var(--text-secondary)] hover:border-white/20 hover:bg-white/[0.08] hover:text-[var(--text-primary)]"
                  )}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Projects Grid */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ delay: i * 0.06 }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:shadow-[0_4px_32px_-8px_rgba(0,0,0,0.5)]",
                  project.featured && "sm:col-span-2 lg:col-span-1"
                )}
              >
                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden bg-white/[0.04]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Link
                      href={project.href}
                      className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-black transition-transform duration-200 hover:scale-105"
                      aria-label={`View ${project.title} live`}
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      {t("projects.card.viewLive")}
                    </Link>
                    {project.github && (
                      <Link
                        href={project.github}
                        className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        {t("projects.card.github")}
                      </Link>
                    )}
                  </div>
                  {/* Category badge */}
                  <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-base font-semibold text-[var(--text-primary)]">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <p className="text-lg font-medium text-[var(--text-secondary)]">
              {t("projects.empty.title")}
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]/60">
              {t("projects.empty.subtitle")}
            </p>
          </motion.div>
        )}
      </section>

      {/* CTA Section */}
      <Reveal>
        <section className="border-t border-white/[0.06] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] p-12 text-center shadow-[0_1px_2px_rgba(0,0,0,0.2),0_16px_48px_-16px_rgba(0,0,0,0.5)]">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/6 blur-[80px]" />
              </div>
              <div className="relative">
                <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] md:text-4xl">
                  {t("projects.cta.title")}
                </h2>
                <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
                  {t("projects.cta.subtitle")}
                </p>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(var(--accent-rgb),0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_32px_rgba(var(--accent-rgb),0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-base)]"
                >
                  {t("projects.cta.button")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}