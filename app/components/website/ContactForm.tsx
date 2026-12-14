"use client";

// components/website/ContactForm.tsx
// npm i lucide-react
// Background: /public/images/contact.webp (beach photo)

import Image from "next/image";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export type ContactData = {
  title: string;
  description: string;
  image: string;
  surveyTypes: string[];
  submitLabel: string;
  endpoint: string; // POST JSON yaha jayega
};

export const defaultContact: ContactData = {
  title: "Request a Survey Quote",
  description:
    "Tell us about your vessel and we'll get back to you with scheduling and a tailored quote.",
  image: "/images/footer.webp",
  surveyTypes: [
    "Pre-Purchase Survey",
    "Insurance Condition & Valuation",
    "Fair Market Appraisal",
    "Damage & Claims Inspection",
  ],
  submitLabel: "Request a Survey",
  endpoint: "/api/quote",
};

const NAVY = "#0f2a44";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({
  data = defaultContact,
  slug,
}: {
  data?: ContactData;
  slug?: string; // per-business route slug, server ko batane ke liye
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: bots ye field bhar dete hain
    if (fd.get("website")) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(data.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), slug }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden px-5 py-16 sm:px-8 lg:px-14 lg:py-24"
    >
      <Image
        src={data.image}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none -z-10 select-none object-cover"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Left copy */}
        <div className="max-w-sm">
          <h2
            className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
            style={{ color: NAVY }}
          >
            {data.title}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-[#0f2a44]/85 sm:text-base">
            {data.description}
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-3xl border border-white/60 bg-white/95 p-5 shadow-[0_24px_60px_rgba(15,42,68,0.18)] backdrop-blur-sm sm:p-8">
          {status === "success" ? (
            <div
              role="status"
              className="flex min-h-[320px] flex-col items-center justify-center text-center"
            >
              <CheckCircle2
                size={48}
                strokeWidth={1.6}
                color="#1f9d6b"
                aria-hidden="true"
              />
              <h3
                className="mt-4 text-2xl font-bold"
                style={{ color: NAVY }}
              >
                Request received
              </h3>
              <p className="mt-2 max-w-sm text-sm text-[#44546a]">
                Thanks. We&apos;ll reach out shortly to confirm scheduling and
                send your quote.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-semibold underline underline-offset-4"
                style={{ color: NAVY }}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate={false} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" htmlFor="fullName">
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    className={inputCls}
                  />
                </Field>
                <Field label="Email Address" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={inputCls}
                  />
                </Field>
                <Field label="Phone Number" htmlFor="phone">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className={inputCls}
                  />
                </Field>
                <Field label="Survey Type" htmlFor="surveyType">
                  <select
                    id="surveyType"
                    name="surveyType"
                    required
                    defaultValue=""
                    className={`${inputCls} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 viewBox=%220 0 12 8%22 fill=%22none%22 stroke=%22%230f2a44%22 stroke-width=%221.8%22><path d=%22M1 1.5l5 5 5-5%22/></svg>')] bg-[length:12px_8px] bg-[right_2px_center] bg-no-repeat pr-6`}
                  >
                    <option value="" disabled>
                      Select a type
                    </option>
                    {data.surveyTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Boat Year / Make / Model" htmlFor="boat">
                  <input
                    id="boat"
                    name="boat"
                    type="text"
                    required
                    placeholder="2018 Grady-White 325"
                    className={inputCls}
                  />
                </Field>
                <Field label="Vessel Length (ft)" htmlFor="length">
                  <input
                    id="length"
                    name="length"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={400}
                    required
                    className={inputCls}
                  />
                </Field>
              </div>

              <Field label="Marina / Location" htmlFor="marina">
                <input
                  id="marina"
                  name="marina"
                  type="text"
                  required
                  autoComplete="off"
                  className={inputCls}
                />
              </Field>

              {/* Honeypot, users ko dikhta nahi */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0f2a44] disabled:cursor-not-allowed disabled:opacity-70"
                style={{ backgroundColor: NAVY }}
              >
                {status === "sending" ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                    Sending...
                  </>
                ) : (
                  <>
                    {data.submitLabel}
                    <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>

              <p
                aria-live="polite"
                className="min-h-5 text-center text-sm text-red-700"
              >
                {status === "error"
                  ? "Something went wrong. Please try again or call us directly."
                  : ""}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- helpers ---------- */

const inputCls =
  "mt-1 block w-full bg-transparent text-[15px] text-[#0f2a44] outline-none placeholder:text-[#0f2a44]/35";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#0f2a44]/12 bg-white px-4 py-3 transition focus-within:border-[#0f2a44] focus-within:ring-2 focus-within:ring-[#0f2a44]/15">
      <label
        htmlFor={htmlFor}
        className="block text-xs font-semibold text-[#0f2a44]"
      >
        {label} <span aria-hidden="true">*</span>
      </label>
      {children}
    </div>
  );
}