import Image from "next/image";
import Link from "next/link";
import { ArrowRight, AwardIcon, LucideIcon, Shield, Ship } from "lucide-react";
import type { Business } from "../../types/business";

type Expo = {
  icon: LucideIcon;
  value: string;
  desc: string;
  color: string;
};

const Details: Expo[] = [
  { icon: Ship, value: "20+", desc: "Years of Experience", color: "#07343c" },
  { icon: Shield, value: "100%", desc: "Independent & Unbiased", color: "#07343c" },
  { icon: AwardIcon, value: "ABYC", desc: "Standards", color: "#e88935" },
];

/**
 * Skewed, rounded photo frame. The frame is skewed and the image inside
 * is skewed back so the photo itself stays upright.
 */
function SkewFrame({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_25px_50px_-20px_rgba(6,34,43,0.35)] [transform:skewX(-8deg)] ${className}`}
    >
      <div className="absolute inset-[-12%] [transform:skewX(8deg)]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default function AboutSection({ business }: { business: Business }) {
  const data = business.about;

  return (
    <section className="overflow-x-clip bg-[radial-gradient(ellipse_at_top_right,#fcfaf5_0%,#f5f1e8_55%,#eae7de_100%)] px-6 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        {/* Left: copy */}
        <div className="min-w-0">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-charcoal">
            <span>{data.eyebrow}</span>
            <span className="h-px w-8 bg-orange" />
          </div>

          <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-charcoal sm:text-5xl">
            {data.titleTop}{" "}
            {/* <span className="block text-[#0e4a6e]">{data.titleAccent}</span> */}
          </h2>

          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-slate">
            {data.description}
          </p>

          <Link
            href={data.ctaHref}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-ocean px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
          >
            {data.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>

          <div className="mt-10 grid grid-cols-3 divide-x divide-border">
            {Details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.value}
                  className="flex min-w-0 flex-col items-center gap-2 px-2 text-center first:pl-0 last:pr-0 sm:gap-3 sm:px-4"
                >
                  {/* Icon */}
                  <Icon
                    className="h-5 w-5 shrink-0"
                    strokeWidth={1.7}
                    style={{ color: item.color }}
                  />

                  <div className="flex flex-col items-center gap-0.5 sm:flex-row sm:gap-2">
                    {/* Value */}
                    <h3 className="font-bold tracking-tight text-charcoal">
                      {item.value}
                    </h3>

                    {/* Description */}
                    <p className="text-[11px] font-medium leading-snug text-slate sm:text-[13px] sm:leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: photo collage */}
        <div className="relative mx-auto w-full max-w-[640px]">
          {/* soft sea-mist blob behind main photo */}
          <div
            aria-hidden
            className="absolute -left-6 top-10 h-[78%] w-[40%] rounded-[45%_55%_50%_50%] bg-sea-mist/70"
          />

          <div className="relative grid grid-cols-[1.35fr_1fr] gap-4 sm:gap-5">
            <SkewFrame
              src={data.images.main}
              alt="Marine surveyor wearing a cap, sunglasses and life vest on a boat"
              priority
              className="aspect-[3/4] w-full"
            />

            <div className="grid grid-rows-2 gap-4 sm:gap-5">
              <SkewFrame
                src={data.images.top}
                alt="Stainless steel dock cleat on a vessel"
                className="aspect-[4/3] w-full"
              />
              <SkewFrame
                src={data.images.bottom}
                alt="Helm and steering wheel of a motor yacht"
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}