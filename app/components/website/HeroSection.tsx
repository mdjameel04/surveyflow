"use client";

import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Install:  npm i gsap @gsap/react
 *
 * Flow:
 *  1. Page load    -> "MARINE" letters slide up one by one (mask reveal)
 *  2. Little scroll -> MARINE blurs + lifts away, heading + CTAs come in
 *
 * Section is 180svh tall with a sticky inner block, so the hero stays
 * pinned while the scroll scrubs the timeline.
 */

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WORD = "MARINE";

function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      /* ---------- Normal motion ---------- */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const content = sectionRef.current!.querySelector<HTMLElement>("[data-content]")!;

        // 1. Load: letter reveal + yacht fade-in
        gsap.fromTo(
          "[data-letter]",
          { yPercent: 110, autoAlpha: 1 },
          {
            yPercent: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.09,
            delay: 0.25,
          }
        );

        gsap.fromTo(
          "[data-yacht-in]",
          { autoAlpha: 0, scale: 0.96 },
          { autoAlpha: 1, scale: 1, duration: 1.2, ease: "expo.out", delay: 0.8 }
        );

        // 2. Scroll: MARINE out, content in (timeline length = 1)
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              // buttons not clickable while invisible
              content.style.pointerEvents = self.progress > 0.45 ? "auto" : "none";
            },
          },
        });

        tl.to("[data-marine]", { autoAlpha: 0, y: -80, filter: "blur(12px)", duration: 0.35 }, 0)
          .fromTo(
            "[data-content]",
            { autoAlpha: 0, y: 48, filter: "blur(10px)" },
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.35 },
            0.25
          )
          .to("[data-yacht-scroll]", { y: 50, duration: 1 }, 0)
          .to("[data-hint]", { autoAlpha: 0, duration: 0.12 }, 0);
      });

      /* ---------- Reduced motion: simple crossfade only ---------- */
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-letter]", { autoAlpha: 1, yPercent: 0 });
        gsap.set("[data-yacht-in]", { autoAlpha: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              sectionRef.current!.querySelector<HTMLElement>("[data-content]")!.style.pointerEvents =
                self.progress > 0.45 ? "auto" : "none";
            },
          },
        });

        tl.to("[data-marine]", { autoAlpha: 0, duration: 0.35 }, 0)
          .to("[data-content]", { autoAlpha: 1, duration: 0.35 }, 0.25)
          .to("[data-hint]", { autoAlpha: 0, duration: 0.12 }, 0);
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative h-[180svh] bg-[#061b25]">
      <div className="sticky top-0 h-[100svh] min-h-[650px] overflow-hidden">
        {/* 1. Background */}
        <div className="absolute inset-0 -z-20">
          <Image
            src="/images/bg-hero1.png"
            alt="Dramatic ocean sunset"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[55%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-[#00131c]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00151e]/60 via-transparent to-[#00151e]/20" />
        </div>

        {/* 2. Typography: MARINE (decorative) */}
        <div
          data-marine
          aria-hidden="true"
          className="absolute inset-x-0 top-[28%] z-0 flex justify-center sm:top-[29%] lg:top-[24%]"
        >
          <p className="flex whitespace-nowrap text-[22vw] font-bold leading-none tracking-[0.065em] text-white sm:text-[19vw] md:text-[16vw]">
            {WORD.split("").map((char, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
                {/* invisible until GSAP starts, so no flash on load */}
                <span data-letter className="invisible inline-block">
                  {char}
                </span>
              </span>
            ))}
          </p>
        </div>

        {/* 3. Yacht */}
        <div className="absolute bottom-[34%] left-1/2 z-10 w-[125%] max-w-none -translate-x-1/2 sm:bottom-[26%] sm:w-[100%] sm:max-w-[760px] md:bottom-[14%] md:w-[95%] md:max-w-none lg:bottom-[12%] lg:w-[82%] lg:max-w-[1100px]">
          {/* two wrappers: one for load animation, one for scroll drift */}
          <div data-yacht-scroll>
            <div data-yacht-in className="invisible">
              <Image
                src="/images/yatch.png"
                alt="Luxury yacht"
                width={1800}
                height={900}
                priority
                sizes="(max-width: 640px) 125vw, (max-width: 1024px) 95vw, 82vw"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* 4. Hero content (appears on scroll) */}
        <div
          data-content
          className="pointer-events-none invisible absolute inset-0 z-20 flex items-center opacity-0"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-30">
            <div className="max-w-3xl">
              {/* Location */}
              <div className="mb-5 flex items-center gap-3 font-body text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5F1E8]/80 sm:text-xs">
                <span>Fort Lauderdale, FL</span>
                <span className="h-px w-10 bg-[#E88935]" />
              </div>

              {/* Heading */}
              <h1 className="font-heading text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-[#F5F1E8] sm:text-5xl lg:text-[4.75rem]">
                Independent Marine
                <br />
                Surveys for{" "}
                <span className="font-accent font-semibold italic tracking-normal text-[#E88935]">
                  Confident
                  <br />
                  Decisions.
                </span>
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-md font-body text-sm leading-[1.75] text-[#F5F1E8]/75 sm:text-base">
                Independent, thorough vessel inspections and lender-accepted PDF
                reports delivered within 48 hours. Protecting boat buyers,
                marine lenders, and underwriters with objective technical
                reporting.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#E88935] px-5 py-3 font-body text-sm font-semibold text-white shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-[#D97827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F1E8]"
                >
                  Request a Survey
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/sample-report.pdf"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#F5F1E8]/35 bg-[#F5F1E8]/10 px-5 py-3 font-body text-sm font-medium text-[#F5F1E8] backdrop-blur-sm transition-colors duration-300 hover:border-[#F5F1E8]/70 hover:bg-[#F5F1E8]/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F1E8]"
                >
                  <FileText className="h-4 w-4" />
                  Sample Report (PDF)
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Scroll hint */}
        <div
          data-hint
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 font-body text-[10px] uppercase tracking-[0.22em] text-[#F5F1E8]/70"
        >
          Scroll
          <span className="h-8 w-px bg-gradient-to-b from-[#F5F1E8]/70 to-transparent" />
        </div>

        {/* 6. Coordinates */}
        <div
          className="absolute bottom-8 right-6 z-20 hidden items-center gap-3 font-body text-xs tracking-wide text-[#F5F1E8]/85 md:flex lg:right-12"
          aria-label="Coordinates 26.07 degrees north, 80.07 degrees west"
        >
          <div className="relative h-8 w-8">
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#F5F1E8]/50" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#F5F1E8]/50" />
            <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E88935]" />
          </div>
          <div className="leading-relaxed">
            <div>26.07° N</div>
            <div>80.07° W</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;