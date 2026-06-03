import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.from(el.querySelectorAll("[data-reveal]"), {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
          });
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

export function HowItWorks() {
  const ref = useReveal();
  const steps = [
    {
      n: "01",
      t: "Buy with your card",
      d: "Pick any product at a FlexTenure merchant. Your credit card is charged the product price only. Get the product Day 1. No approval. No CIBIL check.",
    },
    {
      n: "02",
      t: "FlexTenure manages the cycle",
      d: "The platform handles billing automatically each month using your existing card. Notification 3 days before any debit. Full visibility in the app.",
    },
    {
      n: "03",
      t: "Pay what you can, when you can",
      d: "₹5,000 one month. ₹200 the next. Zero if it is a tight month. No interest. No penalty. Tenure extends, never penalises.",
    },
  ];
  return (
    <section ref={ref} id="how" className="relative py-32 px-6 md:px-10 max-w-7xl mx-auto">
      <div data-reveal className="text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
        How it works
      </div>
      <h2
        data-reveal
        className="font-display text-4xl md:text-6xl text-white leading-tight max-w-3xl"
      >
        Three steps.
        <br />
        That is <span className="gradient-text-gold italic">the whole thing.</span>
      </h2>
      <p data-reveal className="mt-5 max-w-xl text-muted-foreground">
        No complicated approval. No hidden steps. No surprises after you sign up.
      </p>
      <div className="mt-16 grid md:grid-cols-3 gap-5">
        {steps.map((s) => (
          <div
            key={s.n}
            data-reveal
            className="group relative p-8 rounded-2xl glass hover:border-[var(--gold-border)] transition-all duration-500 hover:-translate-y-1"
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 radial-gold pointer-events-none" />
            <div className="relative">
              <div className="font-display text-5xl gradient-text-gold mb-6">{s.n}</div>
              <div className="text-lg text-white font-medium mb-3">{s.t}</div>
              <div className="text-sm text-muted-foreground leading-relaxed">{s.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Features() {
  const ref = useReveal();
  const items = [
    {
      i: "💳",
      t: "Any credit card",
      d: "HDFC, ICICI, Axis, SBI, Kotak — every Indian credit card works on Day 1.",
    },
    {
      i: "⚡",
      t: "Zero interest, forever",
      d: "Not a loan. No interest is calculated, charged, or compounded. Anywhere.",
    },
    {
      i: "🛡️",
      t: "CIBIL score safe",
      d: "Nothing reported to any credit bureau. Your score stays untouched.",
    },
    {
      i: "📅",
      t: "No fixed schedule",
      d: "Pay weekly, monthly, randomly. The tenure adjusts to your cashflow.",
    },
    {
      i: "🔒",
      t: "Bank-level security",
      d: "256-bit encryption. PCI DSS compliant. Tokenized card storage.",
    },
    {
      i: "📱",
      t: "Full control in-app",
      d: "Real-time balance, upcoming debits, and pay-anytime — always in your pocket.",
    },
  ];
  return (
    <section ref={ref} id="features" className="relative py-32 px-6 md:px-10 max-w-7xl mx-auto">
      <div data-reveal className="text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
        Built for you
      </div>
      <h2
        data-reveal
        className="font-display text-4xl md:text-6xl text-white leading-tight max-w-3xl"
      >
        Every benefit.
        <br />
        <span className="gradient-text-gold italic">Zero compromises.</span>
      </h2>
      <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((f) => (
          <div
            key={f.t}
            data-reveal
            className="p-7 rounded-2xl bg-ink-2 border border-white/5 hover:border-[var(--gold-border)] transition-all hover:-translate-y-1 duration-500"
          >
            <div className="text-3xl mb-4 inline-flex w-12 h-12 items-center justify-center rounded-xl glass-gold">
              {f.i}
            </div>
            <div className="text-base text-white font-medium mb-2">{f.t}</div>
            <div className="text-sm text-muted-foreground leading-relaxed">{f.d}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  const ref = useReveal();
  const stats = [
    { n: "₹0", l: "Interest you'll ever pay" },
    { n: "0", l: "CIBIL points at risk" },
    { n: "100%", l: "Credit cards supported" },
  ];
  return (
    <section ref={ref} id="stats" className="relative py-24 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.l} data-reveal className="p-10 rounded-2xl glass-gold text-center gold-glow">
            <div className="font-display text-6xl gradient-text-gold leading-none mb-3">{s.n}</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const ref = useReveal();
  const items = [
    {
      q: "I paid ₹300 one month when things were tight. Nothing happened. No call, no penalty, no CIBIL hit. I have never had that with any bank EMI.",
      n: "Rahul M.",
      r: "Software Engineer, Pune",
    },
    {
      q: "My income is irregular. No bank would approve me for EMI. FlexTenure just needed my credit card. Bought a laptop, paying on my own schedule.",
      n: "Priya S.",
      r: "Freelance Designer, Pune",
    },
  ];
  return (
    <section ref={ref} className="relative py-32 px-6 md:px-10 max-w-6xl mx-auto">
      <div data-reveal className="text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
        Voices
      </div>
      <h2 data-reveal className="font-display text-4xl md:text-5xl text-white max-w-2xl">
        People who finally <span className="gradient-text-gold italic">exhaled.</span>
      </h2>
      <div className="mt-12 grid md:grid-cols-2 gap-4">
        {items.map((t) => (
          <div key={t.n} data-reveal className="p-8 rounded-2xl glass">
            <div className="text-gold text-4xl font-display leading-none mb-4">"</div>
            <div className="text-off-white text-base leading-relaxed italic">{t.q}</div>
            <div className="mt-6 pt-5 border-t border-white/5 text-sm text-muted-foreground">
              <span className="text-off-white font-medium">{t.n}</span> · {t.r}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FAQ() {
  const ref = useReveal();
  const [open, setOpen] = useState<number | null>(0);
  const items = [
    {
      q: "Is there really zero interest? What is the catch?",
      a: "No catch. FlexTenure is not a loan. It uses a security deposit and a monthly subscription structure. No interest is charged anywhere in the model.",
    },
    {
      q: "What happens if I pay nothing one month?",
      a: "Nothing bad. Balance stays the same. Tenure extends by one month. No penalty. No fee. No call.",
    },
    {
      q: "Will this affect my CIBIL score?",
      a: "No. FlexTenure does not create a loan. Nothing is reported to any credit bureau, ever.",
    },
    {
      q: "Why is a debit made from my card each month?",
      a: "That is the FlexTenure billing cycle. Debits the day after your card bill is generated. You're notified 3 days before every debit.",
    },
    {
      q: "Which credit cards work?",
      a: "Any credit card issued by any bank in India — HDFC, ICICI, Axis, SBI, Kotak, Yes Bank, and all others.",
    },
  ];
  return (
    <section ref={ref} id="faq" className="relative py-32 px-6 md:px-10 max-w-4xl mx-auto">
      <div data-reveal className="text-[10px] uppercase tracking-[0.25em] text-gold mb-4">
        FAQ
      </div>
      <h2 data-reveal className="font-display text-4xl md:text-6xl text-white mb-12 leading-tight">
        Questions you
        <br />
        <span className="gradient-text-gold italic">probably have.</span>
      </h2>
      <div className="space-y-2">
        {items.map((it, i) => (
          <div
            key={i}
            data-reveal
            className="rounded-xl bg-ink-2 border border-white/5 overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-off-white font-medium">{it.q}</span>
              <span
                className={`text-gold transition-transform duration-300 ${
                  open === i ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>
            <div
              className="grid transition-all duration-500 ease-out"
              style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                  {it.a}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function CTA() {
  const ref = useReveal();
  return (
    <section ref={ref} id="cta" className="relative py-24 px-6 md:px-10">
      <div
        data-reveal
        className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden glass-gold p-16 md:p-20 text-center gold-glow"
      >
        <div className="absolute inset-0 radial-gold pointer-events-none" />
        <div className="relative">
          <h2 className="font-display text-4xl md:text-6xl text-white leading-tight">
            Buy what you want.
            <br />
            Pay <span className="gradient-text-gold italic">on your terms.</span>
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
            Use the credit card you already have. Pay what you can, when you can. That is the whole
            deal.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#" className="btn-gold px-8 py-4 rounded-lg text-sm">
              Create my account →
            </a>
            <a href="#" className="btn-ghost-gold px-8 py-4 rounded-lg text-sm">
              Sign in
            </a>
          </div>
          <div className="mt-6 text-[11px] text-muted-foreground">
            No credit check · No new account · No interest · Works on any credit card
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="font-display text-2xl text-white">
            Flex<span className="text-gold">Tenure</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Flexible EMI for India. Built on the credit cards you already carry.
          </p>
        </div>
        {[
          ["Product", ["How it works", "Features", "Merchants", "Pricing"]],
          ["Company", ["About", "Careers", "Press", "Contact"]],
          ["Legal", ["Privacy", "Terms", "Security", "Compliance"]],
        ].map(([title, links]) => (
          <div key={title as string}>
            <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70 mb-4">
              {title as string}
            </div>
            {(links as string[]).map((l) => (
              <a
                key={l}
                href="#"
                className="block text-sm text-muted-foreground hover:text-off-white mb-2.5 transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6 px-6 md:px-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-2 text-[11px] text-muted-foreground/70">
        <span>© 2026 FlexTenure. All rights reserved.</span>
        <span>Crafted with care · Mumbai · Pune</span>
      </div>
    </footer>
  );
}
