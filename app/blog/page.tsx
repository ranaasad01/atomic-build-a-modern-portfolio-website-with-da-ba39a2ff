"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, Tag, ArrowRight, Rss } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { useState } from "react";

const FEATURED_POST = {
  title: "Building a Design System from Scratch: Lessons from 18 Months in Production",
  excerpt:
    "What I learned architecting a token-based component library used across three products — the decisions that aged well, the ones that didn't, and the patterns I'd use again.",
  coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80",
  tags: ["Design Systems", "React", "Engineering"],
  readingTime: "12 min read",
  date: "Jan 15, 2025",
  slug: "#",
};

const ARTICLES = [
  {
    id: "a1",
    title: "The Art of the Micro-Interaction",
    excerpt:
      "Small animations, big impact. A deep dive into the micro-interactions that make interfaces feel alive and how to implement them without killing performance.",
    coverImage: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    tags: ["Animation", "UX", "Framer Motion"],
    readingTime: "7 min read",
    date: "Dec 28, 2024",
    slug: "#",
  },
  {
    id: "a2",
    title: "Next.js 14 App Router: Six Months Later",
    excerpt:
      "A candid retrospective on migrating three production apps to the App Router — what worked, what broke, and what I wish I'd known on day one.",
    coverImage: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    tags: ["Next.js", "React", "Performance"],
    readingTime: "9 min read",
    date: "Dec 10, 2024",
    slug: "#",
  },
  {
    id: "a3",
    title: "PostgreSQL at Scale: Indexing Strategies That Actually Matter",
    excerpt:
      "Moving from 800ms queries to 12ms queries on a 50M-row table. The indexing decisions, query plans, and hard-won lessons from a real production database.",
    coverImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80",
    tags: ["PostgreSQL", "Backend", "Performance"],
    readingTime: "11 min read",
    date: "Nov 22, 2024",
    slug: "#",
  },
  {
    id: "a4",
    title: "Designing for Accessibility Without Sacrificing Aesthetics",
    excerpt:
      "WCAG compliance doesn't have to mean boring. Here's how I approach accessible design that still looks and feels premium.",
    coverImage: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&q=80",
    tags: ["Accessibility", "Design", "CSS"],
    readingTime: "6 min read",
    date: "Nov 5, 2024",
    slug: "#",
  },
  {
    id: "a5",
    title: "The Case for Boring Technology",
    excerpt:
      "Why I reach for proven, stable tools over shiny new frameworks — and when it's actually worth taking a bet on something new.",
    coverImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    tags: ["Engineering", "Architecture", "Opinion"],
    readingTime: "5 min read",
    date: "Oct 18, 2024",
    slug: "#",
  },
  {
    id: "a6",
    title: "Freelance to Full-Time: What I Learned Running a Solo Dev Practice",
    excerpt:
      "Three years of client work taught me more about product, communication, and business than any job could. Here's the unfiltered version.",
    coverImage: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
    tags: ["Career", "Freelance", "Business"],
    readingTime: "8 min read",
    date: "Oct 2, 2024",
    slug: "#",
  },
];

export default function BlogPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-20">
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-[var(--primary)]/10 blur-[120px]" />
          <div className="absolute top-16 right-1/4 h-[320px] w-[320px] rounded-full bg-[var(--accent)]/8 blur-[100px]" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div
              variants={fadeInUp}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-1.5"
            >
              <Rss size={13} className="text-[var(--primary)]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
                Writing
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl font-bold leading-tight tracking-tight md:text-7xl"
            >
              <span className="gradient-text">Thoughts &amp; Articles</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]"
            >
              Deep dives, opinions, and lessons from building products in public. No fluff, just the
              real stuff.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED POST ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Reveal>
          <Link
            href={FEATURED_POST.slug}
            className="group block overflow-hidden rounded-2xl card-surface transition-all duration-300 hover:border-[var(--primary)]/40 hover:shadow-[0_0_40px_rgba(168,85,247,0.12)]"
          >
            <div className="flex flex-col lg:flex-row">
              {/* Cover image — 60% on desktop */}
              <div className="relative h-64 w-full overflow-hidden lg:h-auto lg:w-[60%]">
                <img
                  src={FEATURED_POST.coverImage}
                  alt={FEATURED_POST.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--surface)]/60 lg:block hidden" />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--primary)] px-3 py-1 text-xs font-semibold text-white">
                  Featured
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center gap-5 p-8 lg:w-[40%]">
                <div className="flex flex-wrap gap-2">
                  {FEATURED_POST.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--primary)]/10 px-3 py-1 text-xs font-medium text-[var(--primary)]"
                    >
                      <Tag size={10} />
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="font-heading text-2xl font-bold leading-snug text-[var(--foreground)] md:text-3xl">
                  {FEATURED_POST.title}
                </h2>

                <p className="text-sm leading-relaxed text-[var(--muted)]">
                  {FEATURED_POST.excerpt}
                </p>

                <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
                  <span className="flex items-center gap-1.5">
                    <Clock size={12} />
                    {FEATURED_POST.readingTime}
                  </span>
                  <span>{FEATURED_POST.date}</span>
                </div>

                <div className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition-all duration-200 group-hover:gap-3">
                  Read Article
                  <ArrowRight size={15} />
                </div>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* ── ARTICLES GRID ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <div className="mb-10 flex items-center gap-4">
            <h2 className="font-heading text-3xl font-bold text-[var(--foreground)] md:text-4xl">
              All Articles
            </h2>
            <span className="rounded-full bg-[var(--primary)]/15 px-3 py-1 text-sm font-semibold text-[var(--primary)]">
              {ARTICLES.length}
            </span>
          </div>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          {ARTICLES.map((article) => (
            <motion.div
              key={article.id}
              variants={fadeInUp}
              className="break-inside-avoid mb-6"
            >
              <Link
                href={article.slug}
                className="group block overflow-hidden rounded-2xl card-surface transition-all duration-300 hover:border-[var(--primary)]/40 hover:shadow-[0_0_24px_rgba(168,85,247,0.1)]"
              >
                {/* Cover image */}
                <div className="relative overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Tags */}
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[var(--primary)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="font-heading mb-2 text-xl font-bold leading-snug text-[var(--foreground)] transition-colors duration-200 group-hover:text-[var(--primary)]">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">
                    {article.excerpt}
                  </p>

                  {/* Footer row */}
                  <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} />
                      {article.readingTime}
                    </span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── NEWSLETTER CTA ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-32">
        <Reveal>
          <div className="rounded-3xl border border-[var(--primary)]/30 bg-[var(--surface)] p-10 text-center md:p-16">
            {/* Subtle glow behind */}
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-[var(--primary)]/5 blur-2xl" />

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 px-4 py-1.5">
              <Rss size={12} className="text-[var(--primary)]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
                Newsletter
              </span>
            </div>

            <h2 className="font-heading mt-4 text-4xl font-bold text-[var(--foreground)] md:text-5xl">
              Stay in the Loop
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--muted)]">
              New articles on engineering, design, and building products land in your inbox. No
              spam, unsubscribe any time.
            </p>

            {subscribed ? (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-base font-semibold text-[var(--primary)]"
              >
                You're in. Talk soon.
              </motion.p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] outline-none transition-all duration-200 focus:border-[var(--primary)]/60 focus:ring-2 focus:ring-[var(--primary)]/20"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[var(--accent)] hover:shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                >
                  Subscribe
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </section>
    </main>
  );
}
