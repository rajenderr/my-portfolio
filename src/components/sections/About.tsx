
import { ArrowUpRight, Layers3, Network, Cloud, BrainCircuit } from "lucide-react";

const focusAreas = [
  {
    icon: Layers3,
    title: "Enterprise Drupal",
    description:
      "Building structured, extensible Drupal platforms, custom modules and business-focused content solutions.",
  },
  {
    icon: Network,
    title: "Solution Architecture",
    description:
      "Translating business requirements into maintainable architectures, APIs and integration strategies.",
  },
  {
    icon: Cloud,
    title: "Cloud & Delivery",
    description:
      "Working across deployment pipelines, cloud infrastructure, automation and production troubleshooting.",
  },
  {
    icon: BrainCircuit,
    title: "AI-assisted Workflows",
    description:
      "Exploring practical AI integrations, MCP-based workflows and prompt-driven content experiences.",
  },
];

export default function About() {
  return (
    <section id="about" className="section border-t border-white/5">
      <div className="container">
        <p className="section-label">01 / About Me</p>

        <div className="mt-5 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <h2 className="section-title max-w-3xl">
              Connecting business vision with{" "}
              <span className="text-indigo-400">engineering excellence.</span>
            </h2>
          </div>

          <p className="section-description mt-0">
            I am a technology professional with 10+ years of experience
            working across software engineering, digital platforms and
            solution delivery. My focus is on building technology that
            addresses real business needs and can evolve as those needs grow.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#111827] p-7">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
              How I work
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-300">
              I work across the complete solution lifecycle—from understanding
              requirements and evaluating technical options to architecture,
              implementation, deployment and troubleshooting. I value clear
              engineering decisions, maintainable code and collaboration
              between technical teams and business stakeholders.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111827] p-7">
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
              What I focus on
            </p>
            <p className="mt-4 text-sm leading-8 text-slate-300">
              My work and technical interests span enterprise Drupal,
              headless and decoupled applications, frontend engineering,
              API integrations, cloud infrastructure, CI/CD and AI-assisted
              development workflows. I aim to deliver solutions that are
              secure, scalable and practical to maintain.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area) => {
            const Icon = area.icon;

            return (
              <div
                key={area.title}
                className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-indigo-400/40 hover:bg-white/[0.04]"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-lg bg-indigo-500/10 p-3 text-indigo-400">
                    <Icon size={21} />
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-slate-600 transition group-hover:text-indigo-400"
                  />
                </div>

                <h3 className="mt-5 text-lg font-semibold">{area.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
