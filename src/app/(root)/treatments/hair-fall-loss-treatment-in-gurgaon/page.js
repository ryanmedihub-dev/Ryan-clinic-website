import LocationTreatmentPage from "@/components/pages/LocationTreatmentPage";

const SLUG = "hair-fall-loss-treatment-in-gurgaon";
const CANONICAL = `https://www.clinicryan.com/treatments/${SLUG}`;

export const metadata = {
  title: "Hair Fall & Hair Loss Treatment in Gurgaon | Sector 46 | Ryan Clinic",
  description:
    "Doctor-led hair fall and hair loss treatment in Sector 46, Gurugram. Scalp assessment, PRP hair therapy, alopecia care, and Sapphire FUE planning at Ryan Clinic Gurgaon.",
  keywords: [
    "hair fall treatment in gurgaon",
    "hair loss treatment in gurgaon",
    "hair loss clinic gurugram sector 46",
    "prp hair treatment gurgaon",
    "alopecia treatment gurgaon",
    "ryan clinic gurgaon",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Hair Fall & Hair Loss Treatment in Gurgaon | Ryan Clinic",
    description:
      "Clinical hair fall evaluation, PRP therapy, and personalised hair loss treatment at Ryan Clinic, Sector 46, Gurgaon.",
    url: CANONICAL,
    siteName: "Ryan Clinic",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.clinicryan.com/uploads/1752746168716-PRP 1.jpg",
        width: 1200,
        height: 630,
        alt: "Hair Fall and Hair Loss Treatment at Ryan Clinic Gurgaon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hair Fall & Hair Loss Treatment in Gurgaon | Ryan Clinic",
    description:
      "Doctor-led hair fall and hair loss treatment in Sector 46, Gurugram at Ryan Clinic.",
    images: ["https://www.clinicryan.com/uploads/1752746168716-PRP 1.jpg"],
  },
};

