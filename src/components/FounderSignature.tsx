import { ExternalLink, ShieldCheck } from "lucide-react";
import { APP_CONFIG } from "../config/links";

interface FounderSignatureProps {
  photoSrc?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export function FounderSignature({
  photoSrc = "/media/founder.jpg",
  linkedinUrl = "https://www.linkedin.com/in/jamal-laqdiem-software-engineer/",
  githubUrl = "https://github.com/jamallaqdiem",
}: FounderSignatureProps) {
  return (
    <section
      id="founder"
      className="border-t border-slate-200 bg-white px-4 py-12 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4 sm:items-center">
            <img
              src={photoSrc}
              alt="Jamal Laqdiem — Software Engineer & Trader"
              className="h-16 w-16 shrink-0 rounded-full border-2 border-white object-cover shadow-md sm:h-20 sm:w-20"
            />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  Built by Jamal Laqdiem
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-700">
                  <ShieldCheck className="h-3 w-3" />
                  UK Software Engineer &amp; Trader
                </span>
              </div>

              <p className="max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
                I built this desktop journal for my own trading—fast, 100%
                offline SQLite storage with zero broker logins, zero API keys,
                and no monthly fees. Every build is signed with SHA-256 hashes
                and supported directly by me.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-slate-900"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href={`mailto:${APP_CONFIG.supportEmail}`}
                className="transition hover:text-blue-600"
              >
                Direct Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
