"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import ThemeToggle from "@/components/theme-toggle";

const navLinks = [
  { href: "#about", label: { en: "About", id: "Tentang" } },
  { href: "#skills", label: { en: "Playground", id: "Teknologi" } },
  { href: "#projects", label: { en: "Projects", id: "Proyek" } },
  { href: "#experience", label: { en: "Experience", id: "Pengalaman" } },
  { href: "#services", label: { en: "Services", id: "Layanan" } },
  { href: "#contact", label: { en: "Contact", id: "Kontak" } },
];

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.href.slice(1));
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) current = `#${id}`;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-4 pointer-events-none">
      <div
        className={`max-w-6xl mx-auto pointer-events-auto flex items-center justify-between px-5 py-2.5 rounded-full transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-black/80 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-[0_8px_30px_rgb(15,23,42,0.06)]"
            : "bg-white/60 dark:bg-black/60 backdrop-blur-sm border border-black/[0.05] dark:border-white/[0.08]"
        }`}
      >
        <a
          href="#"
          className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-slate-100"
        >
          Lukman.
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                }`}
              >
                {link.label[lang]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            aria-label="Open command palette"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-mono font-medium bg-white/80 dark:bg-slate-800/80 border border-black/[0.08] dark:border-white/[0.1] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <span>⌘K</span>
          </button>

          <ThemeToggle />

          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/80 dark:bg-slate-800/80 border border-black/[0.08] dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {lang === "en" ? "EN / ID" : "ID / EN"}
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-full bg-white/80 dark:bg-slate-800/80 border border-black/[0.08] dark:border-white/[0.1] text-slate-800 dark:text-slate-200"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 pointer-events-auto rounded-2xl bg-white/95 dark:bg-[#141C24]/95 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] shadow-lg p-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                active === link.href
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {link.label[lang]}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
