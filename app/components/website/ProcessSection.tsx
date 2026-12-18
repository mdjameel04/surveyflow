"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Step = {
  title: string;
  desc: string;
  meta: string;
};

const steps: Step[] = [
  {
    title: "Request a Survey",
    desc: "Share vessel details, marina location, and your target survey date. We confirm a dockside slot that works for you and the seller.",
    meta: "Quick scheduling",
  },
  {
    title: "Dockside & Haul-Out Inspection",
    desc: "Thorough on-site review of hull, structure, and onboard systems, with a sea trial where the survey type calls for it.",
    meta: "On the dock & on the water",
  },
  {
    title: "Written Findings Report",
    desc: "Clear photo documentation, priority ratings, and actionable notes. Written to be accepted by lenders and insurers.",
    meta: "Photo-backed PDF",
  },
  {
    title: "Buy, Insure or Negotiate",
    desc: "Move forward with documented facts for lenders, insurers, or sellers, and a walkthrough of every finding.",
    meta: "Plain-language review",
  },
];

/** Decorative sample-report preview. Swap for a real screenshot of a sample report when you have one. */
function ReportPreview() {
  const rows = [
    { tone: "bg-orange", w: "w-3/4" },
    { tone: "bg-ocean/60", w: "w-2/3" },
    { tone: "bg-ocean/25", w: "w-4/5" },
  ];

  return (
    <div
      aria-hidden
      className="mt-8 w-full max-w-xs rounded-lg border border-border bg-white p-5 shadow-[0_30px_60px_-30px_rgba(6,34,43,0.35)]"
    >
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ocean">
          Survey Report
        </span>
        <span className="text-[10px] text-slate">Page 1</span>
      </div>

      <div className="mt-4 space-y-2">
        <div className="h-2 w-2/3 rounded-full bg-charcoal/15" />
        <div className="h-2 w-1/2 rounded-full bg-charcoal/10" />
      </div>

      <div className="mt-5 space-y-3">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className={`h-2 w-2 shrink-0 rounded-full ${row.tone}`} />
            <div className={`h-2 rounded-full bg-charcoal/10 ${row.w}`} />
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        <div className="aspect-[4/3] rounded bg-sea-mist" />
        <div className="aspect-[4/3] rounded bg-muted" />
      </div>
    </div>
  );
}

export default function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(-1);
  const [seen, setSeen] = useState<Set<number>>(new Set());

  // Scroll progress (line fill) and active step
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
      const trigger = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (trigger - rect.top) / rect.height));
      setProgress(p);

      let current = -1;
      stepRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < trigger) current = i;
      });
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Fade-up reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = Number((entry.target as HTMLElement).dataset.index);
            setSeen((prev) => new Set(prev).add(i));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      className="border-t border-border bg-[#f5f1e8] px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        {/* Left: sticky heading */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-charcoal">
            <span>Survey Workflow</span>
            <span className="h-px w-8 bg-orange" />
          </div>

          <h2 className="mt-5 font-heading text-4xl font-light leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-5xl">
            From Scheduling to{" "}
            <span className="font-accent-italic text-[1.08em] font-medium text-orange">
              Survey
            </span>{" "}
            Report.
          </h2>

          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-slate">
            From the first message to the final walkthrough, you always know
            what happens next and what you will receive.
          </p>

          <Link
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-ocean px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
          >
            Request a Survey
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        {/* Right: timeline */}
        <ol ref={listRef} className="relative">
          {/* base line */}
          <span
            aria-hidden
            className="absolute left-0 top-0 h-full w-px bg-border"
          />
          {/* progress line */}
          <span
            aria-hidden
            className="absolute left-0 top-0 w-px bg-orange"
            style={{ height: `${progress * 100}%` }}
          />

          {steps.map((step, i) => {
            const reached = i <= active;
            const visible = seen.has(i);

            return (
              <li
                key={step.title}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className={`relative pb-16 pl-8 transition-all duration-700 ease-out last:pb-0 sm:pl-12 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
              >
                {/* dot on the line */}
                <span
                  aria-hidden
                  className={`absolute left-0 top-6 h-2.5 w-2.5 -translate-x-1/2 rounded-full ring-4 ring-[#f5f1e8] transition-colors duration-500 ${
                    reached ? "bg-orange" : "bg-charcoal/20"
                  }`}
                />

                <span
                  aria-hidden
                  className={`block font-heading text-7xl font-light leading-none tracking-tight transition-colors duration-500 sm:text-8xl ${
                    reached ? "text-orange" : "text-ocean/15"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-5 font-heading text-xl font-medium tracking-tight text-charcoal sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-slate">
                  {step.desc}
                </p>
                <p className="mt-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ocean">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  {step.meta}
                </p>

                {i === 2 && <ReportPreview />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}