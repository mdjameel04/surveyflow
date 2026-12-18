export function ContactForm() {
  return (
    <section
      id="quote"
      className="relative bg-[#0F2338] py-24 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — High Contrast Authority */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C5A059]">
              Schedule an Inspection
            </p>
            <h2 className="mt-4 text-4xl font-light tracking-tight text-[#F8F7F4] sm:text-5xl">
              Request a{" "}
              <span className="font-serif italic text-[#C5A059]">Survey</span>{" "}
              Quote.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
              Share your vessel details and marina location. We will follow up
              within 24 hours with availability, haul-out coordination, and a
              clear quote.
            </p>

            {/* Trust Anchors to balance form height */}
            <dl className="mt-10 space-y-5 border-t border-white/10 pt-8 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-xs uppercase tracking-[0.15em] text-[#94A3B8]">
                  Response Time
                </dt>
                <dd className="font-medium text-[#F8F7F4]">
                  Within 24 Hours
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-5">
                <dt className="text-xs uppercase tracking-[0.15em] text-[#94A3B8]">
                  Direct Line
                </dt>
                <dd>
                  <a
                    href="tel:+19545550184"
                    className="font-medium text-[#C5A059] hover:text-[#D4B06A]"
                  >
                    (954) 555-0184
                  </a>
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-white/10 pt-5">
                <dt className="text-xs uppercase tracking-[0.15em] text-[#94A3B8]">
                  Standards
                </dt>
                <dd className="font-medium text-[#F8F7F4]">
                  SAMS® · ABYC · USCG Compliant
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column — Crisp White Form Card */}
          <div className="lg:col-span-7">
            <form className="rounded-2xl bg-white p-7 shadow-2xl shadow-black/25 sm:p-10">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-[#334155]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Anderson"
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#334155]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#334155]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(954) 555-0199"
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#334155]">
                    Survey Type *
                  </label>
                  <select
                    required
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  >
                    <option value="">Select a type</option>
                    <option value="pre-purchase">Pre-Purchase Survey</option>
                    <option value="insurance">Insurance Condition & Valuation</option>
                    <option value="damage">Damage & Claims Inspection</option>
                    <option value="appraisal">Fair Market Appraisal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#334155]">
                    Boat Year / Make / Model *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="2018 Grady-White 306"
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#334155]">
                    Vessel Length (ft) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="30"
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#334155]">
                    Marina / Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Fort Lauderdale / Bahia Mar"
                    className="mt-1.5 w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1B2B] placeholder:text-[#94A3B8] focus:border-[#0B1B2B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-7 w-full rounded-full bg-[#0B1B2B] px-6 py-3.5 text-sm font-medium text-[#F8F7F4] transition-colors hover:bg-[#162E47]"
              >
                Request a Survey →
              </button>

              <p className="mt-3 text-center text-xs text-[#5E6B7A]">
                No obligation · Direct response from your surveyor
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}