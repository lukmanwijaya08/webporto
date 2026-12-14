"use client";

import React, { useState, useEffect } from "react";
import { Home, User, FolderKanban, Briefcase, Mail } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const items = [
  { href: "#", icon: Home, label: { en: "Home", id: "Beranda" } },
  { href: "#about", icon: User, label: { en: "About", id: "Tentang" } },
  { href: "#projects", icon: FolderKanban, label: { en: "Projects", id: "Proyek" } },
  { href: "#experience", icon: Briefcase, label: { en: "Work", id: "Karier" } },
  { href: "#contact", icon: Mail, label: { en: "Contact", id: "Kontak" } },
];

export default function BottomNav() {
  const { lang } = useLanguage();
  const [active, setActive] = useState("#");

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 160) {
        setActive("#");
        return;
      }
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
        setActive("#contact");
        return;
      }
      const ids = ["about", "projects", "experience", "contact"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) setActive(`#${id}`);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-3 inset-x-3 z-50 pointer-events-none pb-[env(safe-area-inset-bottom)]"
    >
      <div className="max-w-md mx-auto pointer-events-auto grid grid-cols-5 gap-1 p-1.5 rounded-2xl bg-white/85 dark:bg-black/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-[0_10px_30px_rgba(15,23,42,0.12)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[10px] sm:text-[11px] font-medium transition-all min-w-0 ${
                isActive
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate max-w-full">{item.label[lang]}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
