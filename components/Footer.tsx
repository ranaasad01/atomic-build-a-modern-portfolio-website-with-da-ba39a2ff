"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail, ArrowUp } from 'lucide-react';
import { navLinks, OWNER_NAME, OWNER_ROLE } from "@/lib/data";

const socialIcons: Record<string, React.ReactNode> = {
  github: <Github size={18} />,
  linkedin: <Linkedin size={18} />,
  twitter: <Twitter size={18} />,
  mail: <Mail size={18} />,
};

export default function Footer() {
  const t = useTranslations();
  const navT = t.raw("nav") as Record<string, string>;
  const pathname = usePathname();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#") && pathname === "/") {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getLinkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="font-heading text-2xl font-semibold text-[var(--foreground)] hover:text-[var(--primary)] transition-colors duration-200"
            >
              {OWNER_NAME}
            </Link>
            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { key: "github", href: "https://github.com/alexjohnson", label: "GitHub" },
                { key: "linkedin", href: "https://linkedin.com/in/alexjohnson", label: "LinkedIn" },
                { key: "twitter", href: "https://twitter.com/alexjohnsondev", label: "Twitter" },
                { key: "mail", href: "/contact", label: "Email" },
              ].map((social) => (
                <motion.a
                  key={social.key}
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--primary)] hover:border-[var(--primary)]/40 transition-colors duration-200"
                >
                  {socialIcons[social.key]}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              {t("footer.navHeading")}
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.key}
                  href={getLinkHref(link.href)}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-200 w-fit"
                >
                  {navT[link.key] ?? link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact CTA */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              {t("footer.contactHeading")}
            </h3>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {t("footer.contactBody")}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[var(--primary)] text-white hover:bg-[var(--accent)] transition-all duration-200 shadow-[0_0_20px_rgba(168,85,247,0.25)]"
            >
              {t("footer.contactCta")}
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--muted)]">
            {t("footer.copyright", { name: OWNER_NAME, role: OWNER_ROLE })}
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs text-[var(--muted)] hover:text-[var(--primary)] transition-colors duration-200"
            aria-label="Scroll to top"
          >
            {t("footer.backToTop")}
            <ArrowUp size={14} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}