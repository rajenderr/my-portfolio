
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GitBranch,
  Workflow,
  Package,
  CheckCircle2,
  Cloud,
  Globe,
  Network,
  Server,
  Database,
  HardDrive,
  Activity,
} from "lucide-react";

const workflows = [
  {
    id: "cicd",
    label: "CI/CD Pipeline",
    description: "Source control and build validation",
    color: "cyan",
    steps: [
      {
        title: "Git Repository",
        subtitle: "Source control",
        description:
          "Application code and Composer configuration are maintained in Git.",
        detail: "Git · Branch management",
        icon: GitBranch,
      },
      {
        title: "Acquia Pipelines",
        subtitle: "Build orchestration",
        description:
          "A pipeline configuration defines the build workflow and execution environment.",
        detail: "Pipelines YAML · PHP 8.3",
        icon: Workflow,
      },
      {
        title: "Composer Validation",
        subtitle: "Dependency checks",
        description:
          "Validate Composer configuration and install the required project dependencies.",
        detail: "Composer validate · Composer install",
        icon: Package,
      },
      {
        title: "Build Execution",
        subtitle: "Build verification",
        description:
          "Execute the configured build steps and inspect the pipeline result.",
        detail: "Build logs · Job status",
        icon: CheckCircle2,
      },
    ],
  },
  {
    id: "infrastructure",
    label: "Cloud Infrastructure",
    description: "Traffic flow and application hosting",
    color: "violet",
    steps: [
      {
        title: "Cloudflare",
        subtitle: "DNS and edge services",
        description:
          "Manage domain DNS and SSL/TLS configuration at the edge.",
        detail: "DNS · SSL/TLS",
        icon: Globe,
      },
      {
        title: "Application Load Balancer",
        subtitle: "Traffic routing",
        description:
          "Route incoming application traffic through the AWS load-balancing layer.",
        detail: "AWS · ALB",
        icon: Network,
      },
      {
        title: "EC2 Instance",
        subtitle: "Application host",
        description:
          "Run the Linux-based application hosting environment.",
        detail: "AWS EC2 · Ubuntu",
        icon: Server,
      },
      {
        title: "Apache and Drupal",
        subtitle: "Web application",
        description:
          "Serve the Drupal application through the configured web server.",
        detail: "Apache · Drupal · PHP",
        icon: Cloud,
      },
    ],
  },
  {
    id: "backup",
    label: "Backup Automation",
    description: "Database and code backup workflow",
    color: "emerald",
    steps: [
      {
        title: "Backup Script",
        subtitle: "Automation entry point",
        description:
          "Run the configured backup script for the application environment.",
        detail: "Shell script · Cron",
        icon: Workflow,
      },
      {
        title: "Database Backup",
        subtitle: "Data protection",
        description:
          "Prepare a database backup as part of the backup process.",
        detail: "Database export",
        icon: Database,
      },
      {
        title: "Code Backup",
        subtitle: "Application files",
        description:
          "Prepare the application code backup for storage.",
        detail: "Code archive",
        icon: Package,
      },
      {
        title: "Amazon S3",
        subtitle: "Backup destination",
        description:
          "Upload the generated database and code backups to the configured S3 bucket.",
        detail: "AWS S3 · Backup storage",
        icon: HardDrive,
      },
    ],
  },
];

const colorStyles = {
  cyan: {
    label: "text-cyan-300",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/[0.05]",
    icon: "text-cyan-400",
    line: "from-cyan-400/70 to-cyan-400/10",
    number: "bg-cyan-400/10 text-cyan-300",
  },
  violet: {
    label: "text-violet-300",
    border: "border-violet-400/20",
    background: "bg-violet-400/[0.05]",
    icon: "text-violet-400",
    line: "from-violet-400/70 to-violet-400/10",
    number: "bg-violet-400/10 text-violet-300",
  },
  emerald: {
    label: "text-emerald-300",
    border: "border-emerald-400/20",
    background: "bg-emerald-400/[0.05]",
    icon: "text-emerald-400",
    line: "from-emerald-400/70 to-emerald-400/10",
    number: "bg-emerald-400/10 text-emerald-300",
  },
};

