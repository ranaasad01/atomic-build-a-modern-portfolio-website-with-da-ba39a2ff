"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Data ────────────────────────────────────────────────────────────────────

const AGGREGATE_STATS = [
  { value: "20+", label: "Happy Clients" },
  { value: "4.9 / 5.0", label: "Average Rating" },
  { value: "100%", label: "Would Recommend" },
];

const FEATURED_TESTIMONIALS = [
  {
    id: "ft-1",
    name: "Sarah Chen",
    role: "CTO",
    company: "Veritas Labs",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
    text: "Alex is the rare engineer who thinks like a product person. He doesn't just implement specs — he questions assumptions, proposes better solutions, and ships work that's genuinely beautiful. The analytics platform he built for us became our biggest competitive differentiator. I'd hire him again without hesitation.",
    linkedin: "#",
  },
  {
    id: "ft-2",
    name: "Marcus Webb",
    role: "Founder & CEO",
    company: "Meridian Digital",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
    text: "We brought Alex in to rescue a project that was 3 months behind schedule. Within 6 weeks he had us back on track, the codebase was cleaner than when he found it, and the team was actually enjoying the work again. His ability to diagnose problems quickly and communicate clearly with non-technical stakeholders is exceptional.",
    linkedin: "#",
  },
  {
    id: "ft-3",
    name: "Priya Nair",
    role: "Head of Design",
    company: "Pixel & Co.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
    text: "Working with Alex as a design-engineering partner was a revelation. He understands design intent at a deep level and translates it into code that actually matches the Figma file, pixel for pixel. He also pushed back on a few of my decisions in ways that made the final product significantly better. That kind of collaborative honesty is rare.",
    linkedin: "#",
  },
  {
    id: "ft-4",
    name: "James Okafor",
    role: "VP Engineering",
    company: "Cartify",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5,
    text: "Alex built our entire e-commerce frontend from scratch in 10 weeks. The performance numbers were incredible: 98 Lighthouse score, sub-1s LCP, and a checkout flow that converted 23% better than our old site. He's methodical, communicative, and delivers exactly what he promises.",
    linkedin: "#",
  },
  {
    id: "ft-5",
    name: "Elena Vasquez",
    role: "Product Manager",
    company: "Bloom Health",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80",
    rating: 5,
    text: "I've worked with a lot of contractors over the years. Alex stands out because he treats your product like it's his own. He asked questions I hadn't thought to ask, caught edge cases before they became bugs, and delivered documentation so thorough that our internal team could maintain the codebase without him. Truly exceptional.",
    linkedin: "#",
  },
];

const GRID_TESTIMONIALS = [
  {
    id: "gt-1",
    name: "Tom Bradley",
    role: "Startup Founder",
    company: "Launchpad.io",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    rating: 5,
    text: "Alex turned our rough wireframes into a production-ready app in record time. Clean code, great communication, zero drama.",
  },
  {
    id: "gt-2",
    name: "Aisha Mohammed",
    role: "Engineering Manager",
    company: "Stripe",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
    rating: 5,
    text: "The design system Alex built for us is still in use two years later. It's well-documented, extensible, and the team loves working with it.",
  },
  {
    id: "gt-3",
    name: "David Kim",
    role: "Co-Founder",
    company: "Relay",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80",
    rating: 5,
    text: "Hired Alex for a performance audit. He found 14 issues we didn't know existed and fixed the top 5 in the same engagement. 10/10.",
  },
  {
    id: "gt-4",
    name: "Rachel Torres",
    role: "Creative Director",
    company: "Studio North",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    rating: 5,
    text: "Alex has a rare gift for bridging design and engineering. He speaks both languages fluently and makes the collaboration feel effortless.",
  },
  {
    id: "gt-5",
    name: "Ben Hartley",
    role: "CTO",
    company: "Finflow",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
    rating: 5,
    text: "We needed someone who could own the frontend end-to-end. Alex did that and more: he improved our CI/CD pipeline and wrote the testing strategy too.",
  },
  {
    id: "gt-6",
    name: "Mei Lin",
    role: "Product Designer",
    company: "Notion",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80",
    rating: 5,
    text: "The attention to detail Alex brings to animation and micro-interactions is unmatched. Our users noticed immediately: engagement went up 18%.",
  },
];

