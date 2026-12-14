import Link from "next/link";
import PageBanner from "@/components/layouts/pageBanner";
import ContactForm from "@/components/pages/contactForm";
import AreasWeServe from "@/components/pages/AreasWeServe";
import FAQSection from "@/app/(root)/[slug]/FAQSection";
import { BRANCHES } from "@/lib/branchLocationData";
import {
  CheckCircle2,
  Stethoscope,
  ShieldCheck,
  Clock,
  MapPin,
  ArrowRight,
  Phone,
} from "lucide-react";

export default function LocationTreatmentPage({
  city,
  branchKey,
  slug,
  bannerTitle,
  bannerDescription,
  bannerImage = "/uploads/1752746168716-PRP 1.jpg",
  introHeading,
  introParagraphs = [],
  localContextHeading,
  localContextPoints = [],
  treatments = [],
  processSteps = [],
  doctorNote,
  faqs = [],
  branchTransplantHref,
}) {
  const branchInfo = BRANCHES[branchKey] || {};
  const whatsappUrl = `https://api.whatsapp.com/send?phone=919217958539&text=${encodeURIComponent(
    `Hi, I want to book a hair fall and hair loss treatment consultation in ${city}`
  )}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.clinicryan.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Treatments",
        item: "https://www.clinicryan.com/treatments",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Hair Fall & Loss Treatment in ${city}`,
        item: `https://www.clinicryan.com/treatments/${slug}`,
      },
    ],
  };

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <div className="bg-white overflow-x-hidden">
        <PageBanner
          breadcrumb={`Hair Fall & Loss Treatment in ${city}`}
          title={bannerTitle}
          description={bannerDescription}
          bgImage={bannerImage}
          alt={`Hair Fall and Hair Loss Treatment at Ryan Clinic ${city}`}
          badgeText={`Doctor-Led Clinical Hair Care · ${city}`}
          whatsappUrl={whatsappUrl}
        />

        {/* ── Overview + Consultation Form ── */}
        <section className="py-12 md:py-16">
          <div className="containerFull px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
              <div className="w-full lg:w-2/3 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="block w-8 h-px bg-[#D32F2F]" />
                  <span className="text-[#D32F2F] text-[11px] font-semibold tracking-[0.22em] uppercase">
                    Clinical Evaluation — {city}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#302658] leading-tight">
                  {introHeading}
                </h2>

                <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed">
                  {introParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Local Context Card */}
                {localContextPoints.length > 0 && (
                  <div className="rounded-2xl bg-[#F7F5F2] border border-[#E0D8CF] p-6 space-y-4">
                    <h3 className="text-lg sm:text-xl font-bold text-[#302658]">
                      {localContextHeading}
                    </h3>
                    <ul className="space-y-3">
                      {localContextPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D32F2F] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Quick CTAs */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/book-appointment"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D32F2F] hover:bg-[#B80712] text-white text-sm font-semibold transition-colors"
                  >
                    Book Free Scalp Assessment
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={`tel:${branchInfo.phone || "+91-9911111247"}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-gray-300 text-[#302658] hover:border-[#D32F2F] hover:text-[#D32F2F] text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {branchInfo.phone || "+91-9911111247"}
                  </a>
                  {branchTransplantHref && (
                    <Link
                      href={branchTransplantHref}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F7F5F2] border border-[#E0D8CF] text-[#302658] hover:border-[#D32F2F] text-sm font-semibold transition-colors"
                    >
                      Hair Transplant in {city}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>

              <div className="w-full lg:w-1/3">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* ── Treatment Options ── */}
        <section className="py-14 md:py-20 bg-[#F7F5F2]">
          <div className="containerFull px-4 md:px-6">
            <div className="max-w-3xl mb-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="block w-8 h-px bg-[#D32F2F]" />
                <span className="text-[#D32F2F] text-[11px] font-semibold tracking-[0.22em] uppercase">
                  Treatment Options
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#302658]">
                Doctor-Led Hair Loss Treatments in {city}
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed">
                Every treatment plan at Ryan Clinic {city} begins with a clinical scalp and follicle evaluation so therapy is matched to your diagnosis rather than a one-size-fits-all package.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {treatments.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#E0D8CF] shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-widest text-[#D32F2F] mb-2">
                      {t.category}
                    </span>
                    <h3 className="text-xl font-bold text-[#302658] mb-2">
                      {t.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-4">
                      {t.description}
                    </p>
                    <ul className="space-y-2 mb-5">
                      {t.highlights.map((h, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-gray-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D32F2F] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {t.href && (
                    <Link
                      href={t.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D32F2F] hover:underline"
                    >
                      {t.ctaLabel || "Learn More"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Clinical Process + Doctor-Led Standards ── */}
        <section className="py-14 md:py-20 bg-white">
          <div className="containerFull px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="block w-8 h-px bg-[#D32F2F]" />
                  <span className="text-[#D32F2F] text-[11px] font-semibold tracking-[0.22em] uppercase">
                    How Treatment Works
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#302658]">
                  Step-by-Step Clinical Consultation Process
                </h2>
                <div className="space-y-4">
                  {processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 p-5 rounded-xl bg-[#F7F5F2] border border-[#E0D8CF]"
                    >
                      <span className="w-8 h-8 rounded-full bg-[#D32F2F] text-white text-sm font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-[#302658] text-base mb-1">
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-2xl p-6 bg-[#1A1430] text-white space-y-4">
                  <div className="flex items-center gap-2 text-[#D4A937] text-xs font-semibold uppercase tracking-widest">
                    <Stethoscope className="w-4 h-4" />
                    <span>Doctor-Led Clinical Team</span>
                  </div>
                  <h3 className="text-xl font-bold">
                    Medical Oversight at Ryan Clinic {city}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {doctorNote}
                  </p>
                  <div className="pt-2 space-y-2.5 text-xs text-white/80 border-t border-white/10">
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#D4A937] shrink-0 mt-0.5" />
                      <span>Sterile, clinical-grade protocols and single-use consumables</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#D4A937] shrink-0 mt-0.5" />
                      <span>{branchInfo.hours || "Mon – Sat: 9:00 AM – 7:00 PM"}</span>
                    </div>
                    {branchInfo.address && (
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#D4A937] shrink-0 mt-0.5" />
                        <span>{branchInfo.address}</span>
                      </div>
                    )}
                  </div>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      href="/doctors"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg bg-[#D32F2F] hover:bg-[#B80712] text-white transition-colors"
                    >
                      Meet Our Doctors
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href="/cost"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
                    >
                      View Cost Guide
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Areas We Serve + Clinic Details ── */}
        <AreasWeServe city={city} branch={branchKey} />

        {/* ── FAQs ── */}
        {faqs.length > 0 && <FAQSection faqs={faqs} />}
      </div>
    </>
  );
}
