"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle, Code2 as Github, MessageCircle as Twitter, Briefcase as Linkedin, ArrowRight, Clock } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { OWNER_NAME, OWNER_LOCATION } from "@/lib/data";
type OWNER_EMAIL = any;
const OWNER_EMAIL: any = [];
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

const SOCIAL_LINKS = [
  {
    platform: "GitHub",
    url: "https://github.com/alexcarter",
    handle: "@alexcarter",
    description: "Open-source projects and contributions",
    icon: Github,
    color: "hover:text-[var(--accent)]",
  },
  {
    platform: "Twitter",
    url: "https://twitter.com/alexcarter",
    handle: "@alexcarter",
    description: "Thoughts on dev, design, and the web",
    icon: Twitter,
    color: "hover:text-[var(--accent)]",
  },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/alexcarter",
    handle: "Alex Carter",
    description: "Professional background and experience",
    icon: Linkedin,
    color: "hover:text-[var(--accent)]",
  },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const successVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const inputBase =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-200 focus:border-[var(--accent)]/60 focus:bg-white/8 focus:ring-2 focus:ring-[var(--accent)]/20";

const labelBase = "block text-xs font-medium tracking-wide text-white/50 mb-1.5 uppercase";

export default function ContactPage() {
  const t = useTranslations();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = t("contact.form.errors.nameRequired");
    if (!form.email.trim()) {
      newErrors.email = t("contact.form.errors.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = t("contact.form.errors.emailInvalid");
    }
    if (!form.subject.trim()) newErrors.subject = t("contact.form.errors.subjectRequired");
    if (!form.message.trim()) {
      newErrors.message = t("contact.form.errors.messageRequired");
    } else if (form.message.trim().length < 20) {
      newErrors.message = t("contact.form.errors.messageTooShort");
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise((res) => setTimeout(res, 1600));
    setIsSubmitting(false);
    setIsSuccess(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-white">
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-white/5 pt-32 pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 60% 0%, var(--accent-glow, rgba(99,102,241,0.12)) 0%, transparent 70%)",
          }}
        />
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium tracking-widest text-[var(--accent)] uppercase mb-6">
              {t("contact.hero.eyebrow")}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance leading-[1.05] mb-6">
              {t("contact.hero.headline")}
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="max-w-xl text-lg text-white/50 leading-relaxed">
              {t("contact.hero.subtext")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Two-column layout */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">
          {/* Left column */}
          <div className="space-y-12">
            {/* Editorial headline */}
            <Reveal>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight text-balance mb-4">
                  {t("contact.left.headline")}
                </h2>
                <p className="text-white/45 leading-relaxed text-sm">
                  {t("contact.left.body")}
                </p>
              </div>
            </Reveal>

            {/* Availability badge */}
            <Reveal delay={0.06}>
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{t("contact.availability.status")}</p>
                  <p className="text-xs text-white/40 mt-0.5">{t("contact.availability.detail")}</p>
                </div>
              </div>
            </Reveal>

            {/* Contact details */}
            <Reveal delay={0.1}>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-white/50">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Mail className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wide mb-0.5">{t("contact.details.emailLabel")}</p>
                    <a
                      href={`mailto:${OWNER_EMAIL}`}
                      className="text-white/70 hover:text-[var(--accent)] transition-colors duration-200"
                    >
                      {OWNER_EMAIL}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/50">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <MapPin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wide mb-0.5">{t("contact.details.locationLabel")}</p>
                    <span className="text-white/70">{OWNER_LOCATION}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-white/50">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wide mb-0.5">{t("contact.details.responseLabel")}</p>
                    <span className="text-white/70">{t("contact.details.responseTime")}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Social links */}
            <Reveal delay={0.14}>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-white/30 mb-5">
                  {t("contact.social.heading")}
                </p>
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="space-y-3"
                >
                  {SOCIAL_LINKS.map((link) => {
                    const Icon = link.icon;
                    return (
                      <motion.li key={link.platform} variants={fadeInUp}>
                        <motion.a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-4 rounded-xl border border-white/8 bg-white/4 px-4 py-3.5 transition-all duration-200 hover:border-[var(--accent)]/30 hover:bg-[var(--accent)]/5"
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 group-hover:border-[var(--accent)]/30 group-hover:bg-[var(--accent)]/10 transition-all duration-200">
                            <Icon className="h-4 w-4 text-white/50 group-hover:text-[var(--accent)] transition-colors duration-200" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-200">
                              {link.handle}
                            </p>
                            <p className="text-xs text-white/35 truncate">{link.description}</p>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 text-white/20 group-hover:text-[var(--accent)] transition-all duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        </motion.a>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </div>
            </Reveal>
          </div>

          {/* Right column — contact form */}
          <Reveal delay={0.05}>
            <div className="relative rounded-2xl border border-white/10 bg-white/4 p-8 md:p-10 backdrop-blur-sm shadow-[0_2px_4px_rgba(0,0,0,0.1),0_24px_64px_-16px_rgba(0,0,0,0.4)]">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    variants={successVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 14 }}
                      className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15 border border-emerald-400/30"
                    >
                      <CheckCircle className="h-8 w-8 text-emerald-400" aria-hidden="true" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-3">{t("contact.success.title")}</h3>
                    <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-8">
                      {t("contact.success.body")}
                    </p>
                    <motion.button
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/70 hover:text-white hover:border-white/20 transition-all duration-200"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {t("contact.success.sendAnother")}
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 1 }}>
                    <div className="mb-8">
                      <h2 className="text-xl font-bold text-white mb-1">{t("contact.form.heading")}</h2>
                      <p className="text-sm text-white/40">{t("contact.form.subheading")}</p>
                    </div>

                    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                      {/* Name + Email row */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="name" className={labelBase}>
                            {t("contact.form.nameLabel")}
                          </label>
                          <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder={t("contact.form.namePlaceholder")}
                            className={`${inputBase} ${errors.name ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20" : ""}`}
                            aria-describedby={errors.name ? "name-error" : undefined}
                          />
                          {errors.name && (
                            <p id="name-error" className="mt-1.5 text-xs text-red-400">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="email" className={labelBase}>
                            {t("contact.form.emailLabel")}
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder={t("contact.form.emailPlaceholder")}
                            className={`${inputBase} ${errors.email ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20" : ""}`}
                            aria-describedby={errors.email ? "email-error" : undefined}
                          />
                          {errors.email && (
                            <p id="email-error" className="mt-1.5 text-xs text-red-400">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Subject */}
                      <div>
                        <label htmlFor="subject" className={labelBase}>
                          {t("contact.form.subjectLabel")}
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          className={`${inputBase} cursor-pointer ${errors.subject ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20" : ""}`}
                          aria-describedby={errors.subject ? "subject-error" : undefined}
                        >
                          <option value="" disabled className="bg-[#0f0f13] text-white/40">
                            {t("contact.form.subjectPlaceholder")}
                          </option>
                          <option value="project" className="bg-[#0f0f13] text-white">
                            {t("contact.form.subjectOptions.project")}
                          </option>
                          <option value="freelance" className="bg-[#0f0f13] text-white">
                            {t("contact.form.subjectOptions.freelance")}
                          </option>
                          <option value="collaboration" className="bg-[#0f0f13] text-white">
                            {t("contact.form.subjectOptions.collaboration")}
                          </option>
                          <option value="other" className="bg-[#0f0f13] text-white">
                            {t("contact.form.subjectOptions.other")}
                          </option>
                        </select>
                        {errors.subject && (
                          <p id="subject-error" className="mt-1.5 text-xs text-red-400">
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label htmlFor="message" className={labelBase}>
                          {t("contact.form.messageLabel")}
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          value={form.message}
                          onChange={handleChange}
                          placeholder={t("contact.form.messagePlaceholder")}
                          className={`${inputBase} resize-none ${errors.message ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20" : ""}`}
                          aria-describedby={errors.message ? "message-error" : undefined}
                        />
                        {errors.message && (
                          <p id="message-error" className="mt-1.5 text-xs text-red-400">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative w-full overflow-hidden rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_-4px_var(--accent-glow,rgba(99,102,241,0.5))] transition-all duration-300 hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
                        whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      >
                        <span className="relative flex items-center justify-center gap-2">
                          {isSubmitting ? (
                            <>
                              <motion.span
                                className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                              />
                              {t("contact.form.submitting")}
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" aria-hidden="true" />
                              {t("contact.form.submit")}
                            </>
                          )}
                        </span>
                      </motion.button>

                      <p className="text-center text-xs text-white/25">{t("contact.form.privacy")}</p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Bottom CTA strip */}
      <Reveal>
        <section className="border-t border-white/5 py-16">
          <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-medium text-white/60">{t("contact.cta.label")}</p>
              <p className="text-lg font-bold text-white mt-0.5">{t("contact.cta.email")}</p>
            </div>
            <motion.a
              href={`mailto:${OWNER_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-6 py-3 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-all duration-200"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {t("contact.cta.button")}
            </motion.a>
          </div>
        </section>
      </Reveal>
    </main>
  );
}