
"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  Database,
  Filter,
  Layers3,
  LayoutDashboard,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";

const stages = [
  {
    number: "01",
    title: "User & Role",
    subtitle: "Buyer / Supplier",
    description:
      "Users sign in to Drupal with their assigned account roles. The role determines which dashboard they can access and which dashboard data is relevant to them.",
    detail:
      "Buyer and supplier users are handled through Drupal user roles and separate dashboard routes.",
    example: "Buyer → /buyers-dashboard | Supplier → /supplier-dashboard",
    status: "Role-based access",
    icon: Users,
    color: "text-cyan-400",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/[0.06]",
  },
  {
    number: "02",
    title: "RFQ Form",
    subtitle: "Custom Drupal form",
    description:
      "The buyer submits a request for quotation through a custom RFQ form.",
    detail:
      "The boisoliz_rfq custom module handles the RFQ form workflow and submission processing.",
    example: "Buyer input → Drupal Form API → RFQ submission",
    status: "Custom module",
    icon: ClipboardList,
    color: "text-violet-400",
    border: "border-violet-400/20",
    background: "bg-violet-400/[0.06]",
  },
  {
    number: "03",
    title: "RFQ Content Storage",
    subtitle: "Drupal content entity",
    description:
      "RFQ submissions are saved as Drupal nodes using the dedicated rfq_submission content type.",
    detail:
      "The implementation moved from an initial custom database storage approach to Drupal content entity storage.",
    example: "Content type: rfq_submission",
    status: "Node-based storage",
    icon: Database,
    color: "text-emerald-400",
    border: "border-emerald-400/20",
    background: "bg-emerald-400/[0.06]",
  },
  {
    number: "04",
    title: "Dashboard Data Layer",
    subtitle: "Custom dashboard module",
    description:
      "The dashboard module retrieves relevant product and RFQ information for the current user's role and category context.",
    detail:
      "The boisoliz_dashboard module provides separate buyer and supplier dashboard routes and dashboard data handling.",
    example: "boisoliz_dashboard → role-aware data retrieval",
    status: "Custom dashboard module",
    icon: Layers3,
    color: "text-amber-400",
    border: "border-amber-400/20",
    background: "bg-amber-400/[0.06]",
  },
  {
    number: "05",
    title: "Role-based Filtering",
    subtitle: "Separate dashboard datasets",
    description:
      "The dashboard data is filtered according to the logged-in user's role rather than presenting identical information to every user.",
    detail:
      "Buyer and supplier dashboard views are separated. The exact query conditions and permission implementation should be documented from the final module code.",
    example: "Current user → role check → relevant dashboard data",
    status: "Role-based data filtering",
    icon: Filter,
    color: "text-pink-400",
    border: "border-pink-400/20",
    background: "bg-pink-400/[0.06]",
  },
  {
    number: "06",
    title: "Dashboard & Insights",
    subtitle: "Buyer / Supplier views",
    description:
      "Each role receives its own dashboard with relevant product and RFQ information, including category-oriented data and visualizations.",
    detail:
      "The dashboard experience includes charts and summaries for products and requests associated with the relevant category context.",
    example: "Buyer dashboard ↔ Supplier dashboard",
    status: "Separate dashboard routes",
    icon: LayoutDashboard,
    color: "text-cyan-400",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/[0.06]",
  },
];

const dashboardViews = {
  buyer: {
    title: "Buyer Dashboard",
    route: "/buyers-dashboard",
    description:
      "A buyer-facing dashboard showing information relevant to the buyer's account and RFQ activity.",
    items: [
      "Buyer-specific RFQ information",
      "Relevant product information",
      "Category-oriented request summaries",
      "Dashboard charts and insights",
    ],
    icon: ClipboardList,
    color: "text-cyan-400",
    border: "border-cyan-400/20",
    background: "bg-cyan-400/[0.06]",
  },
  supplier: {
    title: "Supplier Dashboard",
    route: "/supplier-dashboard",
    description:
      "A supplier-facing dashboard showing information relevant to the supplier's account and category context.",
    items: [
      "Supplier-specific product information",
      "Relevant RFQ information",
      "Category-oriented product summaries",
      "Dashboard charts and insights",
    ],
    icon: Package,
    color: "text-violet-400",
    border: "border-violet-400/20",
    background: "bg-violet-400/[0.06]",
  },
};

