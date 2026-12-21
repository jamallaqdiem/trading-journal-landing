import { useState } from "react";
import { FEATURES } from "../data/showcaseItems";
import { CheckCircle2, Image as ImageIcon, Maximize2 } from "lucide-react";

interface FeatureShowcaseProps {
  onOpenLightbox: (lightboxIndex: number) => void;
}

export function FeatureShowcase({ onOpenLightbox }: FeatureShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(FEATURES[0].id);

  const activeIndex = Math.max(
    0,
    FEATURES.findIndex((item) => item.id === activeId),
  );
  const activeFeature = FEATURES[activeIndex];
  const ActiveIcon = activeFeature.icon;

  return (
    <section
      id="screens"
      className="border-b border-slate-200 bg-white px-4 py-16 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
              Interactive App Views
            </p>
            <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Four Focused Views in One Desktop App
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500">
            HOVER OR CLICK ANY VIEW BELOW •{" "}
            <span className="font-semibold text-blue-600">
              {activeFeature.label}
            </span>
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-7">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-mono text-xs font-semibold text-blue-700">
                <ActiveIcon className="h-4 w-4" />
                <span>
                  {activeFeature.code} • {activeFeature.label}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                {activeFeature.title}
              </h3>

              <p className="text-sm leading-relaxed text-slate-600">
                {activeFeature.description}
              </p>

              <div className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-800 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                <span>{activeFeature.highlight}</span>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 hover:border-blue-300">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2 text-xs text-slate-500">
                  <span className="font-mono text-[11px] font-medium text-slate-600">
                    {activeFeature.label.toUpperCase()} SCREENSHOT
                  </span>
                  {activeFeature.mediaSrc && (
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(activeIndex)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-600 hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                      Full Screen
                    </button>
                  )}
                </div>

                {activeFeature.mediaSrc ? (
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(activeIndex)}
                    aria-label={`Open ${activeFeature.label} full screen`}
                    className="relative block w-full cursor-zoom-in bg-slate-900 text-left"
                  >
                    <img
                      src={activeFeature.mediaSrc}
                      alt={`${activeFeature.label} view of the trading app`}
                      className="aspect-video w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="pointer-events-none absolute right-3 bottom-3 translate-y-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-lg backdrop-blur-md">
                        <Maximize2 className="h-3.5 w-3.5 text-blue-600" />
                        Click to Zoom
                      </span>
                    </div>
                  </button>
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center bg-slate-100 p-6 text-center">
                    <ImageIcon className="mb-2 h-6 w-6 text-slate-400" />
                    <p className="text-sm font-semibold text-slate-700">
                      {activeFeature.label} Screenshot Slot
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-5">
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {FEATURES.map((item, idx) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveId(item.id)}
                    onFocus={() => setActiveId(item.id)}
                    onClick={() => {
                      setActiveId(item.id);
                      if (isSelected && item.mediaSrc) {
                        onOpenLightbox(idx);
                      }
                    }}
                    className={`group relative flex flex-col overflow-hidden rounded-xl border p-2 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? "border-blue-500 bg-white shadow-md ring-2 ring-blue-100"
                        : "border-slate-200 bg-white hover:border-blue-300"
                    }`}
                  >
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-slate-900">
                      {item.mediaSrc ? (
                        <img
                          src={item.mediaSrc}
                          alt={item.label}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[11px] text-slate-400">
                          {item.label}
                        </div>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between px-1">
                      <span
                        className={`text-xs font-bold transition-colors ${
                          isSelected
                            ? "text-blue-600"
                            : "text-slate-800 group-hover:text-blue-600"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] font-semibold text-blue-600 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        {isSelected ? "ZOOM" : "VIEW"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
