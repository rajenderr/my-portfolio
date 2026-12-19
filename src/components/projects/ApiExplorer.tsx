
"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Play,
  RefreshCw,
  Server,
  Terminal,
} from "lucide-react";

const endpoint = "https://api.example.com/api/content/123";

const requestText = `GET /api/content/123 HTTP/1.1
Host: api.example.com
Accept: application/json
Content-Type: application/json`;

const responseData = {
  success: true,
  data: {
    id: 123,
    type: "article",
    title: "Building Modern Digital Experiences",
    slug: "modern-digital-experiences",
    status: "published",
    category: {
      id: 5,
      name: "Technology",
    },
    author: {
      name: "Example Author",
    },
    updatedAt: "2026-12-18T10:30:00Z",
  },
};

const responseText = JSON.stringify(responseData, null, 2);

function JsonCode({ value }: { value: string }) {
  const tokenPattern =
    /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\b\d+(?:\.\d+)?\b)/g;

  return (
    <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
      <code>
        {value.split("\n").map((line, lineIndex) => {
          const parts = line.split(tokenPattern);

          return (
            <div key={lineIndex} className="min-h-7">
              <span className="mr-5 inline-block w-5 select-none text-right text-slate-600">
                {lineIndex + 1}
              </span>

              {parts.map((part, partIndex) => {
                if (!part) return null;

                let color = "text-slate-300";

                if (/^".*"$/.test(part)) {
                  const position = line.indexOf(part) + part.length;
                  const isKey = line.slice(position).trimStart().startsWith(":");
                  color = isKey ? "text-cyan-300" : "text-emerald-300";
                } else if (/^(true|false|null)$/.test(part)) {
                  color = "text-violet-300";
                } else if (/^-?\d/.test(part)) {
                  color = "text-amber-300";
                }

                return (
                  <span key={partIndex} className={color}>
                    {part}
                  </span>
                );
              })}
            </div>
          );
        })}
      </code>
    </pre>
  );
}

