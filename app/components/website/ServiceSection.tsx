import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Service = {
  title: string;
  desc: string;
  image: string;
  alt: string;
};

// Replace image paths with your real photos (put them in /public/images/services/)
const services: Service[] = [
  {
    title: "Pre-Purchase Survey",
    desc: "Full hull-to-systems inspection before you commit to buy.",
  image: "/images/proces-1.webp",
    alt: "Surveyor inspecting the hull of a motor yacht",
  },
  {
    title: "Insurance Survey",
    desc: "Condition and valuation reports that insurers accept.",
   image: "/images/proces-2.webp",
    alt: "Inboard engine inspected during an insurance survey",
  },
  {
    title: "Damage & Claims",
    desc: "Documented assessment after grounding, storm or collision.",
    image: "/images/proces-3.webp",
    alt: "Close-up of hull being checked for damage",
  },
  {
    title: "Fair Market Appraisal",
    desc: "An independent value you can negotiate or finance against.",
    image: "/images/proces-4.webp",
    alt: "Helm and chartplotter of a motor yacht",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="border-t border-border bg-[#fcfaf5] px-6 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-charcoal">
            <span>Our Services</span>
            <span className="h-px w-8 bg-orange" />
          </div>

          <h2 className="mt-5 font-heading text-4xl font-light leading-[1.1] tracking-[-0.02em] text-charcoal sm:text-5xl">
            Comprehensive{" "}
            <span className="font-accent-italic text-[1.08em] font-medium text-orange">
              Vessel
            </span>{" "}
            Inspections.
          </h2>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-slate">
            From pre-purchase evaluations to insurance and damage assessments,
            we deliver thorough, easy-to-understand reports backed by industry
            standards.
          </p>
        </div>

        {/* Cards */}
        <ul className="mt-14 grid gap-5 sm:gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title}>
              <Link
                href="#contact"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-colors duration-300 hover:border-ocean/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 92vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-lg font-medium tracking-tight text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate">
                    {service.desc}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 pt-1 text-[13px] font-medium text-ocean transition-colors group-hover:text-orange">
                    Learn more
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}