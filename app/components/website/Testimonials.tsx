
"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  company: string;
  avatar?: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Extremely thorough and professional. The report was detailed, clear, and gave me the confidence to move forward with the purchase.",
    name: "Michael R.",
    company: "2018 Grady-White 335",
    avatar: "/img2.jpg",
  },
  {
    quote:
      "As a yacht broker, I rely on professionals I can trust. The survey was always accepted by lenders and underwriters.",
    name: "Jessica L.",
    company: "Yacht Broker – Fort Lauderdale",
    avatar: "/img3.png",
  },
  {
    quote:
      "Excellent service from start to finish. The haul-out, sea trial, and report were well organized and professional.",
    name: "David M.",
    company: "2020 Sea Ray Sundancer 400",
    avatar: "/img1.png",
  },
];

function Avatar({ name, src }: { name: string; src?: string }) {
  return (
    <div className="relative size-11 shrink-0 overflow-hidden rounded-full bg-[#E5E1D8]">
      {src ? (
        <img
          src={src}
          alt={name}
          className="size-full object-cover"
        />
      ) : (
        <div className="grid size-full place-items-center text-sm font-semibold text-[#0B2935]">
          {name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)}
        </div>
      )}
    </div>
  );
}

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: direction * trackRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="reviews"
      className="bg-[#F6F5F1] px-6 py-16 sm:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 lg:grid-cols-[180px_1fr] lg:gap-12">

          {/* Section heading */}
          <div className="flex flex-col justify-between gap-6">

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102D38]">
                  Client Feedback
                </span>
                <span className="h-px w-8 bg-[#E98524]" />
              </div>

              <h2 className="mt-4 text-3xl font-medium leading-[1.1] tracking-tight text-[#09232E]">
                Trusted by
                <br />
                Vessel Owners.
              </h2>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scroll(-1)}
                aria-label="Previous reviews"
                className="grid size-9 place-items-center rounded-full border border-[#09232E]/40 text-[#09232E] transition-colors hover:border-[#E98524] hover:bg-[#E98524] hover:text-white"
              >
                <ArrowLeft size={15} />
              </button>

              <button
                onClick={() => scroll(1)}
                aria-label="Next reviews"
                className="grid size-9 place-items-center rounded-full border border-[#09232E]/40 text-[#09232E] transition-colors hover:border-[#E98524] hover:bg-[#E98524] hover:text-white"
              >
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Reviews */}
          <div
            ref={trackRef}
            className="grid grid-flow-col auto-cols-[88%] gap-0 overflow-x-auto snap-x snap-mandatory scrollbar-hide md:auto-cols-[48%] lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-3 lg:overflow-visible"
          >
            {testimonials.map((t, index) => (
              <article
                key={t.name}
                className={`flex min-w-0 snap-start flex-col justify-between border-t border-[#D9D6CE] pt-5 pb-2 lg:border-t-0 lg:pt-0 lg:pb-0 ${
                  index !== 0
                    ? "lg:border-l lg:border-[#D9D6CE] lg:pl-7"
                    : "lg:pr-7"
                }`}
              >
                {/* Quote */}
                <div>
                  <Quote
                    size={24}
                    strokeWidth={0}
                    fill="#E98524"
                    className="mb-3 text-[#E98524]"
                  />

                  <blockquote className="max-w-sm text-[13px] leading-[1.8] text-[#34444A]">
                    "{t.quote}"
                  </blockquote>
                </div>

                {/* Author */}
                <div className="mt-7 flex items-center gap-3">
                  <Avatar name={t.name} src={t.avatar} />

                  <div>
                    <h3 className="text-[12px] font-bold text-[#09232E]">
                      {t.name}
                    </h3>
                    <p className="mt-1 text-[10px] text-[#777A76]">
                      {t.company}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
