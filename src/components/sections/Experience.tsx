
"use client";

import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  CloudCog,
  Layers3,
  Users,
} from "lucide-react";

const experienceAreas = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Developing and maintaining web applications, backend functionality, custom features and integrations.",
    capabilities: ["PHP", "Drupal", "JavaScript", "API development"],
  },
  {
    icon: Layers3,
    title: "Platform & Solution Architecture",
    description:
      "Working with application architecture, decoupled platforms, technical design and integration approaches.",
    capabilities: [
      "Drupal architecture",
      "Headless solutions",
      "System integration",
    ],
  },
  {
    icon: CloudCog,
    title: "Cloud & DevOps",
    description:
      "Supporting application delivery, infrastructure configuration, deployment automation and production operations.",
    capabilities: ["AWS", "CI/CD", "Acquia Pipelines", "Cloudflare"],
  },
  {
    icon: Users,
    title: "Technical Leadership",
    description:
      "Connecting requirements with implementation decisions and supporting reliable, maintainable engineering delivery.",
    capabilities: [
      "Technical planning",
      "Problem solving",
      "Solution delivery",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section border-t border-white/5 bg-[#0b1220]"
    >
      <div className="container">
        <p className="section-label">02 / Professional Experience</p>

        <div className="mt-5 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="section-title">
              Over a decade of building and delivering technology.
            </h2>

            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-indigo-400/20 bg-indigo-500/[0.07] px-5 py-4">
              <BriefcaseBusiness
                size={26}
                className="shrink-0 text-indigo-400"
              />
              <div>
                <p className="text-3xl font-bold tracking-tight text-white">
                  10+
                </p>
                <p className="text-sm text-slate-400">
                  Years of professional experience
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              Experience across engineering, platform development and
              technology delivery, with a growing focus on architecture,
              integration and end-to-end solution ownership.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {experienceAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="rounded-xl border border-white/10 bg-[#111827] p-6"
                >
                  <div className="mb-5 inline-flex rounded-lg bg-indigo-500/10 p-3 text-indigo-400">
                    <Icon size={22} />
                  </div>

                  <h3 className="text-lg font-semibold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.capabilities.map((capability) => (
                      <span
                        key={capability}
                        className="rounded-md border border-white/10 px-2.5 py-1.5 text-xs text-slate-300"
                      >
                        {capability}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
