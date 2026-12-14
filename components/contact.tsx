"use client";

import React, { useState } from "react";
import { Mail, ArrowUpRight, MessageCircle, Github, Linkedin, Instagram, Copy, Check } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/components/language-provider";

export default function Contact() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const socials = [
    { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
    { label: "GitHub", href: profile.github, icon: Github },
    { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
    { label: "Instagram", href: profile.instagram, icon: Instagram },
  ];

  return (
    <section id="contact" className="py-24 px-5 sm:px-8 bg-[#0F172A] dark:bg-black text-white">
      <div className="max-w-5xl mx-auto space-y-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          {lang === "en" ? "06 — Get in Touch" : "06 — Hubungi Saya"}
        </p>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-2xl">
          {lang === "en"
            ? "Let's build something meaningful together."
            : "Mari bangun sesuatu yang bermakna bersama."}
        </h2>

        <p className="text-slate-300 text-base leading-relaxed max-w-xl">
          {lang === "en"
            ? "Have a project in mind, a question, or just want to say hello? My inbox is always open."
            : "Punya ide proyek, pertanyaan, atau sekadar ingin menyapa? Kotak masuk saya selalu terbuka."}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-900 font-medium text-sm hover:bg-slate-100 transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{lang === "en" ? "Say Hello" : "Sapa Saya"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-white font-medium text-sm hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{lang === "en" ? "Direct Message" : "Pesan Langsung"}</span>
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-slate-200 font-medium text-sm hover:bg-white/10 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#4F6D7A]" />
                <span>{lang === "en" ? "Email Copied" : "Email Disalin"}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>{lang === "en" ? "Copy Email" : "Salin Email"}</span>
              </>
            )}
          </button>
        </div>

        <div className="pt-8 border-t border-white/15 flex flex-wrap gap-6">
          {socials.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Email" ? undefined : "_blank"}
                rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
