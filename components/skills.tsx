"use client";

import React from "react";
import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { useLanguage } from "@/components/language-provider";

export default function Skills() {
  const { lang } = useLanguage();

  return (
    <section
      id="skills"
      className="py-24 px-5 sm:px-8 bg-[#F8FAFC] dark:bg-black"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {lang === "en" ? "02 — Tech Playground" : "02 — Eksplorasi Teknologi"}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
              {lang === "en" ? "Tools & Technologies" : "Alat & Teknologi"}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
            {lang === "en"
              ? "Drag and bounce the glass capsules — these are the core technologies I work with."
              : "Tarik dan pantulkan kapsul kaca ini — teknologi inti yang saya gunakan."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((group) => (
            <div key={group.category} className="card-3d p-7 space-y-5">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    drag
                    dragConstraints={{ left: -16, right: 16, top: -16, bottom: 16 }}
                    dragElastic={0.35}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.92, y: -3 }}
                    transition={{ type: "spring", stiffness: 320, damping: 18 }}
                    className="touch-pan-y cursor-grab active:cursor-grabbing select-none px-3.5 py-1.5 rounded-full bg-slate-50/90 dark:bg-slate-800/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 shadow-[0_2px_0_0_rgba(15,23,42,0.04)] text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 hover:border-[#4F6D7A]/50 transition-colors"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
