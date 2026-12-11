import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { HeroWaitlist } from "@/components/landing/HeroWaitlist";
import { VirtualDriveSimulator } from "@/components/landing/VirtualDriveSimulator";
import { DownloadSection } from "@/components/landing/DownloadSection";
import { ArchitecturePipeline } from "@/components/landing/ArchitecturePipeline";
import { FeaturesBento } from "@/components/landing/FeaturesBento";
import { Roadmap } from "@/components/landing/Roadmap";
import { FaqSection } from "@/components/landing/FaqSection";
import { Footer } from "@/components/landing/Footer";
import { ScrollRail } from "@/components/landing/ScrollRail";

const title = "HyperDrive — Google Drive and Dropbox on One Windows Drive";
const description =
  "HyperDrive is a free, open-source Windows app that shows Google Drive and Dropbox as one read-only H:\\ drive in File Explorer. Files stream when you open them, with an encrypted local cache and no HyperDrive server handling your files. Join the beta waitlist.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "HyperDrive",
    "virtual drive",
    "cloud storage",
    "Windows File Explorer",
    "WinFsp",
    "Google Drive",
    "Dropbox",
    "open source",
    "mount cloud storage",
    "HTTP range requests",
    "virtual filesystem",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "HyperDrive",
    title,
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export default function HomePage() {
  return (
    // On wide screens the right side is reserved for the scroll rail (see .rail-gutter in globals.css).
    <div className="rail-gutter">
      <ScrollRail />
      <Navbar />

      <main className="relative">
        {/* ── Step 1: Hero + Early Access Waitlist ─────────────────────────── */}
        <HeroWaitlist />

        {/* ── Step 2: Interactive H:\ File Explorer + Range Streaming Telemetry ── */}
        <VirtualDriveSimulator />

        {/* ── Step 3: Core Capabilities Bento Grid (#features) ──────────────── */}
        <FeaturesBento />

        {/* ── Download the Windows installer (#download) ─────────────────────── */}
        <DownloadSection />

        {/* ── Step 3: Interactive System Architecture Pipeline (#architecture) ── */}
        <ArchitecturePipeline />

        {/* ── Step 4: Development Roadmap (#roadmap) ─────────────────────────── */}
        <Roadmap />

        {/* ── Step 4: Technical FAQ (#faq) ───────────────────────────────────── */}
        <FaqSection />
      </main>

      {/* ── Step 4: Bottom Early-Access CTA + Footer ──────────────────────── */}
      <Footer />
    </div>
  );
}
