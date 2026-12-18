import React from "react";

// Must match the 6 numbered pins on /images/inspecting.png.
// Item 06 is a placeholder label: rename it to match whatever pin 06 shows on the image.
const items = [
  "Hull, Deck & Stringers",
  "AC/DC Electrical & Bonding",
  "Navigation & Safety Equipment",
  "Propulsion & Running Gear",
  "Fuel, Plumbing & Seacocks",
  "Sea Trial & Structural Moisture",
];

export default function InspectionScope() {
  return (
    <section
      id="services"
      className="w-full border-y border-sand bg-[#f6f4ee] px-6 py-16 md:px-12 lg:px-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_2fr_1fr]">
        {/* Left: heading */}
        <div>
          <div className="mb-5 flex items-center gap-4">
            <span className="font-body text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-hover">
              Inspection Scope
            </span>
            <span className="h-px w-12 bg-brass" />
          </div>

          <h2 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-navy md:text-5xl">
            A Complete,
            <br />
            Systems-Based
            <br />
            Review.
          </h2>

          <p className="mt-5 max-w-xs font-body text-sm leading-relaxed text-copy">
            ABYC® and USCG-aligned inspections covering the vessel from
            structure to systems.
          </p>
        </div>

        {/* Center: boat */}
        <div className="relative mx-auto w-full max-w-2xl">
          <img
            src="/images/inspecting.png"
            alt="Motor yacht with numbered inspection zones"
            className="block h-auto w-full select-none"
            draggable={false}
          />
        </div>

        {/* Right: inspection list */}
        <ol className="divide-y divide-line border-y border-line">
          {items.map((label, i) => (
            <li
              key={label}
              className="-mx-3 flex items-center gap-5 rounded-md px-3 py-4 transition-colors hover:bg-alabaster/70"
            >
              <span className="w-8 font-heading text-sm font-bold tabular-nums text-brass-hover">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="font-body text-[14px] font-medium text-navy">
                {label}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}