export default function GurgaonTreatmentPage() {
  return (
    <LocationTreatmentPage
      city="Gurgaon"
      branchKey="Gurgaon"
      slug={SLUG}
      bannerTitle="Hair Fall & Hair Loss Treatment in Gurgaon"
      bannerDescription="Personalised scalp diagnosis, PRP therapy, and medical hair loss care at our Sector 46, Gurugram clinic."
      bannerImage="/uploads/1752746168716-PRP 1.jpg"
      branchTransplantHref="/hair-transplant-in-gurgaon"
      introHeading="Targeted Hair Fall & Thinning Care in Sector 46, Gurugram"
      introParagraphs={[
        "Whether you are noticing early hairline recession, crown thinning, or sudden seasonal shedding, accurate clinical evaluation is the first step toward effective hair loss management. Ryan Clinic's Gurgaon branch in Sector 46 (near Jal Vihar Colony and Millennium City Centre Metro) offers structured, doctor-led consultations.",
        "Working professionals and residents from DLF Phases 1–5, Cyber City, Golf Course Road, Sohna Road, Sushant Lok, and Sector 14–56 visit our Gurugram centre for minimally invasive hair loss therapies and long-term follicle preservation plans.",
      ]}
      localContextHeading="Hair Loss Triggers Commonly Seen Across Gurugram & NCR"
      localContextPoints={[
        "Urban air pollution, dust exposure, and hard water mineral build-up across Gurugram sectors that can irritate the scalp barrier.",
        "Demanding corporate schedules in Cyber City and Golf Course Road contributing to stress-related shedding and irregular nutrition.",
        "Early-stage androgenetic alopecia in men and women where timely clinical intervention helps support existing hair density.",
        "Post-illness or nutritional deficiency hair fall evaluated systematically before starting any targeted therapy.",
      ]}
      treatments={[
        {
          category: "Regenerative Therapy",
          title: "PRP Hair Treatment in Gurgaon",
          description:
            "Autologous Platelet-Rich Plasma micro-injections designed to nourish thinning follicles with minimal downtime for busy schedules.",
          highlights: [
            "Short outpatient visits near Millennium City Centre",
            "Prepared from your own blood for biocompatibility",
            "Customised session frequency after scalp assessment",
          ],
          href: "/prp-treatment",
          ctaLabel: "Explore PRP Therapy",
        },
        {
          category: "Medical Dermatology",
          title: "Alopecia & Shedding Protocols",
          description:
            "Evidence-based medical evaluation and ongoing management for male pattern baldness, female thinning, and alopecia areata.",
          highlights: [
            "Root-cause assessment before treatment selection",
            "Clinician-monitored topical and medical options",
            "Clear expectations and structured follow-ups",
          ],
          href: "/alopecia-treatments",
          ctaLabel: "Explore Alopecia Care",
        },
        {
          category: "Surgical Restoration",
          title: "Sapphire FUE Hair Transplant in Gurgaon",
          description:
            "For areas with permanent follicle loss, our surgical team offers doctor-led Turkey Sapphire FUE planning and transparent per-graft pricing.",
          highlights: [
            "Donor density and hairline evaluation in Sector 46",
            "Single-use, surgical-grade instruments",
            "Dedicated post-operative recovery guidance",
          ],
          href: "/hair-transplant-in-gurgaon",
          ctaLabel: "View Gurgaon Transplant Page",
        },
        {
          category: "Precision Restoration",
          title: "Hairline & Female Hair Thinning Care",
          description:
            "Tailored non-surgical and surgical options for receding temples, widened partings, and eyebrow thinning.",
          highlights: [
            "Individualised facial proportion planning",
            "Confidential one-on-one consultations",
            "Honest discussion of suitability and timelines",
          ],
          href: "/hairline-transplant",
          ctaLabel: "Explore Hairline Care",
        },
      ]}
      processSteps={[
        {
          title: "Scalp & Follicle Examination",
          description:
            "Visit our Sector 46, Gurugram clinic for a thorough scalp check, thinning pattern classification, and medical history review.",
        },
        {
          title: "Clinical Treatment Recommendation",
          description:
            "Receive an honest breakdown of whether medical therapy, PRP sessions, or surgical restoration is appropriate for your goals.",
        },
        {
          title: "Controlled Clinical Procedure",
          description:
            "All sessions are conducted under sterile clinical standards with written aftercare instructions so you can return to work quickly.",
        },
        {
          title: "Ongoing Monitoring",
          description:
            "Follow-up reviews track scalp health and regrowth progress over the coming months.",
        },
      ]}
      doctorNote="Every hair fall consultation at Ryan Clinic Gurgaon is led by trained medical professionals who prioritise accurate diagnosis, sterile clinical practice, and transparent communication."
      faqs={[
        {
          question: "Where is Ryan Clinic located in Gurgaon?",
          answer:
            "Our Gurgaon clinic is located at HOUSE NO- 53, MAIN, Market Rd, Residency Green, Jal Vihar Colony, Sector 46, Gurugram, Haryana 122001 — near Millennium City Centre (Huda City Centre) Metro.",
        },
        {
          question: "Can I return to office after a PRP hair session in Gurgaon?",
          answer:
            "PRP is a minimally invasive outpatient procedure with minimal downtime. Most patients resume routine desk work the same day or next day while following simple scalp aftercare advice.",
        },
        {
          question: "Does Ryan Clinic Gurgaon treat both men and women for hair loss?",
          answer:
            "Yes. We evaluate and treat both male and female hair thinning, diffuse shedding, and alopecia with individualised clinical plans.",
        },
        {
          question: "What are the Gurgaon clinic consultation timings?",
          answer:
            "Our Gurgaon branch operates Monday to Saturday from 10:00 AM to 7:00 PM. Call +91-9911111247 or book online to schedule your visit.",
        },
      ]}
    />
  );
}
