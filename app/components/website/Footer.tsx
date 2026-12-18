// components/website/Footer.tsx
// Server component, "use client" ki zarurat nahi.

import Image from "next/image";
import Link from "next/link";

export type FooterLink = {
  label: string;
  href: string;
};

export type FooterData = {
  brandTop: string; // "Atlantic Coast"
  brandBottom: string; // "Marine Surveying"
  legalName: string; // "Atlantic Coast Marine Surveying LLC."
  image: string;
  links: FooterLink[]; // Legal links (Privacy, Terms)
  // Optional fields so existing callers won't break
  tagline?: string;
  credentials?: string[];
  navLinks?: FooterLink[];
  phone?: string;
  email?: string;
  serviceRegion?: string;
  ports?: string[];
  hours?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export const defaultFooter: Required<FooterData> = {
  brandTop: "Atlantic Coast",
  brandBottom: "Marine Surveying",
  legalName: "Atlantic Coast Marine Surveying LLC.",
  image: "/images/logo2.png",
  tagline:
    "Independent, unbiased marine inspections accepted by major lenders, marine insurers, and yacht underwriters.",
  credentials: ["SAMS® Accredited", "ABYC Standards", "USCG Compliant"],
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Survey Process", href: "#process" },
    { label: "Inspection Scope", href: "#scope" },
    { label: "Service Area", href: "#coverage" },
    { label: "Client Reviews", href: "#reviews" },
  ],
  phone: "(954) 555-0194",
  email: "surveys@atlanticcoastmarine.com",
  serviceRegion: "South Florida",
  ports: [
    "Fort Lauderdale & Bahia Mar",
    "Miami & Biscayne Bay",
    "West Palm Beach",
    "Boca Raton & Pompano",
  ],
  hours: "Mon – Sat · By Appointment",
  ctaLabel: "Request a Survey",
  ctaHref: "#quote",
  links: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

function sanitizePhoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function Footer({ data }: { data?: Partial<FooterData> }) {
  const footer: Required<FooterData> = {
    ...defaultFooter,
    ...data,
    links: data?.links ?? defaultFooter.links,
    navLinks: data?.navLinks ?? defaultFooter.navLinks,
    credentials: data?.credentials ?? defaultFooter.credentials,
    ports: data?.ports ?? defaultFooter.ports,
  };

 const currentYear = 2026;

  return (
    <footer className="relative border-t border-white/10 bg-[#091829] text-[#f6f4ee]">
      {/* Subtle brass accent top hairline */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#c8a45d]/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 lg:px-14 lg:pt-16">
        {/* Main 4-column grid */}
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand + Authority */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${footer.brandTop} ${footer.brandBottom}, home`}
              className="inline-flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a45d]"
            >
              <Image
                src={footer.image}
                alt={`${footer.brandTop} ${footer.brandBottom}`}
                width={64}
                height={64}
                className="h-14 w-14 shrink-0 object-contain"
              />
              <span className="leading-none">
                <span className="block text-[16px] font-bold uppercase tracking-[0.06em] text-[#f6f4ee]">
                  {footer.brandTop}
                </span>
                <span className="mt-1.5 block text-[10px] font-medium uppercase tracking-[0.22em] text-[#c8a45d]">
                  {footer.brandBottom}
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#f6f4ee]/70">
              {footer.tagline}
            </p>

            {footer.credentials.length > 0 && (
              <ul
                aria-label="Credentials and standards"
                className="mt-6 flex flex-wrap gap-2"
              >
                {footer.credentials.map((cred) => (
                  <li
                    key={cred}
                    className="rounded border border-white/15 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-[#f6f4ee]/85"
                  >
                    {cred}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Column 2: Navigation */}
          <nav aria-label="Footer navigation" className="lg:col-span-2 lg:col-start-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8a45d]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footer.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#f6f4ee]/75 transition-colors hover:text-[#f6f4ee] focus-visible:text-[#f6f4ee] focus-visible:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Service Area */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8a45d]">
              Service Area — {footer.serviceRegion}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#f6f4ee]/75">
              {footer.ports.map((port) => (
                <li key={port}>{port}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs tracking-wide text-[#f6f4ee]/50">
              {footer.hours}
            </p>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8a45d]">
              Direct Contact
            </h2>
            <address className="mt-4 space-y-3 not-italic">
              <a
                href={sanitizePhoneHref(footer.phone)}
                className="block text-base font-semibold tracking-tight text-[#f6f4ee] transition-colors hover:text-[#c8a45d] focus-visible:text-[#c8a45d]"
              >
                {footer.phone}
              </a>
              <a
                href={`mailto:${footer.email}`}
                className="block break-all text-sm text-[#f6f4ee]/75 transition-colors hover:text-[#f6f4ee] focus-visible:text-[#f6f4ee]"
              >
                {footer.email}
              </a>
            </address>

            <Link
              href={footer.ctaHref}
              className="mt-6 inline-flex items-center gap-2 border-b border-[#c8a45d]/70 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#c8a45d] transition-colors hover:border-[#f6f4ee] hover:text-[#f6f4ee]"
            >
              <span>{footer.ctaLabel}</span>
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#f6f4ee]/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {footer.legalName} All rights reserved.
          </p>

          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {footer.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-[#f6f4ee] focus-visible:text-[#f6f4ee] focus-visible:underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;