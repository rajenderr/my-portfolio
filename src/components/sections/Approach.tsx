
"use client";

import { motion } from "framer-motion";
import {
  Search,
  Boxes,
  Code2,
  Rocket,
  RefreshCw,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    icon: Search,
    description:
      "Understand business objectives, users, existing systems, constraints and the problem that needs to be solved.",
  },
  {
    number: "02",
    title: "Architect",
    icon: Boxes,
    description:
      "Define the solution structure, technology choices, integrations, data flow and implementation approach.",
  },
  {
    number: "03",
    title: "Engineer",
    icon: Code2,
    description:
      "Build modular, maintainable applications with attention to code quality, security and performance.",
  },
  {
    number: "04",
    title: "Deliver",
    icon: Rocket,
    description:
      "Prepare deployment workflows, validate the solution and support a controlled release into the target environment.",
  },
  {
    number: "05",
    title: "Improve",
    icon: RefreshCw,
    description:
      "Review operational feedback, troubleshoot issues and identify opportunities for continuous improvement.",
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="section border-y border-white/5 bg-[#0b1220]"
    >
      <div className="container">
        <p className="section-label">06 / Engineering Approach</p>

        <h2 className="section-title max-w-3xl">
          A thoughtful process. A dependable solution.
        </h2>

        <p className="section-description">
          Good engineering starts with understanding the problem and
          continues beyond the initial release.
        </p>

        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
                    <Icon size={20} />
                  </div>

                  <span className="font-mono text-sm text-indigo-400">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-lg font-semibold">{step.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
