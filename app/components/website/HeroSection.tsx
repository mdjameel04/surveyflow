"use client";

import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Business } from "../../types/business";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Only pass what the hero needs (keeps the client payload small)
type HeroBusiness = Pick<
  Business,
  "slug" | "city" | "state" | "hero" | "credentials"
>;

function HeroSection({ business }: { business: HeroBusiness }) {
  const { slug, city, state, hero, credentials } = business;
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const content = section.querySelector<HTMLElement>("[data-content]");

      const mm = gsap.matchMedia();

      // Initial states
      gsap.set("[data-badge]", { autoAlpha: 0, y: 24 });
      gsap.set("[data-content]", { autoAlpha: 0, y: 48, filter: "blur(10px)" });

      /* NORMAL MOTION */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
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
          {
            autoAlpha: 1,
            scale: 1,
            duration: 1.2,
            ease: "expo.out",
            delay: 0.8,
          }
        );

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              if (content) {
                content.style.pointerEvents =
                  self.progress > 0.45 ? "auto" : "none";
              }
            },
          },
        });

        tl.to(
          "[data-marine]",
          { autoAlpha: 0, y: -80, filter: "blur(12px)", duration: 0.35 },
          0
        )
          .to(
            "[data-content]",
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.35 },
            0.25
          )
          .to(
            "[data-badge]",
            { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.07 },
            0.5
          )
          .to("[data-yacht-scroll]", { y: 50, duration: 1 }, 0)
          .to("[data-hint]", { autoAlpha: 0, duration: 0.12 }, 0);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      /* REDUCED MOTION */
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-letter]", { autoAlpha: 1, yPercent: 0 });
        gsap.set("[data-yacht-in]", { autoAlpha: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate: (self) => {
              if (content) {
                content.style.pointerEvents =
                  self.progress > 0.45 ? "auto" : "none";
              }
            },
          },
        });

        tl.to("[data-marine]", { autoAlpha: 0, duration: 0.35 }, 0)
          .to(
            "[data-content]",
            { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.35 },
            0.25
          )
          .to(
            "[data-badge]",
            { autoAlpha: 1, y: 0, duration: 0.2, stagger: 0.07 },
            0.5
          )
          .to("[data-hint]", { autoAlpha: 0, duration: 0.12 }, 0);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative h-[180svh] bg-[#061b25]">
      <div className="sticky top-0 h-[100svh] min-h-[650px] overflow-hidden">
        {/* BACKGROUND */}
        <div className="absolute inset-0 -z-20">
          <Image
            src={hero.backgroundImage}
            alt={hero.backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[55%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-[#00131c]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00151e]/60 via-transparent to-[#00151e]/20" />
        </div>

        {/* BIG WORD */}
        <div
          data-marine
          aria-hidden="true"
          className="absolute inset-x-0 top-[28%] z-0 flex justify-center sm:top-[29%] lg:top-[24%]"
        >
          <p className="flex whitespace-nowrap text-[22vw] font-bold leading-none tracking-[0.065em] text-white sm:text-[19vw] md:text-[16vw]">
            {hero.bigWord.split("").map((char, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em]">
                <span data-letter className="inline-block">
                  {char}
                </span>
              </span>
            ))}
          </p>
        </div>

        {/* YACHT */}
        <div className="absolute bottom-[34%] left-1/2 z-10 w-[125%] max-w-none -translate-x-1/2 sm:bottom-[26%] sm:w-full sm:max-w-[760px] md:bottom-[14%] md:w-[95%] md:max-w-none lg:bottom-[12%] lg:w-[82%] lg:max-w-[1100px]">
          <div data-yacht-scroll>
            <div data-yacht-in>
              <Image
                src={hero.yachtImage}
                alt={hero.yachtAlt}
                width={1800}
                height={900}
                priority
                sizes="(max-width: 640px) 125vw, (max-width: 1024px) 95vw, 82vw"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* HERO CONTENT */}
        <div
          data-content
          className="pointer-events-none absolute inset-0 z-20 flex items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="max-w-3xl">
              {/* LOCATION */}
              <div className="mb-5 flex items-center gap-3 font-body text-[10px] font-medium uppercase tracking-[0.22em] text-[#F5F1E8]/80 sm:text-xs">
                <span>
                  {city}, {state}
                </span>
                <span className="h-px w-10 bg-[#E88935]" />
              </div>

              {/* HEADING */}
              <h1 className="font-heading text-4xl font-medium leading-[1.08] tracking-[-0.045em] text-[#F5F1E8] sm:text-5xl lg:text-[4.75rem]">
                {hero.headlineLines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < hero.headlineLines.length - 1 ? <br /> : " "}
                  </React.Fragment>
                ))}
                <span className="font-accent font-semibold italic tracking-normal text-[#E88935]">
                  {hero.headlineHighlight.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < hero.headlineHighlight.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-6 max-w-md font-body text-sm leading-[1.75] text-[#F5F1E8]/75 sm:text-base">
                {hero.description}
              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={`/${slug}/contact`}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#E88935] px-5 py-3 font-body text-sm font-semibold text-white shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-[#D97827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5F1E8]"
                >
                  {hero.primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {hero.sampleReportUrl && (
                  <Link
                    href={hero.sampleReportUrl}
                    className="inline-flex items-center gap-2 rounded-sm border border-[#F5F1E8]/35 bg-[#F5F1E8]/10 px-5 py-3 font-body text-sm font-medium text-[#F5F1E8] backdrop-blur-sm transition-colors duration-300 hover:border-[#F5F1E8]/70 hover:bg-[#F5F1E8]/20"
                  >
                    <FileText className="h-4 w-4" />
                    {hero.secondaryCtaLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* SCROLL HINT */}
        <div
          data-hint
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 font-body text-[10px] uppercase tracking-[0.22em] text-[#F5F1E8]/70"
        >
          Scroll
          <span className="h-8 w-px bg-gradient-to-b from-[#F5F1E8]/70 to-transparent" />
        </div>

        {/* BOTTOM BADGES */}
        {credentials.length > 0 && (
          <div className="absolute inset-x-0 bottom-6 z-30 mx-auto flex max-w-7xl items-end justify-between gap-4 px-6 md:bottom-8 md:px-10">
            <ul className="grid flex-1 grid-cols-3 gap-3 sm:flex sm:flex-none sm:gap-0">
              {credentials.map((c) => (
                <li
                  key={c.abbr}
                  data-badge
                  className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3 sm:border-l sm:border-[#F5F1E8]/20 sm:px-5 sm:first:border-l-0 sm:first:pl-0"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#E88935]/70 bg-[#00151e]/60 font-body text-[8px] font-semibold tracking-wide text-[#F5F1E8] backdrop-blur-sm sm:h-11 sm:w-11 sm:text-[9px]">
                    {c.abbr}
                  </span>
                  <div className="font-body">
                    <p className="text-[9px] font-semibold leading-tight text-[#F5F1E8] sm:text-xs">
                      {c.label}
                    </p>
                    <p className="mt-0.5 hidden text-[11px] leading-snug text-[#F5F1E8]/60 lg:block">
                      {c.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default HeroSection;