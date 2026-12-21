import { ShieldCheck, HardDrive, WifiOff } from "lucide-react";

export function PrivacyGuarantee() {
  return (
    <section className="border-b border-slate-200 bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            <ShieldCheck className="h-4 w-4" />
            The App Lives on Your Laptop
          </span>
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Your Trading Data Never Touches the Internet
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 md:text-base">
            Unlike web-based journals that store your private P&amp;L on
            external servers, this app lives natively on your computer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <HardDrive className="mb-3 h-6 w-6 text-blue-600" />
            <h3 className="mb-1 font-semibold text-slate-900">
              100% Local Storage
            </h3>
            <p className="text-sm text-slate-600">
              All trades, charts, and notes are saved directly on your own hard
              drive—never uploaded to any third-party cloud.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <WifiOff className="mb-3 h-6 w-6 text-blue-600" />
            <h3 className="mb-1 font-semibold text-slate-900">
              Works Completely Offline
            </h3>
            <p className="text-sm text-slate-600">
              Once downloaded and installed, the application runs independently
              without requiring an internet connection or login account.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <ShieldCheck className="mb-3 h-6 w-6 text-blue-600" />
            <h3 className="mb-1 font-semibold text-slate-900">
              Total Strategy Privacy
            </h3>
            <p className="text-sm text-slate-600">
              No tracking, no data harvesting, and no external database leaks.
              You own your database file forever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
