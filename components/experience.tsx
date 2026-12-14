"use client";

import React from "react";
import { experiences } from "@/data/experience";
import { useLanguage } from "@/components/language-provider";

export default function Experience() {
  const { lang } = useLanguage();

  return (
    <section
      id="experience"
      className="py-24 px-5 sm:px-8 bg-[#F8FAFC] dark:bg-black"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {lang === "en" ? "04 — Work Experience" : "04 — Pengalaman Kerja"}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
            {lang === "en" ? "Where I've contributed." : "Perjalanan karier saya."}
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={`${exp.company.en}-${idx}`}
              className="card-3d p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {exp.year}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
                  {exp.position[lang]}
                </h3>
                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {exp.company[lang]}
                </p>
              </div>

              <div className="md:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {exp.description[lang]}
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
