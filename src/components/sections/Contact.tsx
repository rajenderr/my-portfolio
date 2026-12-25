
import {
  ArrowUpRight,
  Mail,
  ExternalLink,
} from "lucide-react";

const profiles = [
  {
    label: "LinkedIn",
    mark: "in",
    description: "Professional profile",
    href: "https://www.linkedin.com/in/rajender-rajan-04890465/",
  },
  {
    label: "GitHub",
    mark: "GH",
    description: "Projects and repositories",
    href: "https://github.com/rajenderr",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#111b30] to-[#0d1423] px-5 py-12 text-center sm:px-10 sm:py-16 md:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-[90px]" />

          <div className="relative">
            <p className="section-label">07 / Get In Touch</p>

            <h2 className="section-title mx-auto max-w-2xl">
              Have a project or opportunity in mind?
            </h2>

            <p className="section-description mx-auto">
              I&apos;m interested in meaningful engineering challenges,
              architecture discussions and opportunities to build scalable
              digital products. Let&apos;s connect and explore how we can
              create something valuable together.
            </p>

            <a
              href="mailto:rajan.gcd@gmail.com"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-indigo-400 sm:mt-9 sm:text-base"
            >
              <Mail size={18} />
              Get In Touch
              <ArrowUpRight size={17} />
            </a>

            <p className="mt-5 text-sm text-slate-500">
              Or email me directly at{" "}
              <a
                href="mailto:rajan.gcd@gmail.com"
                className="break-all text-slate-300 underline decoration-indigo-400/50 underline-offset-4 transition hover:text-indigo-300"
              >
                rajan.gcd@gmail.com
              </a>
            </p>

            <div className="mx-auto mt-9 max-w-lg border-t border-white/10 pt-7">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Connect professionally
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                {profiles.map((profile) => {
                  return (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit my ${profile.label} profile (opens in a new tab)`}
                      className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left transition hover:border-indigo-400/40 hover:bg-indigo-500/[0.05]"
                    >
                      <div className="rounded-lg bg-indigo-500/10 p-3 text-indigo-400 transition group-hover:bg-indigo-500/20">
                        <span className="text-sm font-bold tracking-tight">
                          {profile.mark}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white">
                          {profile.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {profile.description}
                        </p>
                      </div>

                      <ExternalLink
                        size={15}
                        className="shrink-0 text-slate-500 transition group-hover:text-indigo-400"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
