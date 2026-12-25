
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    label: "LinkedIn",
    mark: "in",
    href: "https://www.linkedin.com/in/rajender-rajan-04890465/",
  },
  {
    label: "GitHub",
    mark: "GH",
    href: "https://github.com/rajenderr",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d18] py-8 text-slate-400">
      <div className="container">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-white"
            >
              Portfolio<span className="text-cyan-400">.</span>
            </Link>

            <p className="mt-2 text-xs leading-6 text-slate-300">
              Drupal Technical Lead | Solution Architect
            </p>

            <p className="text-xs text-slate-300">
              Headless &amp; Cloud Solutions
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <a
              href="mailto:rajan.gcd@gmail.com"
              className="inline-flex items-center gap-2 text-sm transition hover:text-indigo-400"
            >
              Contact me
              <ArrowUpRight size={15} />
            </a>

            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${link.label} profile`}
                  title={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-xs font-bold text-slate-400 transition hover:border-indigo-400/40 hover:text-indigo-400"
                >
                  {link.mark}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-white/5 pt-5 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Rajinder Rajan. All rights reserved.</p>

          <p>
            Designed &amp; developed with Next.js, React and Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