const TRUSTED_COMPANIES = [
  "Veritas Labs",
  "Meridian Digital",
  "Pixel & Co.",
  "Cartify",
  "Bloom Health",
  "Stripe",
  "Notion",
  "Launchpad.io",
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
      ))}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function TestimonialsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goTo = (index: number, dir: 1 | -1) => {
    setDirection(dir);
    setCurrentIndex(index);
  };

  const prev = () => {
    const newIndex =
      currentIndex === 0 ? FEATURED_TESTIMONIALS.length - 1 : currentIndex - 1;
    goTo(newIndex, -1);
  };

  const next = () => {
    const newIndex =
      currentIndex === FEATURED_TESTIMONIALS.length - 1 ? 0 : currentIndex + 1;
    goTo(newIndex, 1);
  };

  const current = FEATURED_TESTIMONIALS[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
    center: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
    exit: (dir: number) => ({ opacity: 0, x: dir * -60, transition: { duration: 0.3, ease: "easeIn" } }),
  };

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">

      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-20 border-b border-[var(--border)]">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full bg-[var(--primary)]/10 blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--primary)]/30 bg-[var(--primary)]/10 text-[var(--primary)] text-xs font-semibold uppercase tracking-widest">
                <CheckCircle size={12} />
                Testimonials
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeInUp}
              className="font-heading text-5xl md:text-7xl font-bold tracking-tight gradient-text"
            >
              What People Say
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeInUp}
              className="text-[var(--muted)] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              I've had the privilege of working with brilliant teams and founders. Here's what they have to say about the experience.
            </motion.p>

            {/* Aggregate stats */}
            <motion.div
              variants={staggerContainer}
              className="flex flex-wrap justify-center gap-6 pt-6"
            >
              {AGGREGATE_STATS.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={scaleIn}
                  className="card-surface rounded-2xl px-8 py-5 text-center min-w-[160px]"
                >
                  <p className="font-heading text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-[var(--muted)] text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. FEATURED CAROUSEL ────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-16 gradient-text">
              Featured Reviews
            </h2>
          </Reveal>

          <div className="relative">
            {/* Card */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="visible"
                  animate="center"
                  exit="exit"
                  className="card-surface rounded-3xl p-10 md:p-16 relative"
                >
                  {/* Giant quote icon */}
                  <Quote
                    size={80}
                    className="absolute top-8 left-8 text-[var(--primary)] opacity-20 pointer-events-none"
                    aria-hidden
                  />

                  {/* Stars */}
                  <div className="flex items-center gap-1 mb-6">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>

                  {/* Quote text */}
                  <blockquote className="text-lg md:text-xl leading-relaxed italic text-[var(--foreground)]/90 mb-10 max-w-3xl">
                    &ldquo;{current.text}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-full object-cover ring-2 ring-[var(--primary)]/30"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(current.name)}`;
                      }}
                    />
                    <div>
                      <p className="font-heading text-xl font-semibold text-[var(--foreground)]">
                        {current.name}
                      </p>
                      <p className="text-sm text-[var(--muted)]">
                        {current.role}, {current.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Arrow buttons */}
            <div className="flex items-center justify-between mt-8">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-12 h-12 flex items-center justify-center rounded-full card-surface text-[var(--muted)] hover:text-[var(--primary)] hover:border-[var(--primary)]/40 transition-all duration-200"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Dot indicators */}
              <div className="flex items-center gap-2">
                {FEATURED_TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > currentIndex ? 1 : -1)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? "w-6 h-2 bg-[var(--primary)]"
                        : "w-2 h-2 bg-[var(--border)] hover:bg-[var(--muted)]"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-12 h-12 flex items-center justify-center rounded-full card-surface text-[var(--muted)] hover:text-[var(--primary)] hover:border-[var(--primary)]/40 transition-all duration-200"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. TESTIMONIALS GRID ────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)] bg-[var(--surface)]/40">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="font-heading text-4xl md:text-5xl font-bold gradient-text mb-4">
                More Kind Words
              </h2>
              <p className="text-[var(--muted)] text-lg max-w-xl mx-auto">
                A selection of feedback from clients and collaborators across different projects.
              </p>
            </div>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {GRID_TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                variants={scaleIn}
                className="card-surface rounded-2xl p-6 flex flex-col gap-4 hover:border-[var(--primary)]/30 transition-all duration-300"
              >
                {/* Stars */}
                <StarRating count={t.rating} />

                {/* Quote */}
                <blockquote className="text-sm italic text-[var(--foreground)]/80 leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-[var(--border)]">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-[var(--primary)]/20"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(t.name)}`;
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">{t.name}</p>
                    <p className="text-xs text-[var(--muted)]">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── 4. TRUSTED BY ───────────────────────────────────────────────── */}
      <section className="py-20 border-t border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-4xl font-bold gradient-text mb-3">
                Trusted By
              </h2>
              <p className="text-[var(--muted)] text-base">
                Companies and teams I've had the pleasure of working with.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3">
              {TRUSTED_COMPANIES.map((company) => (
                <span
                  key={company}
                  className="px-5 py-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] text-sm font-medium hover:border-[var(--primary)]/40 hover:text-[var(--foreground)] transition-all duration-200"
                >
                  {company}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 5. CTA ──────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 border-t border-[var(--border)]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <Reveal>
            <div className="space-y-6">
              {/* Glow orb */}
              <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full bg-[var(--primary)]/10 blur-[80px]" />

              <h2 className="font-heading text-4xl md:text-6xl font-bold gradient-text">
                Ready to Work Together?
              </h2>
              <p className="text-[var(--muted)] text-lg leading-relaxed">
                Join the list of happy clients. Let's build something you're proud of.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[var(--primary)] text-white font-semibold text-sm hover:bg-[var(--accent)] transition-all duration-200 shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:shadow-[0_0_32px_rgba(99,102,241,0.4)]"
                >
                  Start a Project
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-[var(--border)] text-[var(--foreground)] font-semibold text-sm hover:border-[var(--primary)]/50 hover:text-[var(--primary)] transition-all duration-200"
                >
                  View My Work
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
