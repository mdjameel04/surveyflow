"use client";

// components/ProcessSteps.tsx
// npm i gsap @gsap/react lucide-react

import { useRef } from "react";
import {
  ClipboardList,
  FileText,
  Ship,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Step = {
  num: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tile: string; // icon tile gradient + glow
  ring: string; // pulse ring color
  numColor: string;
};

const steps: Step[] = [
  {
    num: "01",
    icon: ClipboardList,
    title: "Request a Survey",
    desc: "Tell us about the vessel and your timeline.",
    tile: "from-sky-400 to-sky-600 shadow-sky-500/30",
    ring: "border-sky-400/60",
    numColor: "text-sky-600",
  },
  {
    num: "02",
    icon: Ship,
    title: "Vessel Inspection",
    desc: "Hull to systems, inspected on site.",
    tile: "from-teal-400 to-teal-600 shadow-teal-500/30",
    ring: "border-teal-400/60",
    numColor: "text-teal-600",
  },
  {
    num: "03",
    icon: FileText,
    title: "Detailed Report",
    desc: "Findings with photos and clear priorities.",
    tile: "from-orange-400 to-orange-600 shadow-orange-500/30",
    ring: "border-orange-400/60",
    numColor: "text-orange-600",
  },
  {
    num: "04",
    icon: ShieldCheck,
    title: "Confident Decision",
    desc: "Buy, negotiate or insure with full facts.",
    tile: "from-indigo-400 to-indigo-600 shadow-indigo-500/30",
    ring: "border-indigo-400/60",
    numColor: "text-indigo-600",
  },
];

export default function ProcessSteps() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 1024px)",
          mobile: "(max-width: 1023px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
            reduce: boolean;
          };

          // Reduced motion: sab direct dikhao
          if (reduce) {
            gsap.set(
              ".ps-label, .ps-rule, .ps-line, .ps-card, .ps-track, .ps-track-fill",
              { autoAlpha: 1, x: 0, y: 0, yPercent: 0 },
            );
            gsap.set(".ps-track-fill", { scale: 1 });
            return;
          }

          const cards = gsap.utils.toArray<HTMLElement>(".ps-card");
          const icons = gsap.utils.toArray<HTMLElement>(".ps-icon");
          const rings = gsap.utils.toArray<HTMLElement>(".ps-ring");
          const nums = gsap.utils.toArray<HTMLElement>(".ps-num");

          let introDone = false;

          // Intro ke baad icons par pulse loop
          const pulse = gsap.timeline({
            paused: true,
            repeat: -1,
            repeatDelay: 1.6,
          });
          rings.forEach((ring, i) => {
            pulse.fromTo(
              ring,
              { scale: 1, autoAlpha: 0.6 },
              { scale: 1.8, autoAlpha: 0, duration: 1, ease: "power2.out" },
              i * 0.5,
            );
          });

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: root.current,
              start: "top 80%",
              once: true,
            },
            onComplete: () => {
              introDone = true;
              // Hover CSS ke liye leftover transforms hatao
              gsap.set([...cards, ...icons], { clearProps: "transform" });
              pulse.play();
            },
          });

          // Heading: eyebrow slide + orange rule draw + title masked line reveal
          tl.fromTo(
            ".ps-label",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.5 },
          )
            .fromTo(
              ".ps-rule",
              { scaleX: 0, transformOrigin: "left center" },
              { scaleX: 1, duration: 0.5, ease: "power2.out" },
              0.15,
            )
            .fromTo(
              ".ps-line",
              { autoAlpha: 0, yPercent: 100 },
              {
                autoAlpha: 1,
                yPercent: 0,
                duration: 0.8,
                stagger: 0.12,
                ease: "power4.out",
              },
              0.1,
            );

          // Connector line: base fade-in, phir rangeen fill draw hoti hai
          tl.fromTo(
            ".ps-track",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.4 },
            0.4,
          ).fromTo(
            ".ps-track-fill",
            desktop
              ? { autoAlpha: 1, scaleX: 0, transformOrigin: "left center" }
              : { autoAlpha: 1, scaleY: 0, transformOrigin: "center top" },
            desktop
              ? { scaleX: 1, duration: 1.9, ease: "none" }
              : { scaleY: 1, duration: 1.9, ease: "none" },
            0.75,
          );

          // Step by step choreography (line ke saath sync)
          cards.forEach((card, i) => {
            const at = 0.5 + i * 0.6;
            const counter = { v: 0 };

            tl.fromTo(
              card,
              { autoAlpha: 0, y: 48, scale: 0.94 },
              { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 },
              at,
            )
              .fromTo(
                icons[i],
                { scale: 0, rotate: -90 },
                { scale: 1, rotate: 0, duration: 0.6, ease: "back.out(2)" },
                at + 0.2,
              )
              .fromTo(
                rings[i],
                { scale: 1, autoAlpha: 0.7 },
                { scale: 1.9, autoAlpha: 0, duration: 0.8, ease: "power2.out" },
                at + 0.5,
              )
              .to(
                counter,
                {
                  v: i + 1,
                  duration: 0.5,
                  snap: { v: 1 },
                  ease: "none",
                  onUpdate: () => {
                    nums[i].textContent = String(counter.v).padStart(2, "0");
                  },
                },
                at + 0.3,
              );
          });

          // Pulse sirf tab chale jab section visible ho
          ScrollTrigger.create({
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
              if (!introDone) return;
              if (self.isActive) pulse.play();
              else pulse.pause();
            },
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="process"
      className="bg-[#f3f5f7] px-5 py-14 sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-10 max-w-xl">
          <div className="flex items-center gap-3">
            <span className="ps-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1c2b3a] opacity-0">
              Our Process
            </span>
            <span className="ps-rule h-[2px] w-10 bg-[#f26a1b]" />
          </div>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-tight text-[#1c2b3a] sm:text-[36px]">
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span className="ps-line block opacity-0">A Clear &amp;</span>
            </span>
            <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <span className="ps-line block opacity-0">Simple Process.</span>
            </span>
          </h2>
        </div>

        {/* Steps */}
        <ol className="relative mx-auto grid max-w-md gap-6 lg:max-w-none lg:grid-cols-4">
          {/* Connector: mobile = vertical (left), desktop = horizontal (icon level) */}
          <span
            aria-hidden="true"
            className="ps-track absolute bottom-11 left-[43px] top-11 w-0.5 rounded-full bg-[#d5dde3] opacity-0 lg:bottom-auto lg:left-[calc((100%-4.5rem)/8)] lg:right-[calc((100%-4.5rem)/8)] lg:top-[43px] lg:h-0.5 lg:w-auto"
          />
          <span
            aria-hidden="true"
            className="ps-track-fill absolute bottom-11 left-[43px] top-11 w-0.5 rounded-full bg-gradient-to-b from-sky-400 via-orange-400 to-indigo-400 opacity-0 lg:bottom-auto lg:left-[calc((100%-4.5rem)/8)] lg:right-[calc((100%-4.5rem)/8)] lg:top-[43px] lg:h-0.5 lg:w-auto lg:bg-gradient-to-r"
          />

          {steps.map((s) => (
            <li
              key={s.num}
              className="ps-card relative z-10 flex items-center gap-4 rounded-[28px] border border-white bg-white p-4 opacity-0 shadow-[0_15px_45px_rgba(28,43,58,0.07)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(28,43,58,0.13)] lg:flex-col lg:gap-3 lg:text-center"
            >
              <div className="relative shrink-0">
                <span
                  className={`ps-ring pointer-events-none absolute inset-0 rounded-full border-2 opacity-0 ${s.ring}`}
                />
                <div
                  className={`ps-icon grid size-14 place-items-center rounded-full bg-gradient-to-br text-white shadow-lg ${s.tile}`}
                >
                  <s.icon size={26} strokeWidth={1.8} aria-hidden="true" />
                </div>
              </div>

              <div className="min-w-0 leading-tight">
                <p
                  className={`ps-num text-[11px] font-bold tabular-nums ${s.numColor}`}
                >
                  {s.num}
                </p>
                <h3 className="mt-0.5 text-[14px] font-bold text-[#1c2b3a]">
                  {s.title}
                </h3>
                <p className="mt-1 text-[12px] leading-snug text-[#5b6875]">
                  {s.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}