import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import { APP_CONFIG } from "../config/links";

interface CustomBrokerSyncSectionProps {
  contactEmail?: string;
}

export function CustomBrokerSyncSection({
  contactEmail = APP_CONFIG.supportEmail,
}: CustomBrokerSyncSectionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [brokerAndNeed, setBrokerAndNeed] = useState("");
  const [details, setDetails] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const subjectText = `Custom Broker Workflow Inquiry — ${
    brokerAndNeed.trim() || "Trading Journal"
  }`;

  const bodyText = [
    `From: ${email.trim() || "(not provided)"}`,
    `Broker / Platform & Goal: ${brokerAndNeed.trim() || "(not provided)"}`,
    "",
    "Workflow Details / Timeline / Budget:",
    details.trim() || "(not provided)",
  ].join("\n");

  const openDefaultMailApp = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${encodeURIComponent(
      contactEmail,
    )}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(
      bodyText,
    )}`;
    window.location.href = mailtoUrl;
    setStatusMessage(
      "Opened your default mail app (Apple Mail / iPhone Mail / system client).",
    );
  };

  const openGmailCompose = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      contactEmail,
    )}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(
      bodyText,
    )}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setStatusMessage("Opened Gmail compose in a new tab.");
  };

  const copyInquiryToClipboard = async () => {
    const fullText = `To: ${contactEmail}\nSubject: ${subjectText}\n\n${bodyText}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setStatusMessage(
        `Copied inquiry details to clipboard—paste into Apple Mail, iPhone Mail, or ${contactEmail}.`,
      );
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatusMessage(`Copy failed—please email ${contactEmail} directly.`);
    }
  };

  return (
    <section
      id="custom-broker-sync"
      className="border-t border-slate-800/70 px-4 py-14 sm:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-slate-800 bg-[#0c1220]/90 p-6 shadow-xl sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-3">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Need a Custom Broker or Direct Trading Workflow?
              </h3>

              <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                Want your trades entered automatically from your broker instead
                of logging them manually in the form? Reach out to get a
                personalized setup.
              </p>

              <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-emerald-400" />
                  Tailored to your broker &amp; workflow
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                  Scoped transparently before work starts
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsOpen((prev) => !prev);
                  setStatusMessage(null);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-500/20 hover:text-white"
              >
                {isOpen ? (
                  <>
                    <span>Close Form</span>
                    <X className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    <span>Request Custom Setup</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {isOpen && (
            <form
              onSubmit={openDefaultMailApp}
              className="mt-6 space-y-4 border-t border-slate-800/80 pt-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Broker / Platform &amp; Goal
                  </label>
                  <input
                    type="text"
                    required
                    value={brokerAndNeed}
                    onChange={(e) => setBrokerAndNeed(e.target.value)}
                    placeholder="e.g. IBKR, MT5, Binance — sync or workflow"
                    className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Workflow Details, Timeline &amp; Rough Budget
                </label>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell me what you want automated or streamlined and any timeline constraints..."
                  className="w-full resize-none rounded-xl border border-slate-700/80 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-slate-500" />
                  Sends to {contactEmail}
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={copyInquiryToClipboard}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={openGmailCompose}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <span>Gmail Web</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-300"
                  >
                    <span>Open Mail App</span>
                  </button>
                </div>
              </div>

              {statusMessage && (
                <p className="text-xs text-emerald-300">{statusMessage}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
