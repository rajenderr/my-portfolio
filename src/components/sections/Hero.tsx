
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Mail,
  Layers3,
  Cloud,
  Code2,
} from "lucide-react";

const highlights = [
  { icon: Layers3, label: "Drupal Architecture" },
  { icon: Code2, label: "Headless Development" },
  { icon: Cloud, label: "Cloud Solutions" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[350px] w-[350px] rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="container relative grid items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-medium text-emerald-300 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Drupal Technical Lead & Solution Architect
          </div>

          <p className="mb-4 text-base text-slate-400 sm:text-lg">
            Hello, I&apos;m a technology professional.
          </p>

          <h1 className="text-4xl leading-[1.12] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Building
            <span className="block text-indigo-400">Scalable</span>
            Digital Solutions.
          </h1>

          <h2 className="mt-6 max-w-2xl text-lg leading-relaxed font-semibold text-slate-200 sm:text-xl">
            Drupal Technical Lead | Solution Architect |
            Headless &amp; Cloud Solutions
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
            I design and develop digital platforms by combining enterprise
            Drupal, modern frontend technologies, headless architecture and
            cloud infrastructure. My focus is on translating complex
            business requirements into reliable, scalable and maintainable
            technology solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-xl border border-indigo-400/20 bg-indigo-500/[0.08] px-4 py-3">
              <span className="text-3xl font-bold tracking-tight text-indigo-300">
                10+
              </span>
              <span className="text-xs leading-5 text-slate-300">
                Years of
                <br />
                Experience
              </span>
            </div>

            <div className="inline-flex flex-col justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <span className="text-sm font-semibold text-white">
                End-to-end
              </span>
              <span className="text-xs text-slate-400">
                Solution Engineering
              </span>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-400 sm:px-6"
            >
              Explore My Work
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-indigo-400 hover:text-indigo-300 sm:px-6"
            >
              Let&apos;s Connect
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-slate-400">
            <Link
              href="/#contact"
              aria-label="Go to contact section"
              className="transition hover:text-indigo-400"
            >
              <Mail size={19} />
            </Link>

            <span className="h-5 w-px bg-white/15" />

            <span className="text-xs sm:text-sm">
              Drupal · React · Next.js · AWS
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="w-full"
        >
          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-br from-[#17223b] to-[#0d1423] p-5 shadow-2xl shadow-indigo-950/30 sm:p-8">
            <div className="mb-7 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-400" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" />
              <span className="h-3 w-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-slate-500">
                architecture.ts
              </span>
            </div>

            <div className="space-y-4 font-mono text-xs leading-7 sm:text-sm">
              <p className="text-purple-300">
                const solution = {"{"}
              </p>

              {[
                ["backend", "Drupal 11"],
                ["frontend", "Next.js"],
                ["architecture", "Headless"],
                ["cloud", "AWS"],
                ["delivery", "CI/CD"],
                ["focus", "Scalability"],
              ].map(([key, value]) => (
                <p key={key} className="pl-4 text-slate-300 sm:pl-5">
                  {key}:{" "}
                  <span className="text-green-300">
                    {`"${value}"`}
                  </span>
                  ,
                </p>
              ))}

              <p className="text-purple-300">{"}"}</p>
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="text-xs tracking-widest text-slate-500 uppercase">
                Engineering mindset
              </p>

              <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                Architecture first. Code with purpose.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3"
                >
                  <Icon size={17} className="shrink-0 text-indigo-400" />
                  <span className="text-xs text-slate-300">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <Link
        href="/#about"
        aria-label="Scroll to about section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-slate-500 transition hover:text-indigo-400 sm:block"
      >
        <ArrowDown className="animate-bounce" />
      </Link>
    </section>
  );
}
