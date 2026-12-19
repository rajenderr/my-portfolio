
"use client";

import { useState } from "react";
import {
  Bot,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Layers3,
  MessageSquareText,
  Network,
  Server,
  Workflow,
  Zap,
} from "lucide-react";

const workflowSteps = [
  {
    number: "01",
    title: "User Prompt",
    subtitle: "Natural language instruction",
    description:
      "The user describes the page or content they want to create through the AI coding client.",
    detail:
      "The prompt can describe a page objective, content requirements, or a desired layout. Prompt interpretation and page-generation behaviour are part of the workflow being explored.",
    example: "Create a landing page using available Canvas components.",
    status: "Workflow concept",
    verified: false,
    icon: MessageSquareText,
    color: "text-cyan-400",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/[0.06]",
  },
  {
    number: "02",
    title: "Codex MCP Client",
    subtitle: "AI client integration",
    description:
      "Codex connects to the configured Drupal Canvas MCP server and can discover its exposed capabilities.",
    detail:
      "The local Codex environment was configured with a Drupal Canvas MCP server entry. The connection was subsequently tested and the available MCP tools and resources were listed.",
    example: "Codex → configured drupal-canvas MCP connection",
    status: "Configured and tested",
    verified: true,
    icon: Bot,
    color: "text-violet-400",
    border: "border-violet-400/20",
    background: "bg-violet-400/[0.06]",
  },
  {
    number: "03",
    title: "STDIO Transport",
    subtitle: "Client-server communication",
    description:
      "The MCP client and server communicate through the configured standard input/output transport.",
    detail:
      "The Drupal MCP server was started locally through DDEV and Drush using STDIO transport. This provides a local communication channel between Codex and the server process.",
    example: "Codex MCP client ⇄ STDIO ⇄ Drupal MCP server",
    status: "Verified locally",
    verified: true,
    icon: Network,
    color: "text-emerald-400",
    border: "border-emerald-400/20",
    background: "bg-emerald-400/[0.06]",
  },
  {
    number: "04",
    title: "Drupal MCP Server",
    subtitle: "Tool and resource exposure",
    description:
      "The Drupal MCP server exposes supported tools and resources that the connected client can discover and use.",
    detail:
      "The local Drupal Canvas MCP server was started with the canvas_agent account. Codex was able to discover the MCP tools and resources exposed by the server.",
    example: "MCP discovery → tools and resources",
    status: "Tools and resources verified",
    verified: true,
    icon: Server,
    color: "text-amber-400",
    border: "border-amber-400/20",
    background: "bg-amber-400/[0.06]",
  },
  {
    number: "05",
    title: "Canvas Capabilities",
    subtitle: "Components and templates",
    description:
      "The AI client can explore the Canvas capabilities made available through the MCP integration.",
    detail:
      "The development workflow includes discovering Canvas components and targets through MCP tools. These capabilities can inform the structure of a page-building request.",
    example: "Component discovery · Target discovery · Tool invocation",
    status: "Discovery tested",
    verified: true,
    icon: Layers3,
    color: "text-pink-400",
    border: "border-pink-400/20",
    background: "bg-pink-400/[0.06]",
  },
  {
    number: "06",
    title: "Drupal Canvas Page",
    subtitle: "Page-building workflow",
    description:
      "The intended outcome is a Drupal Canvas page assembled using available components and the requested content.",
    detail:
      "Prompt-driven page creation is the next workflow to validate end to end. The diagram represents the intended outcome, not a claim that every prompt automatically generates a completed page.",
    example: "Prompt → component selection → page structure → validation",
    status: "Experimental workflow",
    verified: false,
    icon: Database,
    color: "text-cyan-400",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/[0.06]",
  },
];

