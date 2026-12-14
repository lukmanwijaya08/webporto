"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  User,
  Cpu,
  FolderKanban,
  Briefcase,
  Layers,
  Mail,
  SunMoon,
  Globe,
  Download,
  Copy,
  Check,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/components/language-provider";
import { profile } from "@/data/profile";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const actions = [
    {
      label: lang === "en" ? "Go to About" : "Ke Tentang Saya",
      icon: User,
      onSelect: () => navigate("#about"),
    },
    {
      label: lang === "en" ? "Go to Tech Playground" : "Ke Eksplorasi Teknologi",
      icon: Cpu,
      onSelect: () => navigate("#skills"),
    },
    {
      label: lang === "en" ? "Go to Selected Projects" : "Ke Proyek Pilihan",
      icon: FolderKanban,
      onSelect: () => navigate("#projects"),
    },
    {
      label: lang === "en" ? "Go to Experience" : "Ke Pengalaman Kerja",
      icon: Briefcase,
      onSelect: () => navigate("#experience"),
    },
    {
      label: lang === "en" ? "Go to Services" : "Ke Layanan",
      icon: Layers,
      onSelect: () => navigate("#services"),
    },
    {
      label: lang === "en" ? "Go to Contact" : "Ke Kontak",
      icon: Mail,
      onSelect: () => navigate("#contact"),
    },
    {
      label:
        resolvedTheme === "dark"
          ? lang === "en"
            ? "Switch to Light Mode"
            : "Ubah ke Mode Terang"
          : lang === "en"
          ? "Switch to Dark Mode"
          : "Ubah ke Mode Gelap",
      icon: SunMoon,
      onSelect: () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        setOpen(false);
      },
    },
    {
      label: lang === "en" ? "Switch Language (ID)" : "Ganti Bahasa (EN)",
      icon: Globe,
      onSelect: () => {
        toggleLang();
        setOpen(false);
      },
    },
    {
      label: copied
        ? lang === "en"
          ? "Email Copied!"
          : "Email Disalin!"
        : lang === "en"
        ? `Copy Email (${profile.email})`
        : `Salin Email (${profile.email})`,
      icon: copied ? Check : Copy,
      onSelect: copyEmail,
    },
    {
      label: lang === "en" ? "Download CV (PDF)" : "Unduh CV (PDF)",
      icon: Download,
      onSelect: () => {
        window.open("/CV_Lukman.pdf", "_blank");
        setOpen(false);
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: -8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white/90 dark:bg-[#141C24]/90 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Type a command or search..."
                    : "Ketik perintah atau cari..."
                }
                className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">
                  {lang === "en" ? "No commands found." : "Perintah tidak ditemukan."}
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={item.onSelect}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <Icon className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
