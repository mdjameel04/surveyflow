// components/website/Footer.tsx
// Server component, "use client" ki zarurat nahi.

import Image from "next/image";
import Link from "next/link";

export type FooterData = {
  brandTop: string; // "Atlantic Coast"
  brandBottom: string; // "Marine Surveying"
  legalName: string; // "Atlantic Coast Marine Surveying LLC."
  image: string;
  links: { label: string; href: string }[];
};

export const defaultFooter: FooterData = {
  brandTop: "Atlantic Coast",
  brandBottom: "Marine Surveying",
  legalName: "Atlantic Coast Marine Surveying LLC.",
  image: "/images/logo2.png",
  links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const NAVY = "#0f2a44";

function Footer({ data = defaultFooter }: { data?: FooterData }) {
  

  return (
    // bg color = sand ka bottom shade. Mask image ko fade karta hai, to ye color niche dikhta hai.
    <footer className="relative isolate overflow-hidden bg-[#f6f4ee]">


      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 pb-8 pt-16 sm:px-8 md:flex-row md:items-center md:pt-20 lg:px-14">
        {/* Brand */}
        <Link
          href="/"
          aria-label={`${data.brandTop} ${data.brandBottom}, home`}
          className="flex shrink-0 items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f2a44]"
        >
             <Image
                        src={data.image}
                        alt="Atlantic Coast Marine Surveying"
                        width={78}
                        height={78}
                        className="h-16 w-16 object-contain"
                      />
          
          <span className="leading-none" style={{ color: NAVY }}>
            <span className="block text-[17px] font-extrabold uppercase tracking-[0.04em]">
              {data.brandTop}
            </span>
            <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.22em] opacity-80">
              {data.brandBottom}
            </span>
          </span>
        </Link>

        {/* Divider (desktop) */}
        <span
          aria-hidden="true"
          className="mx-4 hidden h-12 w-px bg-[#0f2a44]/30 md:block"
        />

        {/* Copyright */}
        <p className="text-sm text-[#0f2a44]/85 md:flex-1">
          2026 {data.legalName}
        </p>

        {/* Legal links */}
        <nav aria-label="Legal">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {data.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm font-semibold text-[#0f2a44] underline-offset-4 transition-colors hover:underline focus-visible:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;

