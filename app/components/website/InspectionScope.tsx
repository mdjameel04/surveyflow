import React  from "react";
const items = [
  "Hull, Deck & Stringers",
  "AC/DC Electrical & Bonding",
  "Navigation & Safety Equipment",
  "Propulsion & Running Gear",
  "Fuel, Plumbing & Seacocks",
];

export default function InspectionScope() {
  return (
    <section className="w-full bg-[#F6F5F1] px-6 py-16 md:px-12 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_2fr_1fr]">

        {/* Left: heading */}
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#102D38]">
              Inspection Scope
            </span>
            <span className="h-[2px] w-10 bg-[#E98524]" />
          </div>

          <h2 className="text-4xl font-medium leading-[1.05] tracking-tight text-[#09232E] md:text-5xl">
            A Complete,
            <br />
            Systems-Based
            <br />
            Review.
          </h2>

          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#647078]">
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
        <ol className="divide-y divide-[#D9D6CE] border-y border-[#D9D6CE]">
          {items.map((label, i) => (
            <li key={label} className="flex items-center gap-5 py-4">
              <span className="w-8 text-sm font-bold text-[#E98524]">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="text-[14px] font-medium text-[#09232E]">
                {label}
              </span>
            </li>
          ))}
        </ol>

      </div>
    </section>
  );
}
