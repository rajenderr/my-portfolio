
"use client";

import { motion } from "framer-motion";
import {
  Server,
  Code2,
  Cloud,
  Workflow,
} from "lucide-react";

import { skills } from "@/data/skills";

const iconMap = {
  server: Server,
  code: Code2,
  cloud: Cloud,
  workflow: Workflow,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="section border-t border-white/5 bg-[#0b1220]"
    >
      <div className="container">
        <p className="section-label">04 / Technical Skills</p>

        <h2 className="section-title">
          The tools behind the solutions.
        </h2>

        <p className="section-description">
          A practical toolkit spanning backend engineering, modern frontend
          development, cloud delivery and application integration.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = iconMap[skill.icon as keyof typeof iconMap];

            return (
              <motion.article
                key={skill.category}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className="rounded-xl border border-white/10 bg-[#111827] p-6 transition hover:border-indigo-400/40 sm:p-7"
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="rounded-lg bg-indigo-500/10 p-3 text-indigo-400">
                    {Icon ? <Icon size={22} /> : null}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold">
                      {skill.category}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {skill.items.length} technologies and disciplines
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300"
                    >
                      {item}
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
