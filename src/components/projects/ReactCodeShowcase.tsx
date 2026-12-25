
"use client";

import { useState } from "react";
import { Check, Code2, Copy, FileCode2, Layers3 } from "lucide-react";

const examples = {
  model: {
    label: "1. Data Model",
    description: "Define the structure expected by the frontend.",
    code: `export interface Article {
      id: number;
      title: string;
      slug: string;
      excerpt: string;
      category: string;
      author: string;
      publishedDate: string;
      readTime: string;
    }

    export interface ArticleResponse {
      success: boolean;
      data: Article;
    }`,
  },
  component: {
    label: "2. React Component",
    description: "Create a reusable component that receives content through props.",
    code: `type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({
  article,
}: ArticleCardProps) {
  return (
    <article className="article-card">
      <span>{article.category}</span>

      <h2>{article.title}</h2>

      <p>{article.excerpt}</p>

      <div>
        <span>{article.author}</span>
        <span>{article.publishedDate}</span>
      </div>
    </article>
  );
}`,
  },
  usage: {
    label: "3. Component Usage",
    description: "Pass the API response data into the reusable component.",
    code: `type ArticlePageProps = {
      response: ArticleResponse;
    };

    export default function ArticlePage({
      response,
    }: ArticlePageProps) {
      if (!response.success) {
        return <p>Content unavailable.</p>;
      }

      return (
        <main>
          <ArticleCard article={response.data} />
        </main>
      );
    }`,
    },
  };

type ExampleKey = keyof typeof examples;

export default function ReactCodeShowcase() {
  const [activeTab, setActiveTab] = useState<ExampleKey>("model");
  const [copied, setCopied] = useState(false);

  const currentExample = examples[activeTab];

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(currentExample.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function changeTab(tab: ExampleKey) {
    setActiveTab(tab);
    setCopied(false);
  }

  return (
    <section className="w-full min-w-0 space-y-8">
      <div className="text-center">
        <span className="section-label">Under the hood</span>

        <h2 className="section-title">
          Inside the React Implementation
        </h2>

        <p className="section-description mx-auto">
          Explore how TypeScript models API data, reusable React
          components receive props and structured content becomes UI.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl shadow-black/20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-400/10">
              <FileCode2 className="h-5 w-5 text-violet-400" />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                React + TypeScript
              </h3>
              <p className="text-xs text-slate-500">
                Component implementation walkthrough
              </p>
            </div>
          </div>

          <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs text-amber-300">
            Illustrative code
          </span>
        </div>

        <div className="grid min-w-0 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="border-b border-white/10 p-5 lg:border-b-0 lg:border-r lg:border-white/10 md:p-6">
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Implementation steps
            </h4>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => changeTab("model")}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                  activeTab === "model"
                    ? "border-cyan-400/30 bg-cyan-400/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    Data Model
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-400">
                    Define types and expected API fields.
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => changeTab("component")}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                  activeTab === "component"
                    ? "border-violet-400/30 bg-violet-400/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <Layers3 className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    React Component
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-400">
                    Build a reusable content presentation component.
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => changeTab("usage")}
                className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition ${
                  activeTab === "usage"
                    ? "border-emerald-400/30 bg-emerald-400/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05]"
                }`}
              >
                <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span>
                  <span className="block text-sm font-semibold text-white">
                    Component Usage
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-400">
                    Pass structured data into the UI.
                  </span>
                </span>
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <p className="text-xs font-semibold text-slate-300">
                Separation of concerns
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-300">
                Data contracts define the structure, components handle
                presentation, and the page composes the pieces.
              </p>
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  {currentExample.label}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {currentExample.description}
                </p>
              </div>

              <button
                type="button"
                onClick={copyCode}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/5"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy code"}
              </button>
            </div>

            <pre className="max-h-[520px] min-h-[320px] overflow-auto p-5 font-mono text-xs leading-7 text-emerald-300 md:p-6 md:text-sm">
              <code>{currentExample.code}</code>
            </pre>

            <div className="border-t border-white/10 px-5 py-3">
              <p className="text-xs leading-5 text-slate-500">
                Example code for demonstrating the implementation
                pattern. Adapt types and error handling to the actual API.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
