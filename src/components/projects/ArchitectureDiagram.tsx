
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Layers3 } from "lucide-react";

type ArchitectureStep = {
  label: string;
  description: string;
};

type ArchitectureDiagramProps = {
  steps: ArchitectureStep[];
};

export default function ArchitectureDiagram({
  steps,
}: ArchitectureDiagramProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0b1220] p-5 sm:p-8">
      <div className="mb-7 flex items-center gap-3">
        <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400">
          <Layers3 size={21} />
        </div>

        <div>
          <h3 className="font-semibold text-white">
            Solution architecture
          </h3>
          <p className="text-xs text-slate-500">
            Conceptual system flow
          </p>
        </div>
      </div>

      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-2">
        {steps.map((step, index) => (
          <div
            key={`${step.label}-${index}`}
            className="flex flex-1 flex-col items-center md:flex-row"
          >
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.55,
                delay: index * 0.14,
              }}
              className="w-full flex-1 rounded-xl border border-indigo-400/20 bg-[#111827] p-4 text-center transition hover:border-indigo-400/60 hover:bg-[#17223b]"
            >
              <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/15 font-mono text-sm font-semibold text-indigo-300">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h4 className="text-sm font-semibold text-white">
                {step.label}
              </h4>

              <p className="mt-2 text-xs leading-5 text-slate-400">
                {step.description}
              </p>
            </motion.div>

            {index < steps.length - 1 && (
              <div className="flex h-9 items-center justify-center text-indigo-400 md:w-9">
                <ArrowDown className="md:hidden" size={18} />

                <ArrowRight className="hidden md:block" size={18} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-500">
        <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-400" />
        Architecture layers revealed progressively as you scroll.
      </div>
    </div>
  );
}
