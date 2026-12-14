"use client";

import React from "react";
import { useLanguage } from "@/components/language-provider";

const stats = [
  { value: "3+", label: { en: "Years Experience", id: "Tahun Pengalaman" } },
  { value: "15+", label: { en: "Projects Completed", id: "Proyek Selesai" } },
  { value: "10+", label: { en: "Technologies", id: "Teknologi" } },
  { value: "10+", label: { en: "Happy Clients", id: "Klien Puas" } },
];

export default function About() {
  const { lang } = useLanguage();

  return (
    <section
      id="about"
      className="py-24 px-5 sm:px-8 bg-[#F1F5F9]/70 dark:bg-black"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
            {lang === "en" ? "01 — About" : "01 — Tentang"}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 leading-tight">
            {lang === "en"
              ? "Crafting clean code & thoughtful interfaces."
              : "Merangkai kode rapi & antarmuka yang nyaman."}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 pt-1">
            {lang === "en"
              ? "Informatics / Computer Science • Semarang, Indonesia"
              : "Informatika • Semarang, Indonesia"}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            <p>
              {lang === "en"
                ? "I am a Full-Stack Web Developer passionate about building modern, fast, and user-friendly digital products. With a strong foundation in both frontend aesthetics and backend architecture, I bridge the gap between design and engineering."
                : "Saya adalah Pengembang Web Full-Stack yang bersemangat membangun produk digital modern, cepat, dan ramah pengguna. Dengan fondasi kuat di sisi estetika frontend maupun arsitektur backend, saya menjembatani desain dan rekayasa perangkat lunak."}
            </p>
            <p>
              {lang === "en"
                ? "My approach emphasizes maintainable code, responsive layouts, and subtle interactions that make every application feel effortless to use."
                : "Pendekatan saya mengutamakan kode yang mudah dirawat, tata letak responsif, dan interaksi halus yang membuat setiap aplikasi terasa ringan digunakan."}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div key={stat.label.en} className="card-3d p-5">
                <div className="font-display tabular-nums text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50">
                  {stat.value}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
