"use client";

import { Business } from "@/app/types/business";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#services", id: "service" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

function Navbar({ business }: { business: Business }) {
  const [active, setActive] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  const phoneDisplay = business.contact.phone;
  const phoneHref = `tel:${phoneDisplay.replace(/[^+\d]/g, "")}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full px-4 pt-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`relative mx-auto flex h-[68px] w-full max-w-[1680px] items-center justify-between rounded-2xl px-3 transition-all duration-300 sm:px-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8 ${
          scrolled
            ? "border border-white/10 bg-[#0B192C]/95 shadow-xl shadow-black/20 backdrop-blur-md"
            : "border border-transparent bg-gradient-to-b from-[#0B192C]/75 to-transparent"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => {
            setActive("home");
            closeMenu();
          }}
          className="flex shrink-0 items-center gap-2.5 justify-self-start"
        >
          <Image
            src={business.logo}
            alt={`${business.name} logo`}
            width={78}
            height={78}
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />

          <div className="flex flex-col justify-center">
            <span className="text-[18px] font-bold leading-none tracking-[-0.03em] text-[#F5F1E8] sm:text-[20px]">
              {business.name}
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#DCE6E1]/85">
              {business.shortName}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((item) => {
            const isActive = active === item.id;

            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setActive(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-block py-5 text-[12px] font-semibold uppercase tracking-[0.09em] transition-colors duration-200 hover:text-[#E88935] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E88935] ${
                    isActive ? "text-[#E88935]" : "text-[#F5F1E8]"
                  }`}
                >
                  {item.label}

                  {isActive && (
                    <span className="absolute inset-x-0 bottom-3 h-[2px] rounded-full bg-[#E88935]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Side */}
        <div className="hidden items-center justify-self-end gap-3 lg:flex">
          <a
            href={phoneHref}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2.5 text-[12px] font-semibold text-[#F5F1E8] transition-colors duration-200 hover:border-[#E88935] hover:text-[#E88935]"
          >
            <Phone size={15} aria-hidden="true" className="text-[#E88935]" />
            <span>{phoneDisplay}</span>
          </a>

          <Link
            href="/#booking"
            className="group inline-flex items-center gap-2 rounded-lg bg-[#E88935] px-4 py-2.5 text-[12px] font-bold text-[#0B192C] transition-colors duration-200 hover:bg-[#D97927] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E88935]"
          >
            <span>Request a Survey</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="rounded-xl p-2.5 text-[#F5F1E8] transition-colors hover:bg-white/10 hover:text-[#E88935] lg:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-[76px] rounded-2xl border border-white/10 bg-[#0B192C] p-4 shadow-2xl shadow-black/30 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => {
                      setActive(item.id);
                      closeMenu();
                    }}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors duration-200 hover:bg-white/5 hover:text-[#E88935] ${
                      active === item.id ? "text-[#E88935]" : "text-[#F5F1E8]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-3 grid gap-2 border-t border-white/10 pt-4">
              <a
                href={phoneHref}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-[#F5F1E8] transition-colors hover:border-[#E88935] hover:text-[#E88935]"
              >
                <Phone size={15} aria-hidden="true" className="text-[#E88935]" />
                <span>{phoneDisplay}</span>
              </a>

              <Link
                href="/#booking"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#E88935] px-5 py-3 text-sm font-bold text-[#0B192C] transition-colors hover:bg-[#D97927]"
              >
                <span>Request a Survey</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;