"use client";

import React from "react";
import { Code2, Layout, Sparkles, Gauge } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const services = [
  {
    icon: Code2,
    title: { en: "Web Development", id: "Pengembangan Web" },
    description: {
      en: "Building scalable, full-stack web applications with clean architecture using Next.js, React, and Laravel.",
      id: "Membangun aplikasi web full-stack yang skalabel dengan arsitektur rapi menggunakan Next.js, React, dan Laravel.",
    },
  },
  {
    icon: Layout,
    title: { en: "Frontend Development", id: "Pengembangan Frontend" },
    description: {
      en: "Crafting responsive, accessible, and interactive user interfaces with modern React and TypeScript.",
      id: "Merancang antarmuka pengguna yang responsif, aksesibel, dan interaktif dengan React dan TypeScript modern.",
    },
  },
  {
    icon: Sparkles,
    title: { en: "UI Implementation", id: "Implementasi UI" },
    description: {
      en: "Translating design systems and mockups into pixel-accurate, maintainable Tailwind CSS components.",
      id: "Menerjemahkan design system dan mockup menjadi komponen Tailwind CSS yang presisi dan mudah dirawat.",
    },
  },
  {
    icon: Gauge,
    title: { en: "Website Optimization", id: "Optimasi Website" },
    description: {
      en: "Improving Core Web Vitals, loading speed, SEO structure, and overall user experience.",
      id: "Meningkatkan Core Web Vitals, kecepatan muat, struktur SEO, dan pengalaman pengguna secara menyeluruh.",
    },
  },
];

export default function Services() {
  const { lang } = useLanguage();

  return (
    <section
      id="services"
      className="py-24 px-5 sm:px-8 bg-[#F1F5F9]/70 dark:bg-black"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {lang === "en" ? "05 — What I Can Do" : "05 — Layanan"}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
            {lang === "en"
              ? "How I can help your team."
              : "Bagaimana saya dapat membantu Anda."}
          </h2>
        </div>

        <div className="hidden sm:flex items-center justify-between px-6 py-3.5 rounded-2xl bg-white/70 dark:bg-[#141C24]/70 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 text-xs font-mono text-slate-600 dark:text-slate-300">
          <span>01. DESIGN</span>
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700 mx-4" />
          <span>02. FRONTEND</span>
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700 mx-4" />
          <span>03. API INTEGRATION</span>
          <span className="flex-1 h-px bg-slate-200 dark:bg-slate-700 mx-4" />
          <span>04. OPTIMIZATION</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title.en} className="card-3d p-8 space-y-4">
                <div className="w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  {service.title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {service.description[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
