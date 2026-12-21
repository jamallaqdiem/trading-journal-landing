import { useEffect, useState } from "react";
import { APP_CONFIG } from "./config/links";
import { DownloadsPage } from "./components/DownloadsPage";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { PrivacyGuarantee } from "./components/PrivacyGuarantee";
import { FeatureShowcase } from "./components/FeatureShowcase";
import { ChartsAndNotesSection } from "./components/ChartsAndNotesSection";
import { PricingSection } from "./components/PricingSection";
import { Footer } from "./components/Footer";
import { LightboxModal, type LightboxItem } from "./components/LightboxModal";
import { CHART_NOTE_SLIDES, FEATURES } from "./data/showcaseItems";
import { AdPixels } from "./components/tracking/AdPixels";
import { HeatmapTracker } from "./components/tracking/HeatmapTracker";
import { ScrollTracker } from "./components/tracking/ScrollTracker";
import { CustomBrokerSyncSection } from "./components/CustomBrokerSyncSection";
import { FounderSignature } from "./components/FounderSignature";

const VIDEO_SLOT_SRC = "/media/video-add-canva.mp4";
const CHECKOUT_URL = APP_CONFIG.stripePaymentUrl;
const LICENSE_PRICE = "$27";

const LIGHTBOX_ITEMS: LightboxItem[] = [
  ...FEATURES.map((f) => ({
    code: f.code,
    label: f.label,
    title: f.title,
    mediaSrc: f.mediaSrc,
  })),
  ...CHART_NOTE_SLIDES.flatMap((s) => [
    {
      code: s.code,
      label: `${s.label} • Chart`,
      title: s.title,
      mediaSrc: s.mediaSrc,
    },
    {
      code: s.code,
      label: `${s.label} • Notes`,
      title: s.noteTitle,
      mediaSrc: s.notesSrc,
    },
  ]),
];

export function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [hash, setHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (hash === "#/downloads" || hash === "#downloads") {
    return <DownloadsPage />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <AdPixels />
      <AdPixels />
      <HeatmapTracker />
      <ScrollTracker />

      <Header priceLabel={LICENSE_PRICE} />

      <main>
        <HeroSection videoSrc={VIDEO_SLOT_SRC} priceLabel={LICENSE_PRICE} />
        <PrivacyGuarantee />
        <FeatureShowcase onOpenLightbox={setLightboxIndex} />
        <ChartsAndNotesSection
          lightboxOffset={FEATURES.length}
          onOpenLightbox={setLightboxIndex}
        />
        <FounderSignature />
        <PricingSection checkoutUrl={CHECKOUT_URL} priceLabel={LICENSE_PRICE} />
        <CustomBrokerSyncSection />
      </main>

      <Footer />

      <LightboxModal
        items={LIGHTBOX_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + LIGHTBOX_ITEMS.length) % LIGHTBOX_ITEMS.length,
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % LIGHTBOX_ITEMS.length,
          )
        }
      />
    </div>
  );
}

export default App;
