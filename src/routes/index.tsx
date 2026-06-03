import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import {
  HowItWorks,
  Features,
  Stats,
  Testimonials,
  FAQ,
  CTA,
  Footer,
} from "@/components/landing/Sections";

// Heavy, browser-only visuals are split into their own async chunks and only
// mounted on the client so three.js stays out of the critical bundle and SSR.
const Scene3D = lazy(() => import("@/components/Scene3D"));
const Particles2D = lazy(() => import("@/components/Particles2D"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FlexTenure — Flexible EMI on Any Credit Card" },
      {
        name: "description",
        content:
          "India's only truly flexible EMI. Pay what you want, when you want. Zero interest. Zero penalty. Works on any credit card you already own.",
      },
      {
        property: "og:title",
        content: "FlexTenure — Flexible EMI on Any Credit Card",
      },
      {
        property: "og:description",
        content: "Pay what you want, when you want. Zero interest. Any credit card.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <main className="relative text-off-white overflow-x-hidden">
      {mounted && (
        <Suspense fallback={null}>
          <Scene3D />
          <Particles2D />
        </Suspense>
      )}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,transparent_0%,rgba(8,8,7,0.55)_60%,rgba(8,8,7,0.85)_100%)]" />
      <Nav />
      <Hero />
      <HowItWorks />
      <Features />
      <Stats />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
