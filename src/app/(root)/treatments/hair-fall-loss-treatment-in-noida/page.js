import LocationTreatmentPage from "@/components/pages/LocationTreatmentPage";

const SLUG = "hair-fall-loss-treatment-in-noida";
const CANONICAL = `https://www.clinicryan.com/treatments/${SLUG}`;

export const metadata = {
  title: "Hair Fall & Hair Loss Treatment in Noida | Sector 18 | Ryan Clinic",
  description:
    "Doctor-led hair fall and hair loss treatment in Sector 18, Noida. Clinical scalp diagnosis, PRP therapy, alopecia management, and Sapphire FUE planning at Ryan Clinic.",
  keywords: [
    "hair fall treatment in noida",
    "hair loss treatment in noida",
    "hair fall clinic sector 18 noida",
    "prp hair treatment noida",
    "alopecia treatment noida",
    "ryan clinic noida",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Hair Fall & Hair Loss Treatment in Noida | Ryan Clinic",
    description:
      "Clinical hair fall evaluation, PRP therapy, and personalised hair loss treatment in Sector 18, Noida at Ryan Clinic.",
    url: CANONICAL,
    siteName: "Ryan Clinic",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.clinicryan.com/uploads/1752746168716-PRP 1.jpg",
        width: 1200,
        height: 630,
        alt: "Hair Fall and Hair Loss Treatment at Ryan Clinic Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hair Fall & Hair Loss Treatment in Noida | Ryan Clinic",
    description:
      "Doctor-led hair fall and hair loss treatment in Sector 18, Noida at Ryan Clinic.",
    images: ["https://www.clinicryan.com/uploads/1752746168716-PRP 1.jpg"],
  },
};

export default function NoidaTreatmentPage() {
  return (
    <LocationTreatmentPage
      city="Noida"
      branchKey="Noida"
      slug={SLUG}
      bannerTitle="Hair Fall & Hair Loss Treatment in Noida"
      bannerDescription="Doctor-led scalp assessment, PRP hair therapy, and medical hair loss care conveniently accessible in Sector 18, Noida."
      bannerImage="/uploads/1752746168716-PRP 1.jpg"
      branchTransplantHref="/hair-transplant-in-noida"
      introHeading="Medical Hair Fall & Thinning Solutions in Sector 18, Noida"
      introParagraphs={[
        "Unexplained hair shedding, thinning at the crown, or receding temples can stem from genetics, scalp inflammation, water quality, or lifestyle stress. At Ryan Clinic Noida (Sector 18, easily reached via Noida Sector 18 and Botanical Garden Metro stations), every patient starts with a clinical scalp evaluation before any treatment is recommended.",
        "We welcome patients from Sector 18, Sector 62, Sector 50, Sector 76, Sector 137, Noida Expressway, Greater Noida, Indirapuram, Vaishali, and Vasundhara seeking transparent, doctor-supervised hair loss care.",
      ]}
      localContextHeading="Why Patients Across Noida & Greater Noida Seek Clinical Hair Care"
      localContextPoints={[
        "High-TDS groundwater across Noida, Greater Noida, and Ghaziabad societies that often leaves hair dry, brittle, and prone to breakage.",
        "Daily NCR commute pollution and seasonal air quality drops that can trigger scalp irritation and excess shedding.",
        "Long office hours across Sector 62, Sector 125, and Noida Expressway IT parks associated with stress-induced telogen effluvium.",
        "Gradual hereditary hair thinning that responds best when evaluated early with a structured clinical plan.",
      ]}
      treatments={[
        {
          category: "Regenerative Therapy",
          title: "PRP Hair Treatment in Noida",
          description:
            "Autologous Platelet-Rich Plasma scalp therapy using your own concentrated growth factors to support thinning hair follicles.",
          highlights: [
            "Convenient Sector 18 access near the Metro",
            "Minimally invasive procedure with topical numbing",
            "Personalised session plan based on scalp assessment",
          ],
          href: "/prp-treatment",
          ctaLabel: "Explore PRP Therapy",
        },
        {
          category: "Medical Dermatology",
          title: "Alopecia & Hair Fall Care",
          description:
            "Diagnostic evaluation and medically supervised care plans for androgenetic alopecia, diffuse thinning, and patchy hair loss.",
          highlights: [
            "Accurate diagnosis before starting therapy",
            "Medically indicated topical and clinical options",
            "Structured follow-up monitoring over time",
          ],
          href: "/alopecia-treatments",
          ctaLabel: "Explore Alopecia Care",
        },
        {
          category: "Surgical Restoration",
          title: "Sapphire FUE Hair Transplant in Noida",
          description:
            "For permanent hair loss where non-surgical therapy alone is not enough, our team plans doctor-led Turkey Sapphire FUE restoration.",
          highlights: [
            "Individual graft and donor area evaluation",
            "Sterile clinical environment and single-use tools",
            "Clear per-graft pricing discussed upfront",
          ],
          href: "/hair-transplant-in-noida",
          ctaLabel: "View Noida Transplant Page",
        },
        {
          category: "Targeted Restoration",
          title: "Female Hair Thinning & Eyebrow Care",
          description:
            "Personalised clinical evaluation for female pattern thinning, postpartum shedding, and sparse eyebrows.",
          highlights: [
            "Respectful, private clinical consultations",
            "Non-surgical and surgical pathways explained clearly",
            "Realistic recovery and regrowth guidance",
          ],
          href: "/female-hair-transplant",
          ctaLabel: "Explore Female Hair Care",
        },
      ]}
      processSteps={[
        {
          title: "Comprehensive Scalp Consultation",
          description:
            "Visit our Sector 18, Noida centre for an in-person scalp evaluation, medical history discussion, and hair loss staging.",
        },
        {
          title: "Tailored Care Plan",
          description:
            "Your clinician explains the likely cause of your hair fall and outlines appropriate medical, PRP, or surgical options without pressure.",
        },
        {
          title: "Clinical Treatment Sessions",
          description:
            "Procedures follow strict clinical hygiene protocols with clear written aftercare instructions.",
        },
        {
          title: "Progress Follow-Ups",
          description:
            "Scheduled check-ins help evaluate scalp response and keep your long-term hair care plan on track.",
        },
      ]}
      doctorNote="At Ryan Clinic Noida, hair loss assessments and treatment plans are overseen by qualified clinicians committed to accurate diagnosis, hygienic clinical standards, and honest outcome expectations."
      faqs={[
        {
          question: "Where is Ryan Clinic located in Noida?",
          answer:
            "Our Noida branch is in Sector 18, Noida, Uttar Pradesh – 201301, close to Noida Sector 18 and Botanical Garden Metro stations, making it convenient for patients from Noida, Greater Noida, and Indirapuram.",
        },
        {
          question: "Can hard water in Noida cause permanent baldness?",
          answer:
            "Hard water typically contributes to dryness, scalp build-up, and hair shaft breakage rather than permanent follicle loss on its own, though it can worsen existing genetic thinning. A clinical scalp exam helps separate water/environmental damage from pattern alopecia.",
        },
        {
          question: "How many PRP sessions are usually needed?",
          answer:
            "The number and spacing of PRP sessions depend on your hair loss pattern, scalp health, and individual response. Your clinician will recommend a tailored schedule after evaluating your scalp.",
        },
        {
          question: "How can I book a hair fall consultation in Noida?",
          answer:
            "You can submit the consultation form on this page, book via /book-appointment, or call +91-9911111247 during clinic hours (Mon – Sat: 9:00 AM – 7:00 PM).",
        },
      ]}
    />
  );
}
