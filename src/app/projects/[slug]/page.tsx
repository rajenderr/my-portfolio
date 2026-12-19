
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache"; 
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Lightbulb,
  Target,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArchitectureDiagram from "@/components/projects/ArchitectureDiagram";
import { caseStudies } from "@/data/case-studies";
import HeadlessArchitecture from "@/components/projects/HeadlessArchitecture";
import ApiExplorer from "@/components/projects/ApiExplorer";
import FrontendRenderingDemo from "@/components/projects/FrontendRenderingDemo";
import ReactCodeShowcase from "@/components/projects/ReactCodeShowcase";
import McpWorkflowDemo from "@/components/projects/McpWorkflowDemo";
import RfqDashboardArchitecture from "@/components/projects/RfqDashboardArchitecture";
import RfqSubmissionDemo from "@/components/projects/RfqSubmissionDemo";
import CloudInfrastructureArchitecture from "@/components/projects/CloudInfrastructureArchitecture";

async function getCaseStudy(slug: string) {
  "use cache";
  cacheLife("days");

  return caseStudies.find((item) => item.slug === slug);
}
type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getCaseStudy(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.summary,
  };
}

function ProjectLoading() {
  return (
    <div className="container mx-auto max-w-6xl px-6 py-24">
      <div className="animate-pulse space-y-5">
        <div className="h-4 w-32 rounded bg-white/10" />
        <div className="h-12 w-3/4 rounded bg-white/10" />
        <div className="h-5 w-1/2 rounded bg-white/10" />
        <div className="h-40 rounded-2xl bg-white/10" />
      </div>
    </div>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;

  const project = await getCaseStudy(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-6xl px-6">
      {/* Back Navigation */}
      <Link
        href="/#projects"
        className="mb-10 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={16} />
        Back to Projects
      </Link>

      {/* Project Hero */}
      <section className="mb-16">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300">
            {project.category}
          </span>

          <span className="text-sm text-slate-500">
            Case Study {project.number}
          </span>
        </div>

        <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          {project.title}
        </h1>

        <p className="mb-6 max-w-3xl text-xl leading-relaxed text-slate-300">
          {project.subtitle}
        </p>

        <p className="max-w-3xl leading-relaxed text-slate-400">
          {project.summary}
        </p>
      </section>

      {/* Project Overview */}
      <section className="mb-16 grid gap-8 md:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-5 flex items-center gap-3">
            <Target className="text-cyan-400" size={22} />
            <h2 className="text-2xl font-semibold">Project Overview</h2>
          </div>

          <p className="leading-8 text-slate-400">{project.overview}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-5 flex items-center gap-3">
            <Code2 className="text-cyan-400" size={22} />
            <h2 className="text-2xl font-semibold">Technologies</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-slate-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="mb-16">
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            System Design
          </p>

          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Architecture & Workflow
          </h2>

          <p className="max-w-3xl leading-relaxed text-slate-400">
            Explore the major components and how they work together
            to support the solution.
          </p>
        </div>

        {slug === "headless-drupal-architecture" ? (
          <HeadlessArchitecture />
          ) : (
          <ArchitectureDiagram steps={project.architecture} />
        )}
      </section>
      {/* Cloud Infrastructure Architecture */}
      {slug === "cloud-infrastructure-cicd" && (
        <section className="mb-16 w-full min-w-0">
          <CloudInfrastructureArchitecture />
        </section>
      )}
      {slug === "drupal-canvas-ai-integration" && (
        <section className="mb-16 w-full min-w-0">
          <McpWorkflowDemo />
        </section>
      )}  
      {/* RFQ & Dashboard Architecture */}
      {slug === "rfq-business-dashboards" && (
        <section className="mb-16 w-full min-w-0">
          <RfqDashboardArchitecture />
        </section>
      )}
      {/* RFQ Submission Demonstration */}
      {slug === "rfq-business-dashboards" && (
        <section className="mb-16 w-full min-w-0">
          <RfqSubmissionDemo />
        </section>
      )}
      {/* Challenge and Solution */}
      <section className="mb-16 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-rose-400/10 bg-rose-400/[0.04] p-8">
          <div className="mb-6 flex items-center gap-3">
            <Target className="text-rose-400" size={22} />
            <h2 className="text-2xl font-semibold">The Challenge</h2>
          </div>

          <ul className="space-y-4">
            {project.challenge.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-300">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.04] p-8">
          <div className="mb-6 flex items-center gap-3">
            <Lightbulb className="text-cyan-400" size={22} />
            <h2 className="text-2xl font-semibold">The Solution</h2>
          </div>

          <ul className="space-y-4">
            {project.solution.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-300">
                <CheckCircle2 className="mt-1 shrink-0 text-cyan-400" size={18} />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {/* Interactive API Explorer - Full Width */}
      {slug === "headless-drupal-architecture" && (
        <section className="mb-16 w-full min-w-0">
          <ApiExplorer />
        </section>
      )}  
      {/* Frontend Rendering Demonstration */}
      {slug === "headless-drupal-architecture" && (
        <section className="mb-16 w-full min-w-0">
          <FrontendRenderingDemo />
        </section>
      )}
      {/* React Implementation Showcase */}
      {slug === "headless-drupal-architecture" && (
        <section className="mb-16 w-full min-w-0">
          <ReactCodeShowcase />
        </section>
      )}
      {/* Responsibilities */}
      <section className="mb-16">
        <h2 className="mb-8 text-3xl font-bold">My Responsibilities</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          {project.responsibilities.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-5"
            >
              <CheckCircle2 className="mt-1 shrink-0 text-cyan-400" size={18} />
              <p className="leading-relaxed text-slate-300">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Decisions */}
      <section className="mb-16">
        <h2 className="mb-8 text-3xl font-bold">Engineering Decisions</h2>

        <div className="space-y-4">
          {project.decisions.map((decision, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="mb-3 text-lg font-semibold text-cyan-300">
                {decision.title}
              </h3>

              <p className="leading-relaxed text-slate-400">
                {decision.explanation}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section className="mb-16">
        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Results & Impact
          </p>

          <h2 className="text-3xl font-bold">Project Outcomes</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {project.outcomes.map((outcome, index) => (
            <div
              key={index}
              className="rounded-xl border border-emerald-400/10 bg-emerald-400/[0.04] p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <CheckCircle2 className="text-emerald-400" size={20} />
                <span className="font-semibold text-emerald-300">
                  Outcome {index + 1}
                </span>
              </div>

              <p className="leading-relaxed text-slate-300">{outcome}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Implementation Note */}
      {project.statusNote && (
        <section className="mb-16 rounded-xl border border-amber-400/20 bg-amber-400/[0.04] p-6">
          <h2 className="mb-3 font-semibold text-amber-300">
            Implementation Note
          </h2>

          <p className="text-sm leading-relaxed text-slate-400">
            {project.statusNote}
          </p>
        </section>
      )}

      {/* Back to Projects */}
      <section className="border-t border-white/10 pt-10">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
        >
          Explore more projects
          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </Link>
      </section>
    </div>
  );
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#080d18] pb-20 pt-28 text-slate-100">
        <Suspense fallback={<ProjectLoading />}>
          <ProjectContent params={params} />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
