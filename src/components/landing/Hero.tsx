import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [amount, setAmount] = useState(3000);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" });
      gsap.from(".hero-line", {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.12,
        delay: 0.15,
      });
      gsap.from(".hero-sub", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.6 });
      gsap.from(".hero-tag", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        delay: 0.85,
      });
      gsap.from(".hero-cta", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
        delay: 1.1,
      });
      gsap.from(".hero-card", { y: 40, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.7 });

      // Parallax on scroll
      gsap.to(".hero-bg", { yPercent: 25, ease: "none", scrollTrigger: undefined });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY;
      const bg = rootRef.current?.querySelector<HTMLElement>(".hero-bg");
      const card = rootRef.current?.querySelector<HTMLElement>(".hero-card");
      const text = rootRef.current?.querySelector<HTMLElement>(".hero-text");
      if (bg) bg.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      if (card)
        card.style.transform = `translate3d(0, ${y * 0.08}px, 0) perspective(1200px) rotateY(-6deg) rotateX(4deg)`;
      if (text) text.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <section
      ref={rootRef}
      className="relative min-h-screen overflow-hidden pt-32 pb-24 px-6 md:px-10"
    >
      <div className="hero-bg absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgb(8,8,7)]" />
        <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full radial-gold blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div className="hero-text">
          <div className="hero-eyebrow inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-gold text-[11px] uppercase tracking-[0.2em] text-gold mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold-bright)] animate-pulse-gold" />
            Flexible EMI · Zero interest
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-semibold leading-[0.98] text-white">
            <span className="hero-line block">Flexible finance</span>
            <span className="hero-line block">
              for your <span className="gradient-text-gold italic">future.</span>
            </span>
          </h1>
          <p className="hero-sub mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            India's only truly flexible EMI. Pay{" "}
            <span className="text-off-white font-medium">what you want, when you want.</span> Zero
            interest. Zero penalty. Works on any credit card you already own.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "✓ Zero interest",
              "✓ No CIBIL impact",
              "✓ Any credit card",
              "✓ No fixed schedule",
            ].map((t, i) => (
              <span
                key={i}
                className="hero-tag glass-gold text-xs px-3 py-2 rounded-full text-off-white"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#cta" className="hero-cta btn-gold px-7 py-3.5 rounded-lg text-sm">
              Create my account →
            </a>
            <a href="#how" className="hero-cta btn-ghost-gold px-7 py-3.5 rounded-lg text-sm">
              See how it works
            </a>
          </div>
          <div className="hero-cta mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
            <span>🔒 Bank-level encryption</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            <span>No loan created</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            <span>CIBIL score safe</span>
          </div>
        </div>

        {/* Floating glass dashboard */}
        <div className="hero-card glass rounded-2xl p-7 md:p-8 gold-glow preserve-3d hidden lg:block">
          <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-3">
            Your EMI, your rules
          </div>
          <div className="font-display text-2xl text-white leading-tight mb-6">
            How much can you pay
            <br />
            this month?
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>{fmt(100)}</span>
            <span className="text-gold font-semibold text-sm">{fmt(amount)}</span>
            <span>{fmt(10000)}</span>
          </div>
          <input
            type="range"
            min={100}
            max={10000}
            step={100}
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full accent-[var(--gold-bright)]"
          />
          <div className="mt-6 p-5 rounded-xl bg-[rgba(255,255,255,0.02)] border border-white/5">
            <div className="font-display text-4xl gradient-text-gold">{fmt(amount)}</div>
            <div className="text-xs text-muted-foreground mt-1">
              paid this month · ₹0 interest · ₹0 penalty
            </div>
          </div>
          <div className="mt-5 space-y-2.5 text-sm">
            {[
              ["Product price", fmt(10000), ""],
              ["You pay this month", fmt(amount), "text-gold"],
              ["Interest charged", "₹0", "text-emerald-400"],
              ["Penalty", "₹0", "text-emerald-400"],
              ["Outstanding", fmt(Math.max(0, 10000 - amount)), ""],
            ].map(([k, v, cls]) => (
              <div
                key={k}
                className="flex justify-between text-muted-foreground border-b border-white/5 pb-2 last:border-0"
              >
                <span>{k}</span>
                <span className={`text-off-white ${cls}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