export default function McpWorkflowDemo() {
  const [activeStep, setActiveStep] = useState(1);

  const selectedStep = workflowSteps[activeStep];
  const SelectedIcon = selectedStep.icon;

  return (
    <section className="w-full min-w-0 space-y-8">
      {/* Heading */}
      <div className="text-center">
        <span className="section-label">MCP integration workflow</span>

        <h2 className="section-title">
          How Codex Connects with Drupal Canvas
        </h2>

        <p className="section-description mx-auto">
          Explore the communication flow between the AI client,
          local MCP server and Drupal Canvas capabilities.
        </p>
      </div>

      {/* Connection summary */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-violet-400/20 bg-violet-400/[0.05] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Bot className="h-4 w-4 text-violet-400" />
            <span className="text-xs font-semibold text-white">
              AI Client
            </span>
          </div>
          <p className="text-sm font-medium text-violet-300">Codex</p>
          <p className="mt-1 text-xs text-slate-500">
            MCP client configured
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Network className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-semibold text-white">
              Transport
            </span>
          </div>
          <p className="text-sm font-medium text-emerald-300">STDIO</p>
          <p className="mt-1 text-xs text-slate-500">
            Local communication
          </p>
        </div>

        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
          <div className="mb-2 flex items-center gap-2">
            <Server className="h-4 w-4 text-cyan-400" />
            <span className="text-xs font-semibold text-white">
              MCP Server
            </span>
          </div>
          <p className="text-sm font-medium text-cyan-300">
            Drupal Canvas
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tools and resources exposed
          </p>
        </div>
      </div>

      {/* Interactive workflow */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl shadow-black/20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Workflow className="h-5 w-5 text-cyan-400" />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Interactive MCP Workflow
              </h3>
              <p className="text-xs text-slate-500">
                Select a stage to explore its responsibility
              </p>
            </div>
          </div>

          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
            Local integration tested
          </span>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Stage selector */}
          <div className="min-w-0 border-b border-white/10 p-5 lg:border-b-0 lg:border-r lg:border-white/10 md:p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Workflow stages
              </p>
              <span className="text-xs text-slate-500">
                {workflowSteps.length} stages
              </span>
            </div>

            <div className="space-y-2">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;

                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className={`flex w-full min-w-0 items-center gap-3 rounded-xl border p-3 text-left transition ${
                      isActive
                        ? `${step.border} ${step.background}`
                        : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111b2d] ${step.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold text-slate-500">
                          STAGE {step.number}
                        </span>

                        {step.verified ? (
                          <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <span className="rounded bg-amber-400/10 px-1.5 py-0.5 text-[9px] text-amber-300">
                            Concept / Experimental
                          </span>
                        )}
                      </div>

                      <p className="mt-1 truncate text-sm font-semibold text-white">
                        {step.title}
                      </p>

                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {step.subtitle}
                      </p>
                    </div>

                    <ChevronRight
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? step.color : "text-slate-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected stage detail */}
          <div className="flex min-w-0 flex-col justify-center p-5 md:p-7">
            <div
              className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border ${selectedStep.border} ${selectedStep.background}`}
            >
              <SelectedIcon className={`h-7 w-7 ${selectedStep.color}`} />
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold tracking-widest text-slate-500">
                STAGE {selectedStep.number}
              </span>

              {selectedStep.verified ? (
                <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                  Verified
                </span>
              ) : (
                <span className="rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-medium text-amber-300">
                  Experimental / Conceptual
                </span>
              )}
            </div>

            <h4 className="text-2xl font-bold text-white">
              {selectedStep.title}
            </h4>

            <p className={`mt-2 text-sm font-medium ${selectedStep.color}`}>
              {selectedStep.subtitle}
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              {selectedStep.description}
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Implementation detail
              </p>

              <p className="text-sm leading-7 text-slate-300">
                {selectedStep.detail}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#080d18] p-4">
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Workflow reference
              </p>

              <code className="break-words text-xs leading-6 text-cyan-300">
                {selectedStep.example}
              </code>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                {selectedStep.status}
              </span>

              <button
                type="button"
                disabled={activeStep === workflowSteps.length - 1}
                onClick={() =>
                  setActiveStep((current) =>
                    Math.min(current + 1, workflowSteps.length - 1)
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next stage
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Protocol explanation */}
        <div className="grid gap-3 border-t border-white/10 bg-white/[0.02] p-5 md:grid-cols-3 md:px-7">
          <div className="flex items-start gap-3">
            <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
            <div>
              <p className="text-xs font-semibold text-white">
                Tool discovery
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Client discovers available server tools.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Zap className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
            <div>
              <p className="text-xs font-semibold text-white">
                Tool invocation
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Client can invoke supported tools with arguments.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Database className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="text-xs font-semibold text-white">
                Drupal capabilities
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Server provides access to supported Canvas functionality.
              </p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-xs leading-6 text-slate-500">
        Based on the local Drupal Canvas MCP and Codex configuration.
        Prompt-driven page creation is shown as an experimental workflow
        until the complete process is validated.
      </p>
    </section>
  );
}
