import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Lock,
  Sparkles,
} from "lucide-react";
import type { MouseEvent } from "react";
import { CheckoutTrustSteps } from "./CheckoutTrustSteps";
import { StripeQrBadge } from "./StripQrBadge";
import { trackCheckoutClick } from "../utils/analytics";

interface PricingSectionProps {
  checkoutUrl: string;
  priceLabel?: string;
  qrSrc?: string;
}

export function PricingSection({
  checkoutUrl,
  priceLabel = "$27",
  qrSrc = "/media/stripeBQ27.png",
}: PricingSectionProps) {
  const numericPrice = Number(priceLabel.replace(/[^0-9.]/g, "")) || 27;

  const handleCheckoutClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    trackCheckoutClick({
      planName: "Lifetime Desktop License",
      price: numericPrice,
      currency: "USD",
      location: "pricing_section",
    });

    window.setTimeout(() => {
      window.location.href = checkoutUrl;
    }, 180);
  };

  return (
    <section id="pricing" className="relative bg-white px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                <span>LIFETIME DESKTOP LICENSE</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Start Reviewing Every Session Properly
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                One payment gets you the desktop app for Windows, macOS, and
                Linux—100% local data storage with no recurring monthly
                subscriptions.
              </p>

              <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>
                    Overview, Metrics, Entries &amp; Journal views with
                    unlimited local trades
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>
                    Trade notes, chart snapshots &amp; free lifetime updates
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-600" />
                  <span>Direct email support</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/60 lg:col-span-5">
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Lifetime License
              </p>
              <div className="mt-3 flex items-baseline justify-center gap-1.5">
                <span className="text-4xl font-extrabold text-slate-900">
                  {priceLabel}
                </span>
                <span className="text-xs text-slate-500">one-time</span>
              </div>
              <p className="mt-1 text-xs font-medium text-blue-600">
                No subscription • Instant download access
              </p>

              <a
                href={checkoutUrl}
                onClick={handleCheckoutClick}
                className="group mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <CreditCard className="h-4 w-4" />
                <span>Buy Lifetime License — {priceLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500">
                <Lock className="h-3.5 w-3.5 text-slate-400" />
                <span>Secure Stripe checkout</span>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-4">
                <StripeQrBadge qrSrc={qrSrc} priceLabel={priceLabel} />
              </div>
            </div>
          </div>

          <CheckoutTrustSteps />
        </div>
      </div>
    </section>
  );
}
