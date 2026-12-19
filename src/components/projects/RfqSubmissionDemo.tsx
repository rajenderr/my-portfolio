
"use client";

import { useState, type SyntheticEvent } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Database,
  FileText,
  Package,
  Send,
  ShieldCheck,
} from "lucide-react";

export default function RfqSubmissionDemo() {
  const [product, setProduct] = useState("Organic Wheat Seeds");
  const [category, setCategory] = useState("Agriculture");
  const [quantity, setQuantity] = useState("500");
  const [unit, setUnit] = useState("Kg");
  const [description, setDescription] = useState(
    "Looking for quality products with consistent supply and competitive pricing."
  );

  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function resetDemo() {
    setProduct("Organic Wheat Seeds");
    setCategory("Agriculture");
    setQuantity("500");
    setUnit("Kg");
    setDescription(
      "Looking for quality products with consistent supply and competitive pricing."
    );
    setSubmitted(false);
  }

  return (
    <section className="w-full min-w-0 space-y-8">
      {/* Heading */}
      <div className="text-center">
        <span className="section-label">RFQ submission workflow</span>

        <h2 className="section-title">
          From Buyer Request to Drupal Content
        </h2>

        <p className="section-description mx-auto">
          Explore how a buyer&apos;s quotation request can be captured
          through a custom Drupal form and represented as structured content.
        </p>
      </div>

      {/* Workflow indicators */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-4">
          <ClipboardList className="mb-3 h-5 w-5 text-cyan-400" />
          <p className="text-sm font-semibold text-white">01. RFQ Form</p>
          <p className="mt-1 text-xs text-slate-500">
            Buyer enters request details
          </p>
        </div>

        <div className="rounded-xl border border-violet-400/20 bg-violet-400/[0.05] p-4">
          <Package className="mb-3 h-5 w-5 text-violet-400" />
          <p className="text-sm font-semibold text-white">02. Processing</p>
          <p className="mt-1 text-xs text-slate-500">
            Drupal form submission workflow
          </p>
        </div>

        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4">
          <FileText className="mb-3 h-5 w-5 text-emerald-400" />
          <p className="text-sm font-semibold text-white">03. Content Storage</p>
          <p className="mt-1 text-xs text-slate-500">
            RFQ submission node
          </p>
        </div>
      </div>

      {/* Demo workspace */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
              <ClipboardList className="h-5 w-5 text-cyan-400" />
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Interactive RFQ Form
              </h3>
              <p className="text-xs text-slate-500">
                Sample buyer submission
              </p>
            </div>
          </div>

          <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-xs text-amber-300">
            Portfolio demonstration
          </span>
        </div>

        <div className="grid min-w-0 lg:grid-cols-2">
          {/* Form */}
          <div className="min-w-0 border-b border-white/10 p-5 lg:border-b-0 lg:border-r lg:border-white/10 md:p-7">
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-white">
                Request for Quotation
              </h4>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                Enter sample product requirements to explore the workflow.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="rfq-product"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Product name
                </label>

                <input
                  id="rfq-product"
                  value={product}
                  onChange={(event) => {
                    setProduct(event.target.value);
                    setSubmitted(false);
                  }}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#080d18] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400/50"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rfq-category"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Category
                  </label>

                  <select
                    id="rfq-category"
                    value={category}
                    onChange={(event) => {
                      setCategory(event.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full rounded-lg border border-white/10 bg-[#080d18] px-3 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
                  >
                    <option>Agriculture</option>
                    <option>Industrial</option>
                    <option>Electronics</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rfq-quantity"
                    className="mb-2 block text-xs font-medium text-slate-300"
                  >
                    Required quantity
                  </label>

                  <input
                    id="rfq-quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) => {
                      setQuantity(event.target.value);
                      setSubmitted(false);
                    }}
                    required
                    className="w-full rounded-lg border border-white/10 bg-[#080d18] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-unit"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Unit of measurement
                </label>

                <select
                  id="rfq-unit"
                  value={unit}
                  onChange={(event) => {
                    setUnit(event.target.value);
                    setSubmitted(false);
                  }}
                  className="w-full rounded-lg border border-white/10 bg-[#080d18] px-4 py-3 text-sm text-white outline-none focus:border-cyan-400/50"
                >
                  <option>Kg</option>
                  <option>Metric Ton</option>
                  <option>Pieces</option>
                  <option>Boxes</option>
                  <option>Litres</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="rfq-description"
                  className="mb-2 block text-xs font-medium text-slate-300"
                >
                  Additional requirements
                </label>

                <textarea
                  id="rfq-description"
                  rows={4}
                  value={description}
                  onChange={(event) => {
                    setDescription(event.target.value);
                    setSubmitted(false);
                  }}
                  required
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#080d18] px-4 py-3 text-sm leading-6 text-white outline-none focus:border-cyan-400/50"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Send className="h-4 w-4" />
                Submit Sample RFQ
              </button>

              <p className="text-center text-[11px] leading-5 text-slate-500">
                This demonstration does not send data to a Drupal backend.
              </p>
            </form>
          </div>

          {/* Submission preview */}
          <div className="min-w-0 p-5 md:p-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h4 className="text-lg font-semibold text-white">
                  Submission Preview
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  Illustrative Drupal content representation
                </p>
              </div>

              <FileText className="h-5 w-5 text-emerald-400" />
            </div>

            {submitted ? (
              <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-sm font-semibold text-emerald-300">
                    Demo submission prepared
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">
                    The entered values are displayed as a sample
                    rfq_submission node. No backend request was made.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mb-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs leading-6 text-slate-400">
                  Complete the sample form and select Submit Sample RFQ
                  to preview the structured submission.
                </p>
              </div>
            )}

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d18]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="text-xs font-semibold text-slate-300">
                  Drupal content preview
                </span>
                <span className="rounded bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-300">
                  Node structure
                </span>
              </div>

              <div className="space-y-4 p-4">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Content type
                  </p>
                  <p className="mt-1 font-mono text-xs text-cyan-300">
                    rfq_submission
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Title / Product
                  </p>
                  <p className="mt-1 break-words text-sm text-white">
                    {submitted ? product : "Awaiting submission"}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Category
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {submitted ? category : "—"}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Quantity
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {submitted ? `${quantity} ${unit}` : "—"}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Requirements
                  </p>
                  <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-6 text-slate-400">
                    {submitted ? description : "No submitted description"}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">
                    Submission state
                  </p>
                  <p className="mt-1 font-mono text-xs text-emerald-300">
                    {submitted ? "Demo prepared" : "Awaiting input"}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={resetDemo}
              className="mt-4 w-full rounded-lg border border-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/[0.05]"
            >
              Reset demonstration
            </button>
          </div>
        </div>

        {/* Technical explanation */}
        <div className="grid gap-4 border-t border-white/10 bg-white/[0.02] p-5 md:grid-cols-3 md:px-7">
          <div>
            <ClipboardList className="mb-2 h-4 w-4 text-cyan-400" />
            <p className="text-xs font-semibold text-white">Form handling</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Custom Drupal Form API implementation.
            </p>
          </div>

          <div>
            <ShieldCheck className="mb-2 h-4 w-4 text-violet-400" />
            <p className="text-xs font-semibold text-white">
              Submission processing
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              Server-side validation and submission handling.
            </p>
          </div>

          <div>
            <Database className="mb-2 h-4 w-4 text-emerald-400" />
            <p className="text-xs font-semibold text-white">
              Content persistence
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              RFQ data represented using Drupal node storage.
            </p>
          </div>
        </div>
      </div>

      <p className="text-center text-xs leading-6 text-slate-500">
        Sample fields are illustrative. The original Drupal content fields
        should be confirmed against the actual rfq_submission content type.
      </p>
    </section>
  );
}
