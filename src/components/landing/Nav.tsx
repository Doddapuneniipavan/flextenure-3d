import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 h-16 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(8,8,7,0.75)] backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <a href="#" className="font-display text-2xl font-semibold tracking-wide">
        Flex<span className="text-gold">Tenure</span>
      </a>
      <div className="hidden md:flex items-center gap-1">
        {[
          ["How it works", "#how"],
          ["Features", "#features"],
          ["Pricing", "#stats"],
          ["FAQ", "#faq"],
        ].map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="text-xs uppercase tracking-widest text-muted-foreground hover:text-off-white px-4 py-2 rounded-md transition-colors hover:bg-white/5"
          >
            {label}
          </a>
        ))}
      </div>
      <a href="#cta" className="btn-gold text-xs uppercase tracking-widest px-5 py-2.5 rounded-md">
        Get started
      </a>
    </nav>
  );
}