export default function ApiExplorer() {
  const [activeTab, setActiveTab] = useState<"request" | "response">(
    "request"
  );
  const [responseVisible, setResponseVisible] = useState(false);
  const [copied, setCopied] = useState<"request" | "response" | null>(
    null
  );

  async function copyText(
    text: string,
    type: "request" | "response"
  ) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(type);

      window.setTimeout(() => {
        setCopied(null);
      }, 1800);
    } catch {
      setCopied(null);
    }
  }

  function runExample() {
    setResponseVisible(true);
    setActiveTab("response");
  }

  function resetExplorer() {
    setResponseVisible(false);
    setActiveTab("request");
    setCopied(null);
  }

  const currentText =
    activeTab === "request" ? requestText : responseText;

  return (
    <section className="w-full space-y-8">
      <div className="text-center">
        <span className="section-label">API communication</span>

        <h2 className="section-title">
          Explore the Request & Response
        </h2>

        <p className="section-description mx-auto">
          See how a frontend application communicates with an API,
          receives structured data and prepares it for rendering.
        </p>
      </div>

      <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] shadow-2xl shadow-black/20">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <Terminal className="h-5 w-5 text-cyan-400" />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                API Playground
              </h3>
              <p className="text-xs text-slate-500">
                Interactive request simulator
              </p>
            </div>
          </div>

          <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs font-medium text-amber-300">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
            Simulation mode
          </span>
        </div>

        {/* Endpoint */}
        <div className="border-b border-white/10 p-5 md:px-7">
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Request endpoint
          </label>

          <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#080d18] p-3 sm:flex-row sm:items-center">
            <div className="flex shrink-0 items-center gap-2">
              <span className="rounded-md bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-400">
                GET
              </span>
            </div>

            <code className="min-w-0 flex-1 break-all text-xs text-slate-300 sm:text-sm">
              {endpoint}
            </code>

            <button
              type="button"
              onClick={() => copyText(endpoint, "request")}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/5"
            >
              {copied === "request" ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
              Copy URL
            </button>
          </div>
        </div>

        {/* Tabs and actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 md:px-7">
          <div className="flex gap-1 rounded-lg bg-[#080d18] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("request")}
              className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                activeTab === "request"
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Request
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("response")}
              disabled={!responseVisible}
              className={`rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
                activeTab === "response"
                  ? "bg-cyan-400/15 text-cyan-300"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Response
              {responseVisible && (
                <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => copyText(currentText, activeTab)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/5"
            >
              {copied === activeTab ? (
                <Check size={14} />
              ) : (
                <Copy size={14} />
              )}
              Copy
            </button>

            <button
              type="button"
              onClick={resetExplorer}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/5"
            >
              <RefreshCw size={14} />
              Reset
            </button>
          </div>
        </div>

        {/* Workspace */}
        <div className="grid min-w-0 lg:grid-cols-2">
          {/* Request panel */}
          <div className="min-w-0 border-b border-white/10 lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <Server className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-semibold text-white">
                  Request
                </span>
              </div>

              <span className="text-xs text-slate-500">
                HTTP · Headers
              </span>
            </div>

            <div className="min-h-[280px]">
              <div className="flex items-center gap-2 border-b border-white/5 px-5 py-3">
                <span className="rounded bg-emerald-400/10 px-2 py-1 text-[10px] font-bold text-emerald-400">
                  GET
                </span>
                <span className="text-xs text-slate-400">
                  Request details
                </span>
              </div>

              <pre className="overflow-x-auto p-5 font-mono text-xs leading-7 text-slate-300">
                <code>{requestText}</code>
              </pre>
            </div>
          </div>

          {/* Response panel */}
          <div className="min-w-0">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-violet-400" />
                <span className="text-sm font-semibold text-white">
                  Response
                </span>
              </div>

              {responseVisible ? (
                <span className="rounded-md bg-emerald-400/10 px-2 py-1 text-xs font-medium text-emerald-400">
                  200 OK
                </span>
              ) : (
                <span className="text-xs text-slate-500">
                  Awaiting request
                </span>
              )}
            </div>

            {responseVisible ? (
              <div className="min-h-[280px]">
                <div className="flex flex-wrap items-center gap-3 border-b border-white/5 px-5 py-3">
                  <span className="text-xs text-slate-400">
                    application/json
                  </span>
                  <span className="text-xs text-slate-600">
                    Illustrative payload
                  </span>
                </div>

                <JsonCode value={responseText} />
              </div>
            ) : (
              <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10">
                  <Database className="h-6 w-6 text-violet-400" />
                </div>

                <div>
                  <p className="font-medium text-slate-300">
                    No response yet
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500">
                    Run the example to see how the API response
                    is represented as JSON.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom action bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 bg-white/[0.02] px-5 py-5 md:flex-row md:items-center md:justify-between md:px-7">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <Code2 className="h-4 w-4 text-cyan-400" />
              Ready to simulate?
            </div>
            <p className="mt-1 text-xs text-slate-500">
              This example uses local sample data. No network request is sent.
            </p>
          </div>

          <button
            type="button"
            onClick={runExample}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            <Play size={16} fill="currentColor" />
            Run Example
          </button>
        </div>
      </div>

      {/* Explanation */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10">
            <Server className="h-4 w-4 text-cyan-400" />
          </div>
          <h4 className="mb-2 text-sm font-semibold text-white">
            1. Request
          </h4>
          <p className="text-xs leading-6 text-slate-400">
            The frontend sends an HTTP request for the required content.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-400/10">
            <Database className="h-4 w-4 text-violet-400" />
          </div>
          <h4 className="mb-2 text-sm font-semibold text-white">
            2. Processing
          </h4>
          <p className="text-xs leading-6 text-slate-400">
            The API retrieves content and prepares a structured payload.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <h4 className="mb-2 text-sm font-semibold text-white">
            3. Response
          </h4>
          <p className="text-xs leading-6 text-slate-400">
            The frontend consumes JSON data and uses it to render the UI.
          </p>
        </div>
      </div>

      <p className="text-center text-xs leading-5 text-slate-500">
        Demonstration only. The endpoint, headers and response payload
        are illustrative and do not represent a live API.
      </p>
    </section>
  );
}