export default function CloudInfrastructureArchitecture() {
  const [activeWorkflow, setActiveWorkflow] = useState("cicd");

  const workflow =
    workflows.find((item) => item.id === activeWorkflow) ?? workflows[0];

  const styles =
    colorStyles[workflow.color as keyof typeof colorStyles];

  return (
    <section className="w-full min-w-0 space-y-8">
      <div className="text-center">
        <span className="section-label">Cloud engineering</span>
        <h2 className="section-title">
          Infrastructure, Delivery & Operations
        </h2>
        <p className="section-description mx-auto">
          Explore the separate workflows used for build automation,
          application hosting and backup operations.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Cloud className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">
                Cloud Engineering Workflows
              </h3>
              <p className="text-xs text-slate-500">
                Interactive architecture explorer
              </p>
            </div>
          </div>

          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
            Three workstreams
          </span>
        </div>

        {/* Workflow selector */}
        <div className="grid gap-2 border-b border-white/10 p-4 sm:grid-cols-3 md:p-5">
          {workflows.map((item, index) => {
            const active = activeWorkflow === item.id;
            const itemStyles =
              colorStyles[item.color as keyof typeof colorStyles];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWorkflow(item.id)}
                aria-pressed={active}
                className={`rounded-xl border p-4 text-left transition ${
                  active
                    ? `${itemStyles.border} ${itemStyles.background}`
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-semibold tracking-widest text-slate-500">
                    WORKFLOW 0{index + 1}
                  </span>
                  {active && (
                    <CheckCircle2 className={`h-4 w-4 ${itemStyles.icon}`} />
                  )}
                </div>

                <p
                  className={`text-sm font-semibold ${
                    active ? itemStyles.label : "text-slate-300"
                  }`}
                >
                  {item.label}
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active workflow */}
        <div className="p-5 md:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={workflow.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div className="mb-6">
                <p
                  className={`text-xs font-semibold uppercase tracking-widest ${styles.label}`}
                >
                  Selected workflow
                </p>
                <h4 className="mt-2 text-xl font-semibold text-white">
                  {workflow.label}
                </h4>
                <p className="mt-2 text-sm text-slate-400">
                  {workflow.description}
                </p>
              </div>

              <div className="relative space-y-3">
                {workflow.steps.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <motion.div
                      key={`${workflow.id}-${step.title}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.08,
                      }}
                      className={`relative rounded-xl border ${styles.border} ${styles.background} p-4 md:p-5`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${styles.border} bg-[#0b1220]`}
                        >
                          <Icon className={`h-5 w-5 ${styles.icon}`} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-[10px] font-semibold tracking-widest ${styles.label}`}
                            >
                              STAGE 0{index + 1}
                            </span>
                            <span className="text-[10px] text-slate-500">
                              {step.subtitle}
                            </span>
                          </div>

                          <h5 className="mt-1 font-semibold text-white">
                            {step.title}
                          </h5>

                          <p className="mt-2 text-xs leading-6 text-slate-400">
                            {step.description}
                          </p>

                          <p className="mt-3 text-[11px] font-medium text-slate-500">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div
                className={`mt-5 flex items-start gap-3 rounded-xl border ${styles.border} bg-white/[0.02] p-4`}
              >
                <Activity className={`mt-0.5 h-4 w-4 shrink-0 ${styles.icon}`} />
                <div>
                  <p className="text-xs font-semibold text-white">
                    Workflow overview
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    {workflow.steps.map((step) => step.title).join(" → ")}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p className="text-center text-xs leading-6 text-slate-500">
        These diagrams group documented CI/CD, infrastructure and backup
        activities into separate workflows. They do not imply an
        unverified deployment integration between the systems.
      </p>
    </section>
  );
}
