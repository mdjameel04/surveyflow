
"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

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
    // avatar: "/img2.jpg",
  },
  {
    quote:
      "As a yacht broker, I rely on professionals I can trust. The survey was always accepted by lenders and underwriters.",
    name: "Jessica L.",
    company: "Yacht Broker – Fort Lauderdale",
    // avatar: "/img3.png",
  },
  {
    quote:
      "Excellent service from start to finish. The haul-out, sea trial, and report were well organized and professional.",
    name: "David M.",
    company: "2020 Sea Ray Sundancer 400",
    // avatar: "/img1.png",
  },
  {
    quote:
      "The entire survey process was smooth and professional. Every detail was explained clearly, and the final report was excellent.",
    name: "Robert K.",
    company: "2021 Boston Whaler 350",
  },
  {
    quote:
      "Outstanding attention to detail. Their inspection helped us understand the vessel's condition before making our investment.",
    name: "Sarah T.",
    company: "Yacht Owner – Miami",
  },
  {
    quote:
      "Professional, knowledgeable, and reliable. I would absolutely recommend their marine surveying services.",
    name: "James P.",
    company: "2019 Sea Ray 460",
  },
];

function Avatar({
  name,
  src,
}: {
  name: string;
  src?: string;
}) {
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
    if (!trackRef.current) return;

    const track = trackRef.current;
    const card = track.querySelector(".testimonial-card");

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = 0;

    track.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <section className="border-t border-[#E4E0D8] bg-[#F8F7F4] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">

          {/* Left Content */}
          <div className="lg:col-span-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A6A2F]">
              Client Feedback
            </p>

            <h2 className="mt-4 text-3xl font-light tracking-tight text-[#0B1B2B] sm:text-4xl">
              Trusted by{" "}
              <span className="font-serif italic text-[#C5A059]">
                Vessel
              </span>{" "}
              Owners.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#5E6B7A]">
              Independent, lender-accepted reports relied on by buyers,
              yacht brokers, and marine insurers across South Florida.
            </p>

            {/* Navigation */}
            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={() => scroll(-1)}
                aria-label="Previous testimonials"
                className="grid size-11 place-items-center rounded-full border border-[#D8D2C6] text-[#0B1B2B] transition hover:bg-[#0B2935] hover:text-white"
              >
                <ArrowLeft size={18} />
              </button>

              <button
                onClick={() => scroll(1)}
                aria-label="Next testimonials"
                className="grid size-11 place-items-center rounded-full border border-[#D8D2C6] text-[#0B1B2B] transition hover:bg-[#0B2935] hover:text-white"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Reviews Carousel */}
          <div className="min-w-0 lg:col-span-9 lg:border-l lg:border-[#E4E0D8] lg:pl-8">

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth scrollbar-hide"
            >
              {testimonials.map((item) => (
                <figure
                  key={item.name}
                  className="testimonial-card flex w-full shrink-0 snap-start flex-col justify-between border-r border-[#E4E0D8] px-6 py-2 first:pl-0 last:border-r-0 sm:w-1/2 lg:w-1/3"
                >
                  <div>
                    {/* Stars */}
                    <div
                      className="flex gap-1 text-[#C5A059]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="text-sm">
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="mt-5 text-[15px] leading-relaxed text-[#334155]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  {/* Client Details */}
                  <figcaption className="mt-8 border-t border-[#E4E0D8]/80 pt-5">
                    <div className="flex items-center gap-3">
                      <Avatar
                        name={item.name}
                        src={item.avatar}
                      />

                      <div>
                        <div className="text-sm font-semibold text-[#0B1B2B]">
                          {item.name}
                        </div>

                        <div className="mt-0.5 text-xs text-[#5E6B7A]">
                          {item.company}
                        </div>
                      </div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
