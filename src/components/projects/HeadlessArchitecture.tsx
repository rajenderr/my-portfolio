
"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Layers3,
  Monitor,
  Route,
  Workflow,
} from "lucide-react";

const architectureSteps = [
  {
    number: "01",
    title: "Next.js Application",
    subtitle: "Presentation layer",
    description:
      "The Next.js application requests transportation content from Drupal through its custom API endpoint.",
    detail: "React · Next.js · TypeScript",
    icon: Monitor,
    color: "text-cyan-400",
    border: "border-cyan-400/30",
    background: "bg-cyan-400/10",
  },
  {
    number: "02",
    title: "Drupal API Route",
    subtitle: "Request handling",
    description:
      "A custom Drupal endpoint receives the request and passes it through the configured controller logic.",
    detail: "Drupal 11 · Routing · Controller",
    icon: Route,
    color: "text-emerald-400",
    border: "border-emerald-400/30",
    background: "bg-emerald-400/10",
  },
  {
    number: "03",
    title: "Transportation Serializer",
    subtitle: "Data transformation",
    description:
      "The custom serializer prepares transportation entity data for the API response.",
    detail: "PHP · Custom Serializer · JSON",
    icon: Layers3,
    color: "text-violet-400",
    border: "border-violet-400/30",
    background: "bg-violet-400/10",
  },
  {
    number: "04",
    title: "JSON API Response",
    subtitle: "Data exchange",
    description:
      "Drupal returns structured JSON that the Next.js application can consume.",
    detail: "HTTP · JSON",
    icon: Database,
    color: "text-amber-400",
    border: "border-amber-400/30",
    background: "bg-amber-400/10",
  },
  {
    number: "05",
    title: "Next.js Rendering",
    subtitle: "User interface",
    description:
      "The application uses the returned data to render the transportation experience.",
    detail: "React Components · UI",
    icon: Code2,
    color: "text-pink-400",
    border: "border-pink-400/30",
    background: "bg-pink-400/10",
  },
];

export default function HeadlessArchitecture() {
  return (
    <section className="space-y-8">
      <div className="text-center">
        <span className="section-label">System architecture</span>
        <h2 className="section-title">
          From Drupal CMS to Next.js
        </h2>
        <p className="section-description mx-auto">
          A headless architecture connecting Drupal content management
          with a modern React-based presentation layer.
        </p>
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-12 left-7 top-12 w-px bg-gradient-to-b from-cyan-400 via-violet-400 to-pink-400 opacity-40 md:left-9" />

        <div className="space-y-5">
          {architectureSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="relative flex gap-4 md:gap-6"
              >
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#111b2d] md:h-[72px] md:w-[72px]">
                  <Icon className={`h-6 w-6 md:h-7 md:w-7 ${step.color}`} />
                </div>

                <div
                  className={`flex-1 rounded-2xl border ${step.border} ${step.background} p-4 md:p-5`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`text-xs font-semibold tracking-widest ${step.color}`}>
                      STAGE {step.number}
                    </span>
                    <span className="text-xs text-slate-400">
                      {step.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {step.description}
                  </p>

                  <p className="mt-3 text-xs font-medium text-slate-400">
                    {step.detail}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#111b2d] p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Workflow className="h-4 w-4 text-cyan-400" />
          Data flow
        </div>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Next.js request → Drupal route/controller → custom serializer
          → JSON response → Next.js rendering.
        </p>
      </div>

      <p className="text-center text-xs text-slate-500">
        Conceptual architecture based on the implemented integration.
        Exact request handling and rendering strategy should be documented
        from the project source code.
      </p>
    </section>
  );
}
