import { Film, LineChart, Play, Terminal } from "lucide-react";

interface HeroSectionProps {
  videoSrc: string;
  priceLabel?: string;
}

export function HeroSection({
  videoSrc,
  priceLabel = "$27",
}: HeroSectionProps) {
  return (
    <section className="relative border-b border-slate-200 bg-white px-4 pt-12 pb-16 sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-600">
          <Terminal className="h-3.5 w-3.5 text-slate-500" />
          <span className="font-semibold text-slate-800">
            Software Engineer
          </span>
          <span className="text-slate-300">•</span>
          <span>Stocks &amp; Equity</span>
          <span className="text-slate-300">•</span>
          <span className="font-semibold text-blue-600">
            {priceLabel} One-Time
          </span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Most Traders Fail Because They Never{" "}
          <span className="text-blue-600">Track What Went Wrong</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Built by a{" "}
          <strong className="font-semibold text-slate-900">
            software engineer
          </strong>{" "}
          with{" "}
          <strong className="font-semibold text-slate-900">
            5 years of trading experience
          </strong>
          . Track{" "}
          <span className="inline-flex items-baseline gap-1 font-semibold text-slate-900">
            <LineChart className="h-3.5 w-3.5 self-center text-blue-600" />
            <span>stock market</span>
          </span>{" "}
          trades and{" "}
          <strong className="font-semibold text-slate-900">
            equity positions
          </strong>{" "}
          privately on your own computer so repeating mistakes stand out early
          and every session builds real discipline.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#screens"
            className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Play className="h-4 w-4 fill-current" />
            See How It Works
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            Buy Lifetime License ({priceLabel})
          </a>
        </div>
      </div>

      <div id="walkthrough" className="mx-auto mt-12 max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-600">
              <Film className="h-3.5 w-3.5 text-blue-600" />
              <span>WALKTHROUGH // Overview → Metrics → Entries → Journal</span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              {videoSrc ? "Product Walkthrough" : "Ready"}
            </span>
          </div>

          {videoSrc ? (
            <div className="relative overflow-hidden bg-slate-900">
              <video
                src={videoSrc}
                controls
                playsInline
                className="aspect-video w-full object-cover"
              />
            </div>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center bg-slate-50 p-8 text-center">
              <Film className="mb-3 h-8 w-8 text-blue-600" />
              <p className="text-base font-semibold text-slate-900">
                Walkthrough Video Slot Reserved
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
