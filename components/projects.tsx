"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Maximize2, X } from "lucide-react";
import { projects } from "@/data/projects";
import { useLanguage } from "@/components/language-provider";

export default function Projects() {
  const { lang } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="py-24 px-5 sm:px-8 bg-[#F1F5F9]/70 dark:bg-black"
    >
      <div className="max-w-6xl mx-auto space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              {lang === "en" ? "03 — Selected Projects" : "03 — Proyek Pilihan"}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50">
              {lang === "en"
                ? "Featured work & digital products."
                : "Karya pilihan & produk digital."}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm">
            {lang === "en"
              ? "Click any project screenshot to inspect it in full detail."
              : "Klik screenshot proyek untuk melihat pratinjau ukuran penuh."}
          </p>
        </div>

        <div className="space-y-10">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <article
                key={project.title}
                className="card-3d group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-5 sm:p-8"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Preview ${project.title}`}
                  className={`lg:col-span-7 relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer text-left ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.1] text-xs font-medium text-slate-900 dark:text-slate-100 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{lang === "en" ? "Preview" : "Pratinjau"}</span>
                  </span>
                </button>

                <div
                  className={`lg:col-span-5 space-y-5 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 border-b border-slate-200/70 dark:border-slate-800 pb-2.5">
                    <span className="uppercase tracking-wider">{project.category}</span>
                    <span>
                      STACK:{project.technologies.length} • 0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description[lang]}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs sm:text-sm font-medium hover:bg-slate-800 dark:hover:bg-white transition-colors"
                      >
                        <span>{lang === "en" ? "Visit Live App" : "Lihat Aplikasi"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl bg-white/95 dark:bg-[#141C24]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h4 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-slate-100">
                    {selectedProject.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedProject.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 relative aspect-[16/10] w-full bg-slate-100 dark:bg-slate-900">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-contain"
                  />
                </div>
                <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
                  <div className="space-y-4">
                    <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#4F6D7A]">
                      {selectedProject.category}
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-prose">
                      {selectedProject.description[lang]}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {selectedProject.demo && (
                      <a
                        href={selectedProject.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium hover:opacity-90 transition-opacity"
                      >
                        <span>{lang === "en" ? "Visit Live App" : "Lihat Aplikasi"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
