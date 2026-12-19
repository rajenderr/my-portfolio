
"use client";

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Eye,
  FileJson,
  Layers3,
  Monitor,
  Sparkles,
} from "lucide-react";

const article = {
  id: 123,
  title: "Building Modern Digital Experiences",
  slug: "modern-digital-experiences",
  excerpt:
    "Explore how modern web applications combine flexible content management, API-driven architecture and reusable frontend components to create engaging digital experiences.",
  category: "Technology",
  author: "Example Author",
  publishedDate: "December 18, 2026",
  readTime: "6 min read",
  imageLabel: "Digital architecture illustration",
};

const articleJson = JSON.stringify(article, null, 2);

export default function FrontendRenderingDemo() {
  const [activeView, setActiveView] = useState<"data" | "preview">(
    "preview"
  );

  return (
    <section className="w-full min-w-0 space-y-8">
      {/* Section heading */}
      <div className="text-center">
        <span className="section-label">Frontend rendering</span>

        <h2 className="section-title">
          From API Data to User Interface
        </h2>

        <p className="section-description mx-auto">
          See how structured JSON data can be mapped into reusable
          React components and presented as a complete content experience.
        </p>
      </div>

      {/* Transformation flow */}
      <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.06] p-4 text-center">
          <FileJson className="mx-auto mb-2 h-6 w-6 text-cyan-400" />
          <p className="text-sm font-semibold text-white">JSON Data</p>
          <p className="mt-1 text-xs text-slate-500">Structured response</p>
        </div>

        <ArrowRight className="mx-auto hidden h-5 w-5 text-slate-500 md:block" />

        <div className="rounded-xl border border-violet-400/20 bg-violet-400/[0.06] p-4 text-center">
          <Layers3 className="mx-auto mb-2 h-6 w-6 text-violet-400" />
          <p className="text-sm font-semibold text-white">React Mapping</p>
          <p className="mt-1 text-xs text-slate-500">Reusable components</p>
        </div>

        <ArrowRight className="mx-auto hidden h-5 w-5 text-slate-500 md:block" />

        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4 text-center">
          <Monitor className="mx-auto mb-2 h-6 w-6 text-emerald-400" />
          <p className="text-sm font-semibold text-white">Rendered UI</p>
          <p className="mt-1 text-xs text-slate-500">User-facing content</p>
        </div>
      </div>

      {/* Interactive workspace */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl shadow-black/20">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
              <Code2 className="h-5 w-5 text-violet-400" />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                React Rendering Playground
              </h3>
              <p className="text-xs text-slate-500">
                Interactive data transformation example
              </p>
            </div>
          </div>

          <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-300">
            Illustrative example
          </span>
        </div>

        {/* View selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 md:px-7">
          <div className="flex gap-1 rounded-lg bg-[#080d18] p-1">
            <button
              type="button"
              onClick={() => setActiveView("data")}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
                activeView === "data"
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FileJson size={15} />
              JSON Data
            </button>

            <button
              type="button"
              onClick={() => setActiveView("preview")}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
                activeView === "preview"
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Eye size={15} />
              UI Preview
            </button>
          </div>

          <span className="text-xs text-slate-500">
            {activeView === "data"
              ? "Structured content object"
              : "Rendered React component"}
          </span>
        </div>

        {/* Main content */}
        <div className="grid min-w-0 lg:grid-cols-2">
          {/* JSON panel */}
          <div
            className={`min-w-0 border-b border-white/10 lg:border-b-0 lg:border-r lg:border-white/10 ${
              activeView === "preview" ? "hidden lg:block" : ""
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <FileJson className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-semibold text-white">
                  content.json
                </span>
              </div>

              <span className="text-xs text-slate-500">JSON</span>
            </div>

            <pre className="max-h-[460px] overflow-auto p-5 font-mono text-xs leading-7 text-emerald-300">
              <code>{articleJson}</code>
            </pre>
          </div>

          {/* Rendered UI */}
          <div
            className={`min-w-0 ${
              activeView === "data" ? "hidden lg:block" : ""
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <Monitor className="h-4 w-4 text-emerald-400" />
                <span className="text-sm font-semibold text-white">
                  Browser Preview
                </span>
              </div>

              <span className="rounded-md bg-emerald-400/10 px-2 py-1 text-xs text-emerald-400">
                Rendered UI
              </span>
            </div>

            <div className="p-5">
              <article className="overflow-hidden rounded-xl border border-white/10 bg-[#111b2d]">
                <div className="flex aspect-[16/7] items-center justify-center bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-violet-500/20">
                  <div className="text-center">
                    <Sparkles className="mx-auto mb-2 h-10 w-10 text-cyan-300" />
                    <p className="text-xs font-medium tracking-widest text-cyan-200">
                      DIGITAL EXPERIENCES
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Illustrative content artwork
                    </p>
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                      {article.category}
                    </span>

                    <span className="text-xs text-slate-500">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-white">
                    {article.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {article.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs text-slate-500">Written by</p>
                      <p className="mt-1 text-sm font-medium text-slate-200">
                        {article.author}
                      </p>
                    </div>

                    <span className="text-xs text-slate-500">
                      {article.publishedDate}
                    </span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        {/* Bottom explanation */}
        <div className="border-t border-white/10 bg-white/[0.02] px-5 py-5 md:px-7">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400/10">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-white">
                Data-driven component rendering
              </h4>

              <p className="mt-1 text-xs leading-6 text-slate-400">
                The React component receives structured data through
                its props and uses those values to render the title,
                category, description, author and publication details.
                The presentation layer can evolve independently of
                the content management system.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technical highlights */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <FileJson className="mb-3 h-5 w-5 text-cyan-400" />
          <h4 className="mb-2 text-sm font-semibold text-white">
            Structured Data
          </h4>
          <p className="text-xs leading-6 text-slate-400">
            API responses provide structured data that can be consumed
            by the frontend.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <Layers3 className="mb-3 h-5 w-5 text-violet-400" />
          <h4 className="mb-2 text-sm font-semibold text-white">
            Reusable Components
          </h4>
          <p className="text-xs leading-6 text-slate-400">
            Individual React components keep content presentation
            modular and maintainable.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <Monitor className="mb-3 h-5 w-5 text-emerald-400" />
          <h4 className="mb-2 text-sm font-semibold text-white">
            Independent Frontend
          </h4>
          <p className="text-xs leading-6 text-slate-400">
            The presentation layer can evolve without requiring
            the same changes to the CMS.
          </p>
        </div>
      </div>

      <p className="text-center text-xs leading-5 text-slate-500">
        Demonstration only. Sample JSON is mapped directly to a React
        component in this local interactive example.
      </p>
    </section>
  );
}