export default function RfqDashboardArchitecture() {
  const [activeStage, setActiveStage] = useState(2);
  const [activeRole, setActiveRole] = useState<"buyer" | "supplier">("buyer");

  const selectedStage = stages[activeStage];
  const SelectedIcon = selectedStage.icon;
  const dashboard = dashboardViews[activeRole];
  const DashboardIcon = dashboard.icon;

  return (
    <section className="w-full min-w-0 space-y-8">
      {/* Heading */}
      <div className="text-center">
        <span className="section-label">Application architecture</span>

        <h2 className="section-title">
          RFQ Management & Role-Based Dashboards
        </h2>

        <p className="section-description mx-auto">
          Explore how RFQ submissions move through Drupal content storage
          and are presented through separate buyer and supplier dashboards.
        </p>
      </div>

      {/* Architecture flow */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Layers3 className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-semibold text-white">
                System architecture
              </h3>
              <p className="text-xs text-slate-500">
                RFQ submission and dashboard data flow
              </p>
            </div>
          </div>

          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
            Drupal-based implementation
          </span>
        </div>

        <div className="p-5 md:p-7">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "User & Role",
                subtitle: "Buyer / Supplier",
                icon: Users,
                color: "text-cyan-400",
                border: "border-cyan-400/20",
              },
              {
                title: "RFQ Form",
                subtitle: "Custom Drupal form",
                icon: ClipboardList,
                color: "text-violet-400",
                border: "border-violet-400/20",
              },
              {
                title: "RFQ Content",
                subtitle: "Drupal node storage",
                icon: Database,
                color: "text-emerald-400",
                border: "border-emerald-400/20",
              },
              {
                title: "Dashboard Module",
                subtitle: "Data retrieval",
                icon: BarChart3,
                color: "text-amber-400",
                border: "border-amber-400/20",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="relative">
                  <div
                    className={`h-full rounded-xl border ${item.border} bg-white/[0.03] p-4`}
                  >
                    <Icon className={`mb-3 h-5 w-5 ${item.color}`} />
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.subtitle}
                    </p>
                  </div>

                  {index < 3 && (
                    <ArrowRight className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-500 lg:block" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="my-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-pink-300">
            <Filter className="h-4 w-4" />
            Role-based data filtering
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {(["buyer", "supplier"] as const).map((role) => {
              const view = dashboardViews[role];
              const Icon = view.icon;

              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => setActiveRole(role)}
                  aria-pressed={activeRole === role}
                  className={`rounded-xl border p-5 text-left transition ${
                    activeRole === role
                      ? `${view.border} ${view.background}`
                      : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <Icon className={`h-5 w-5 ${view.color}`} />
                    {activeRole === role && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    )}
                  </div>
                  <p className="font-semibold text-white">{view.title}</p>
                  <p className="mt-1 break-all text-xs text-slate-500">
                    {view.route}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>
                Same underlying RFQ content type, separate role-based
                dashboard data.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive stage explorer */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]">
        <div className="border-b border-white/10 px-5 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
              <WorkflowIcon />
            </div>
            <div>
              <h3 className="font-semibold text-white">
                Explore the implementation
              </h3>
              <p className="text-xs text-slate-500">
                Select a stage to see how the system works
              </p>
            </div>
          </div>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[1fr_0.9fr]">
          <div className="min-w-0 border-b border-white/10 p-4 lg:border-b-0 lg:border-r lg:border-white/10 md:p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Implementation stages
            </p>

            <div className="space-y-2">
              {stages.map((stage, index) => {
                const Icon = stage.icon;
                const active = activeStage === index;

                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStage(index)}
                    aria-pressed={active}
                    className={`flex w-full min-w-0 items-center gap-3 rounded-xl border p-3 text-left transition ${
                      active
                        ? `${stage.border} ${stage.background}`
                        : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111b2d]">
                      <Icon className={`h-5 w-5 ${stage.color}`} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-semibold text-slate-500">
                        STAGE {stage.number}
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-white">
                        {stage.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {stage.subtitle}
                      </p>
                    </div>

                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        active ? stage.color : "text-slate-600"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center p-5 md:p-7">
            <div
              className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border ${selectedStage.border} ${selectedStage.background}`}
            >
              <SelectedIcon className={`h-7 w-7 ${selectedStage.color}`} />
            </div>

            <p className="text-xs font-semibold tracking-widest text-slate-500">
              STAGE {selectedStage.number}
            </p>

            <h4 className="mt-2 text-2xl font-bold text-white">
              {selectedStage.title}
            </h4>

            <p className={`mt-2 text-sm font-medium ${selectedStage.color}`}>
              {selectedStage.subtitle}
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              {selectedStage.description}
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Implementation detail
              </p>
              <p className="text-sm leading-7 text-slate-300">
                {selectedStage.detail}
              </p>
            </div>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#080d18] p-4">
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Technical reference
              </p>
              <code className="break-words text-xs leading-6 text-cyan-300">
                {selectedStage.example}
              </code>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-xs text-emerald-300">
                {selectedStage.status}
              </span>

              <button
                type="button"
                disabled={activeStage === stages.length - 1}
                onClick={() =>
                  setActiveStage((current) =>
                    Math.min(current + 1, stages.length - 1)
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next stage
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Role dashboard explorer */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1220] p-5 md:p-7">
        <div className="mb-6">
          <span className="section-label">Role-based experience</span>
          <h3 className="mt-2 text-xl font-bold text-white">
            Two Roles. Two Dashboard Experiences.
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Switch between the buyer and supplier views to explore their
            distinct dashboard responsibilities.
          </p>
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveRole("buyer")}
            aria-pressed={activeRole === "buyer"}
            className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
              activeRole === "buyer"
                ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                : "border-white/10 text-slate-400 hover:bg-white/[0.04]"
            }`}
          >
            Buyer
          </button>

          <button
            type="button"
            onClick={() => setActiveRole("supplier")}
            aria-pressed={activeRole === "supplier"}
            className={`rounded-lg border px-4 py-2.5 text-sm font-semibold transition ${
              activeRole === "supplier"
                ? "border-violet-400/30 bg-violet-400/10 text-violet-300"
                : "border-white/10 text-slate-400 hover:bg-white/[0.04]"
            }`}
          >
            Supplier
          </button>
        </div>

        <div
          className={`rounded-xl border ${dashboard.border} ${dashboard.background} p-5`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#0b1220]">
                <DashboardIcon className={`h-5 w-5 ${dashboard.color}`} />
              </div>
              <div>
                <h4 className="font-semibold text-white">
                  {dashboard.title}
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  {dashboard.route}
                </p>
              </div>
            </div>

            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
              Role-specific view
            </span>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-300">
            {dashboard.description}
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {dashboard.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2 rounded-lg border border-white/10 bg-[#0b1220]/50 p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span className="text-xs leading-5 text-slate-300">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <p className="text-xs leading-6 text-slate-400">
            Dashboard routes and data presentation are separated by user
            role. Actual field-level access and query conditions should
            always be enforced by Drupal server-side access and data
            retrieval logic.
          </p>
        </div>
      </div>

      <p className="text-center text-xs leading-6 text-slate-500">
        Architecture represents the implemented custom RFQ and dashboard
        modules. Dashboard cards illustrate functional areas, not live
        production data or measured business metrics.
      </p>
    </section>
  );
}

function WorkflowIcon() {
  return <Layers3 className="h-5 w-5 text-violet-400" />;
}
