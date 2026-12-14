"use client";

import { useState } from "react";
import useTrackCTA from "@/lib/useTrackCTA";
import ClinicHighlightsCard from "@/components/common/ClinicHighlightsCard";

/* ══════════════════════════════════════════════════════
   WHY CHOOSE US
══════════════════════════════════════════════════════ */

function getWhyItems(city) {
  return [
    {
      title: "Doctor-Led Clinical Planning & Surgery",
      body: `At Ryan Clinic in ${city}, your scalp evaluation, hairline design, and key surgical steps are overseen and performed by our medical team rather than handed off without doctor supervision.`,
    },
    {
      title: "Careful Graft Preservation Protocol",
      body: "Using fine micro-instruments and controlled graft storage, we focus on minimizing time outside the body to support follicle viability. Actual growth and density depend on donor quality and individual healing.",
    },
    {
      title: "Sterile Operating Theatre Protocols",
      body: "Procedures are performed in a sterile clinical environment using single-use, surgical-grade instruments and structured infection-control practices.",
    },
    {
      title: "Transparent Consultation & Quotes",
      body: "Your treatment plan and estimated graft count are discussed after an in-person scalp evaluation so you understand the full cost before committing. Contact our team to ask about available payment options.",
    },
    {
      title: "Structured Recovery & Healing Guidance",
      body: "Sapphire FUE uses fine recipient channels to limit surrounding tissue trauma. Most patients resume light desk work within about a week, with gradual hair growth maturing over 12–18 months.",
    },
    {
      title: "Post-Procedure Follow-Up Care",
      body: `Our care continues after your procedure day. Ryan Clinic provides scheduled post-procedure follow-up consultations and recovery guidance across our branches.`,
    },
  ];
}

export default function WhyChooseUs({
  city = "Delhi",
  items,
  hideStats = false,
  badgeText,
  heading,
  description,
  imageTitle,
  imageCaption,
  imageAlt,
  ctaLabel,
  ctaWhatsappUrl,
  ctaNote,
}) {
  const [open, setOpen] = useState(0);
  const whyItems = items && items.length > 0 ? items : getWhyItems(city);
  const trackCTA = useTrackCTA();

  return (
    <section className="py-16 md:py-24 bg-[#fff5ec]">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section top label */}
        <div className="flex items-center gap-3 mb-4 md:mb-8">
          <span className="block w-8 h-px bg-[#D32F2F]" />
          <span className="text-[#D32F2F] text-[11px] font-semibold tracking-[0.22em] uppercase">
            {badgeText || "Why Choose Ryan Clinic"}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* ── Left panel ── */}
          <div className="lg:sticky lg:top-28">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-5">
              {heading || (
                <>
                  Why Patients Choose
                  <br />
                  <span className="text-[#D32F2F]">
                    Ryan Clinic for Hair Transplant
                    <br />
                  </span>
                  in {city}
                </>
              )}
            </h2>

            <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed mb-8 max-w-lg">
              {description ||
                `When comparing hair transplant clinics in ${city}, patients should consider the medical team, treatment planning, graft handling, hairline design, hygiene, pricing transparency, and aftercare. Ryan Clinic focuses on doctor-led planning, personalised graft assessment, and structured follow-up support.`}
            </p>

            {/* Shared highlights grid */}
            {!hideStats && <ClinicHighlightsCard variant="light" className="mb-8" />}

            {/* Clinic image */}
            <div className="relative rounded-2xl overflow-hidden h-60 sm:h-72 shadow-sm border border-gray-100">
              <img
                src="/uploads/gallery.jpg"
                alt={imageAlt || (imageCaption ? `Ryan Clinic ${imageCaption} ${city}` : `Ryan Clinic Hair Transplant ${city}`)}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />

              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.72) 0%, transparent 55%)",
                }}
              />

              <div className="absolute inset-y-0 left-0 w-1 bg-[#D32F2F]" />

              <div className="absolute bottom-0 inset-x-0 p-5">
                <span className="block w-6 h-0.5 mb-2 rounded-full bg-yellow-400/80" />
                <p className="text-sm font-bold text-white leading-snug">
                  {imageTitle || "Personalised Hair Restoration Care"}
                </p>
                <p className="text-[11px] text-white/55 mt-0.5">
                  {imageCaption || `${city} Hair Transplant Specialists`}
                </p>
              </div>
            </div>
          </div>

          {/* ── Right panel ── */}
          <div>
            <div className="divide-y divide-gray-100">
              {whyItems.map((item, i) => (
                <div key={i}>
                  <button
                    onClick={() => setOpen(open === i ? null : i)}
                    className="w-full flex items-start gap-5 py-6 text-left group"
                  >
                    <span
                      className={`text-xs font-semibold tracking-[0.15em] shrink-0 pt-0.5 transition-colors duration-200 ${open === i
                        ? "text-[#D32F2F]"
                        : "text-gray-600 group-hover:text-[#D32F2F]"
                        }`}
                    >
                      0{i + 1}
                    </span>

                    <div className="flex-1 flex items-center justify-between gap-4 min-w-0">
                      <span
                        className={`font-semibold text-sm md:text-base leading-snug tracking-tight transition-colors duration-200 ${open === i
                          ? "text-gray-900"
                          : "text-gray-700 group-hover:text-gray-900"
                          }`}
                      >
                        {item.title}
                      </span>

                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-all duration-200 ${open === i
                          ? "bg-[#D32F2F] border-[#D32F2F] text-white"
                          : "border-gray-200 text-gray-400 group-hover:border-gray-400"
                          }`}
                      >
                        <svg
                          className="w-3 h-3 transition-transform duration-200"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          style={{
                            transform:
                              open === i
                                ? "rotate(45deg)"
                                : "rotate(0deg)",
                          }}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4.5v15m7.5-7.5h-15"
                          />
                        </svg>
                      </span>
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${open === i
                      ? "max-h-60 opacity-100"
                      : "max-h-0 opacity-0"
                      }`}
                  >
                    <p className="pl-10 pb-6 text-xs md:text-sm text-gray-500 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 pt-8 border-t border-gray-100">
              <div className="flex flex-wrap gap-3">
                <a
                  href={
                    ctaWhatsappUrl ||
                    `https://api.whatsapp.com/send?phone=919217958539&text=Hi,%20I%20want%20a%20free%20scalp%20analysis%20in%20${encodeURIComponent(city)}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 bg-[#D32F2F] hover:bg-red-700 text-white font-semibold py-4 px-7 text-sm tracking-wide transition-colors rounded-xl justify-center"
                  onClick={() => trackCTA({ type: "whatsapp", ctaName: "Why Choose Us Book Consultation", buttonLocation: "Why Choose Us Section" })}
                >
                  {ctaLabel || "Book Your Free Scalp Analysis"}

                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                    />
                  </svg>
                </a>

                <a
                  href="tel:+919911111247"
                  className="inline-flex items-center gap-3 border border-gray-200 hover:border-[#D32F2F] text-gray-600 hover:text-[#D32F2F] font-semibold py-4 px-7 text-sm tracking-wide transition-all rounded-xl justify-center"
                  onClick={() => trackCTA({ type: "call", ctaName: "Why Choose Us Call Now", buttonLocation: "Why Choose Us Section" })}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                  Call Now
                </a>
              </div>

              {ctaNote !== false && (
                <p className="text-[11px] text-gray-400 mt-3">
                  {ctaNote ||
                    "Free scalp analysis · Personalized graft count · Transparent pricing · No obligation."}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

