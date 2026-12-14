
import Image from "next/image";
import React from "react";
import { Compass, Star } from "lucide-react";

export type CoverageData = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  radiusLabel: string;
  dispatchTitle: string;
  rating: string;
  tag: string;
  radarText: string;
  listTitle: string;
  marinas: string[];
  note: string;
};

export const defaultCoverage: CoverageData = {
  eyebrow: "Coverage",
  title: "Serving All Major Marinas & Ports",
  description:
    "Mobile dockside surveying and inspections across all local harbors, yacht clubs, shipyards, and private slips. Reports accepted by all major lenders and underwriters.",
  image: "/images/coverage-img.webp",
  imageAlt:
    "Aerial view of a marina with yachts docked along the waterway",
  radiusLabel: "50-Mile Service Radius",
  dispatchTitle: "Mobile Dockside Dispatch",
  rating: "4.9 Google Rated",
  tag: "All Local Waterways & Marinas",
  radarText: "Coverage Radius • On-Site Marine Surveying",
  listTitle: "Key Harbors & Marinas Covered",
  marinas: [
    "Bahia Mar Yachting Center",
    "Lauderdale Marine Center & Shipyard",
    "Pier Sixty-Six Marina & Resort",
    "Harbour Towne Marina",
    "Miami Beach Marina & Yacht Club",
    "Palm Beach & Boca Raton Harbors",
  ],
  note:
    "Serving private slips, commercial yards, and haul-out facilities. Don't see your marina? Contact us to schedule.",
};

const GOLD = "#b98f2a";
const NAVY = "#0f2038";

function Coverage({
  data = defaultCoverage,
}: {
  data?: CoverageData;
}) {
  return (
    <section
      id="coverage"
      className="bg-[#f6f4ee] px-5 py-16 sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-10 max-w-3xl lg:mb-12">
          <div className="flex items-center gap-4">
            <span
              className="text-sm font-semibold uppercase tracking-[0.12em]"
              style={{ color: GOLD }}
            >
              {data.eyebrow}
            </span>

            <span
              className="h-[2px] w-14"
              style={{ backgroundColor: GOLD }}
            />
          </div>

          <h2
            className="mt-4 text-[34px] font-bold leading-[1.1] tracking-tight sm:text-5xl"
            style={{
              color: NAVY,
              fontFamily:
                "var(--font-display, Georgia, 'Times New Roman', serif)",
            }}
          >
            {data.title}
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2c3846] sm:text-lg">
            {data.description}
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-stretch">

          {/* Image Section */}
          <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-black/5 shadow-[0_24px_60px_rgba(15,32,56,0.18)] lg:min-h-[520px]">

            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover"
              priority
            />

            {/* Dispatch Badge */}
            <div className="absolute inset-x-4 top-4 z-10 sm:inset-x-auto sm:left-1/2 sm:top-[6%] sm:w-[min(88%,560px)] sm:-translate-x-1/2">
              <div
                className="rounded-2xl border bg-[#14233a]/90 p-4 shadow-xl backdrop-blur-sm sm:p-5"
                style={{ borderColor: GOLD }}
              >
                <div className="flex items-center gap-4">
                  <Compass
                    className="size-12 shrink-0 sm:size-14"
                    color="#d9b24a"
                    strokeWidth={1.5}
                  />

                  <div className="min-w-0">
                    <p
                      className="text-xs font-bold uppercase tracking-[0.06em] sm:text-sm"
                      style={{ color: "#d9b24a" }}
                    >
                      {data.radiusLabel}
                    </p>

                    <p className="text-xl font-bold leading-tight text-white sm:text-3xl">
                      {data.dispatchTitle}
                    </p>
                  </div>
                </div>

                {/* Badge Details */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-white sm:text-sm"
                    style={{
                      borderColor: "rgba(217,178,74,0.6)",
                      backgroundColor: "rgba(217,178,74,0.14)",
                    }}
                  >
                    <Star
                      size={14}
                      fill="#d9b24a"
                      color="#d9b24a"
                      aria-hidden="true"
                    />
                    {data.rating}
                  </span>

                  <span className="inline-flex items-center rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white sm:text-sm">
                    {data.tag}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Content */}
          <div className="flex flex-col gap-5">

            {/* Marina List */}
            <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-7">
              <h3
                className="mb-5 text-xl font-bold sm:text-2xl"
                style={{
                  color: NAVY,
                  fontFamily:
                    "var(--font-display, Georgia, 'Times New Roman', serif)",
                }}
              >
                {data.listTitle}
              </h3>

              <ul className="space-y-4">
                {data.marinas.map((marina, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#2c3846] sm:text-base"
                  >
                    <span
                      className="mt-1.5 size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: GOLD }}
                    />
                    {marina}
                  </li>
                ))}
              </ul>
            </div>

            {/* Note */}
            <p className="mt-auto rounded-2xl border border-black/10 bg-[#f6f4ee] px-5 py-4 text-sm leading-snug text-[#14233a]">
              {data.note}
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Coverage;
