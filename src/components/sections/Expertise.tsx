
"use client";

import { motion } from "framer-motion";
import {
  Blocks,
  Cable,
  Database,
  Gauge,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const expertise = [
  {
    icon: Blocks,
    title: "Drupal Engineering",
    description:
      "Custom Drupal development, content architecture, reusable modules, Drupal Commerce and enterprise CMS capabilities.",
    tags: ["Drupal 10/11", "Custom Modules", "Commerce", "Views"],
  },
  {
    icon: Layers3,
    title: "Headless & Frontend Solutions",
    description:
      "Decoupled application experiences that connect Drupal backends with modern frontend frameworks.",
    tags: ["React", "Next.js", "TypeScript", "REST"],
  },
  {
    icon: Cable,
    title: "API & System Integration",
    description:
      "Designing and implementing integrations that allow platforms and services to exchange information reliably.",
    tags: ["REST APIs", "Integrations", "Serialisation", "MCP"],
  },
  {
    icon: Database,
    title: "Search & Data Experiences",
    description:
      "Building content discovery and data-driven experiences using structured content and search technologies.",
    tags: ["Search API", "Elasticsearch", "Facets", "Views"],
  },
  {
    icon: Gauge,
    title: "Cloud & Delivery Engineering",
    description:
      "Supporting deployment workflows, cloud infrastructure, backups and production troubleshooting.",
    tags: ["AWS", "Docker", "CI/CD", "Acquia Pipelines"],
  },
  {
    icon: ShieldCheck,
    title: "Technical Design & Quality",
    description:
      "Making practical architecture decisions with attention to maintainability, security and operational reliability.",
    tags: ["Architecture", "Maintainability", "Reliability"],
  },
];

export default function Expertise() {
  return (
    <section
      id="expertise"
      className="section border-t border-white/5"
    >
      <div className="container">
        <p className="section-label">03 / Core Expertise</p>

        <h2 className="section-title max-w-3xl">
          Engineering capabilities that connect the entire solution.
        </h2>

        <p className="section-description">
          From platform architecture and application development to
          integrations and delivery, I work across the technical areas
          needed to build complete digital solutions.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-xl border border-white/10 bg-[#111827] p-6 transition hover:-translate-y-1 hover:border-indigo-400/40"
              >
                <div className="inline-flex rounded-lg bg-indigo-500/10 p-3 text-indigo-400">
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
