"use client";

import { ArrowRight, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { Business } from "../../types/business";

gsap.registerPlugin(useGSAP);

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
      const mm = gsap.matchMedia();

      /* NORMAL MOTION: slow, calm entrance (plays once on load, no scroll) */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(
          "[data-yacht-in]",
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 2, ease: "expo.out" },
          0
        )
          .fromTo(
            "[data-eyebrow]",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 1 },
            0.3
          )
          .fromTo(
            "[data-heading]",
            { opacity: 0, y: 40, filter: "blur(12px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1.8,
              clearProps: "filter",
            },
            0.5
          )
          .fromTo(
            "[data-fade]",
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.15 },
            1.3
          )
          .fromTo(
            "[data-badge]",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
            1.9
          );

        return () => {
          tl.kill();
        };
      });

      /* REDUCED MOTION: show everything instantly */
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          "[data-yacht-in], [data-eyebrow], [data-heading], [data-fade], [data-badge]",
          { opacity: 1 }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-[100svh] overflow-hidden bg-deep"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.backgroundImage}
          alt={hero.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_center] lg:object-center"
        />

        Readability overlays
        {/* mobile: top-to-bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06222b]/85 via-[#06222b]/50 to-[#06222b]/35 md:hidden" />
        {/* desktop: left-to-right behind the text */}
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(6,34,43,0.9)_0%,rgba(6,34,43,0.62)_38%,rgba(6,34,43,0.12)_72%,transparent_100%)] md:block" />
        {/* bottom fade for badges */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#04161d]/85 to-transparent" />
     
      </div>

      {/* YACHT (positioned to the right so it never covers the text) */}
      <div className="absolute bottom-[19%] left-1/2 z-10 w-[130%] max-w-none -translate-x-1/2 sm:bottom-[18%] sm:w-[105%] md:bottom-[17%] md:left-auto md:right-[-7%] md:w-[66%] md:translate-x-0 lg:right-[-5%] lg:w-[62%] lg:max-w-[1050px]">
        <div data-yacht-in className="opacity-0">
          <Image
            src={hero.yachtImage}
            alt={hero.yachtAlt}
            width={1800}
            height={900}
            priority
            sizes="(max-width: 768px) 130vw, 62vw"
            className="h-auto w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
          />
        </div>
      </div>

      {/* HERO CONTENT */}
      <div className="relative z-20 flex min-h-[100svh] items-start pb-48 pt-28 md:items-center md:pb-40 md:pt-24">
        <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
          <div className="max-w-7xl">
            {/* LOCATION */}
            <div
              data-eyebrow
              className="mb-6 flex items-center gap-3 font-body text-[11px] font-medium uppercase tracking-[0.24em] text-ivory/90 opacity-0 sm:text-xs"
            >
              <span>
                {city}, {state}
              </span>
              <span className="h-px w-10 bg-orange" />
            </div>

            {/* HEADING */}
            <h1
              data-heading
              className="font-heading text-[2.5rem] font-light leading-[1.06] tracking-[-0.035em] text-ivory opacity-0 [text-shadow:0_2px_30px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-[4.25rem]"
            >
              {hero.headlineLines.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < hero.headlineLines.length - 1 ? <br /> : " "}
                </React.Fragment>
              ))}
              <span className="font-accent text-[1.1em] font-medium italic tracking-normal text-orange">
                {hero.headlineHighlight.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < hero.headlineHighlight.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p
              data-fade
              className="mt-7 max-w-md font-body text-[15px] leading-[1.7] text-ivory/90 opacity-0 [text-shadow:0_1px_18px_rgba(0,0,0,0.45)] sm:text-base"
            >
              {hero.description}
            </p>

            {/* BUTTONS */}
            <div
              data-fade
              className="mt-9 flex flex-wrap items-center gap-3 opacity-0"
            >
              <Link
                href={`/${slug}/contact`}
                className="inline-flex items-center gap-2 rounded-md bg-orange px-6 py-3.5 font-body text-sm font-semibold text-[#06222b] shadow-lg shadow-black/25 transition-colors duration-300 hover:bg-[#f09a4c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>

              {hero.sampleReportUrl && (
                <Link
                  href={hero.sampleReportUrl}
                  className="inline-flex items-center gap-2 rounded-md border border-ivory/40 bg-[#06222b]/40 px-6 py-3.5 font-body text-sm font-medium text-ivory backdrop-blur-md transition-colors duration-300 hover:border-ivory/80 hover:bg-[#06222b]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
                >
                  <FileText className="h-4 w-4" aria-hidden />
                  {hero.secondaryCtaLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM CREDENTIALS BAR */}
{credentials.length > 0 && (
  <div className="absolute inset-x-0 bottom-6 z-30 mx-auto max-w-7xl px-6 md:bottom-8 md:px-10">
    <div
      data-badge
      className="w-full overflow-hidden rounded-xl border border-ivory/15 bg-[#06222b]/55 opacity-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_50px_-20px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:max-w-4xl"
    >
      <ul className="grid grid-cols-3 divide-x divide-ivory/15">
        {credentials.map((c) => (
          <li
            key={c.abbr}
            className="flex flex-col gap-1.5 px-3.5 py-4 sm:px-6 sm:py-5"
          >
            <span className="flex items-center gap-2 font-body text-[10px] font-semibold uppercase tracking-[0.24em] text-orange">
              <span className="h-1 w-1 rounded-full bg-orange" aria-hidden />
              {c.abbr}
            </span>

            <p className="font-body text-[12px] font-medium leading-snug text-ivory sm:text-sm">
              {c.label}
            </p>

            <p className="hidden font-body text-xs leading-snug text-ivory/65 md:block">
              {c.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </div>
)}

    </section>
  );
}

export default HeroSection;