"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, Clock } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/components/language-provider";

const coreTech = ["Next.js", "React", "TypeScript", "Laravel", "Tailwind CSS"];

export default function Hero() {
  const { lang } = useLanguage();
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date())
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="pt-28 pb-20 md:pt-36 md:pb-28 px-5 sm:px-8 bg-[#F8FAFC] dark:bg-black">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 space-y-7">
          <div className="space-y-3">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08]">
              <span className="relative inline-block">
                {profile.name}
                {/* Subtle hand-drawn SVG underline */}
                <svg
                  viewBox="0 0 180 12"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 w-full h-3 text-slate-400/70 dark:text-slate-500/70"
                >
                  <path
                    d="M3 8.5C45 3.5 115 2.5 177 7.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-slate-600 dark:text-slate-300">
              {profile.role}
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
            {profile.bio[lang]}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium text-sm hover:bg-slate-800 dark:hover:bg-white transition-all shadow-[0_4px_0_0_rgba(15,23,42,0.2)] dark:shadow-[0_4px_0_0_rgba(255,255,255,0.2)] active:translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              <span>{lang === "en" ? "Say Hello" : "Sapa Saya"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="/CV_Lukman.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium text-sm hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{lang === "en" ? "Download CV" : "Unduh CV"}</span>
            </a>
          </div>

          <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="uppercase tracking-wider">
                {lang === "en" ? "Stack" : "Teknologi"}:
              </span>
              {coreTech.map((tech) => (
                <span key={tech} className="text-slate-800 dark:text-slate-200">
                  {tech}
                </span>
              ))}
            </div>

            {time && (
              <div className="hidden sm:inline-flex items-center gap-1.5 font-mono tabular-nums text-[11px] px-2.5 py-1 rounded-full bg-slate-100/80 dark:bg-neutral-900 border border-slate-200/80 dark:border-neutral-800 text-slate-600 dark:text-neutral-300">
                <Clock className="w-3 h-3 text-[#4F6D7A]" />
                <span>SMG {time} WIB</span>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-64 h-80 sm:w-80 sm:h-[400px] lg:w-[360px] lg:h-[440px]">
            <Image
              src={profile.image}
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 360px"
              className="object-contain object-center drop-shadow-[0_24px_30px_rgba(15,23,42,0.18)] dark:drop-shadow-[0_24px_30px_rgba(255,255,255,0.08)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
