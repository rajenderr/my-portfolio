
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-label">5 / Selected Work</p>

        <h2 className="section-title">
          Projects that demonstrate impact.
        </h2>

        <p className="section-description">
          A selection of engineering initiatives across Drupal,
          architecture, frontend development and cloud infrastructure.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-2 md:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="h-full"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group flex h-full flex-col rounded-xl border border-white/10 bg-[#111827] p-5 transition duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:bg-[#151e30] focus-visible:border-indigo-400 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-indigo-400">
                    / {project.number}
                  </span>

                  <ArrowUpRight
                    className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-400"
                    size={20}
                  />
                </div>

                <p className="mt-7 text-xs font-semibold tracking-wider text-indigo-300 uppercase sm:mt-8">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl leading-snug font-bold text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/5 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <span className="text-sm font-semibold text-indigo-400">
                    View case study
                    <span aria-hidden="true" className="ml-2">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
