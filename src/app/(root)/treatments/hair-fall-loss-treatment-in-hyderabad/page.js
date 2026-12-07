import LocationTreatmentPage from "@/components/pages/LocationTreatmentPage";

const SLUG = "hair-fall-loss-treatment-in-hyderabad";
const CANONICAL = `https://www.clinicryan.com/treatments/${SLUG}`;

export const metadata = {
  title: "Hair Fall & Hair Loss Treatment in Hyderabad | Banjara Hills | Ryan Clinic",
  description:
    "Doctor-led hair fall and hair loss treatment in Banjara Hills, Hyderabad. Clinical scalp diagnosis, PRP therapy, alopecia care, and Sapphire FUE planning at Ryan Clinic.",
  keywords: [
    "hair fall treatment in hyderabad",
    "hair loss treatment in hyderabad",
    "hair fall clinic banjara hills hyderabad",
    "prp hair treatment hyderabad",
    "alopecia treatment hyderabad",
    "ryan clinic hyderabad",
  ],
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: "Hair Fall & Hair Loss Treatment in Hyderabad | Ryan Clinic",
    description:
      "Doctor-led hair fall evaluation, PRP therapy, and personalised hair loss treatment at Ryan Clinic, Banjara Hills, Hyderabad.",
    url: CANONICAL,
    siteName: "Ryan Clinic",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.clinicryan.com/uploads/Hyderabad.webp",
        width: 1200,
        height: 630,
        alt: "Hair Fall and Hair Loss Treatment at Ryan Clinic Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hair Fall & Hair Loss Treatment in Hyderabad | Ryan Clinic",
    description:
      "Clinical hair fall and hair loss treatment in Banjara Hills, Hyderabad at Ryan Clinic.",
    images: ["https://www.clinicryan.com/uploads/Hyderabad.webp"],
  },
};

export default function HyderabadTreatmentPage() {
  return (
    <LocationTreatmentPage
      city="Hyderabad"
      branchKey="Hyderabad"
      slug={SLUG}
      bannerTitle="Hair Fall & Hair Loss Treatment in Hyderabad"
      bannerDescription="Doctor-led scalp diagnosis, PRP hair therapy, and medical hair loss care at our Banjara Hills, Hyderabad clinic."
      bannerImage="/uploads/Hyderabad.webp"
      branchTransplantHref="/hair-transplant-in-hyderabad"
      introHeading="Clinical Hair Fall Evaluation at Our Banjara Hills, Hyderabad Clinic"
      introParagraphs={[
        "Progressive thinning, widened parting, or persistent daily shedding requires a medical diagnosis before choosing a therapy. At Ryan Clinic on Road No. 14, Banjara Hills, our clinical team evaluates scalp health, follicular miniaturisation, and underlying triggers before recommending a treatment plan.",
        "Patients visiting from Banjara Hills, Jubilee Hills, Gachibowli, Madhapur, Hitech City, Kondapur, and Secunderabad can schedule an in-person scalp assessment to determine whether non-surgical medical care, PRP sessions, or surgical restoration is clinically appropriate.",
      ]}
      localContextHeading="Common Hair Fall Factors We Evaluate in Hyderabad"
      localContextPoints={[
        "Hard borewell water and seasonal humidity shifts across Hyderabad neighbourhoods that can aggravate scalp dryness, flaking, and breakage.",
        "High-stress IT corridor work schedules in Hitech City, Gachibowli, and Madhapur linked with telogen effluvium and disrupted sleep cycles.",
        "Hereditary male and female pattern thinning (androgenetic alopecia) assessed early to help preserve existing native density.",
        "Nutritional and hormonal contributors reviewed during consultation so treatment addresses root causes rather than surface symptoms.",
      ]}
      treatments={[
        {
          category: "Regenerative Therapy",
          title: "PRP Hair Treatment in Hyderabad",
          description:
            "Autologous Platelet-Rich Plasma therapy prepared from your own blood and delivered via clinical micro-injections to support weakened follicles.",
          highlights: [
            "Minimally invasive outpatient session at Banjara Hills",
            "Topical numbing for patient comfort",
            "Session spacing tailored to scalp response",
          ],
          href: "/prp-treatment",
          ctaLabel: "Explore PRP Therapy",
        },
        {
          category: "Medical Dermatology",
          title: "Alopecia & Hair Fall Management",
          description:
            "Structured diagnosis and medically supervised treatment plans for androgenetic alopecia, diffuse shedding, and patchy hair loss.",
          highlights: [
            "Scalp and pattern evaluation before prescribing",
            "Targeted topical and medical regimens where indicated",
            "Periodic progress reviews with our clinical team",
          ],
          href: "/alopecia-treatments",
          ctaLabel: "Explore Alopecia Care",
        },
        {
          category: "Surgical Restoration",
          title: "Turkey Sapphire FUE Hair Transplant",
          description:
            "When follicle loss is permanent and donor density is suitable, our surgical team plans doctor-led Sapphire FUE restoration.",
          highlights: [
            "Individual graft assessment and natural hairline design",
            "Sterile operating environment with structured aftercare",
            "Transparent per-graft cost discussion upfront",
          ],
          href: "/hair-transplant-in-hyderabad",
          ctaLabel: "View Hyderabad Transplant Page",
        },
        {
          category: "Facial & Density Care",
          title: "Beard, Eyebrow & Female Hair Care",
          description:
            "Dedicated non-surgical and follicular restoration options for female thinning, sparse eyebrows, and patchy facial hair.",
          highlights: [
            "Private, personalised clinical consultation",
            "Angle-matched restoration planning",
            "Realistic timeline and outcome discussion",
          ],
          href: "/female-hair-transplant",
          ctaLabel: "Explore Female Hair Restoration",
        },
      ]}
      processSteps={[
        {
          title: "In-Person Scalp & History Assessment",
          description:
            "Meet the clinical team at our Banjara Hills branch for a detailed scalp inspection, shedding pattern review, and medical history check.",
        },
        {
          title: "Diagnosis & Personalised Plan",
          description:
            "We explain whether your hair fall is temporary shedding, early pattern thinning, or advanced loss, and outline suitable non-surgical or surgical options.",
        },
        {
          title: "Doctor-Supervised Sessions",
          description:
            "Treatments such as PRP or medical hair loss protocols are performed in a controlled clinical environment with clear aftercare instructions.",
        },
        {
          title: "Scheduled Follow-Ups",
          description:
            "Progress is tracked over follow-up visits so your plan can be adjusted based on how your scalp and follicles respond.",
        },
      ]}
      doctorNote="Consultations and procedures at Ryan Clinic Hyderabad are guided by qualified medical professionals following standardised clinical hygiene, informed risk disclosure, and realistic outcome planning."
      faqs={[
        {
          question: "Where is Ryan Clinic located in Hyderabad?",
          answer:
            "Our Hyderabad branch is located at 2nd Floor, 8-2, 316/A/6/A, Road No. 14, Banjara Hills, Hyderabad – 500034 (Above SBI Bank), easily accessible from Jubilee Hills, Gachibowli, and Hitech City.",
        },
        {
          question: "How do I know if I need PRP, medical therapy, or a hair transplant?",
          answer:
            "Suitability depends on whether your follicles are still active or permanently miniaturised. During your consultation at our Banjara Hills clinic, the doctor examines your scalp density and explains which option fits your stage of hair loss.",
        },
        {
          question: "How long does a typical hair fall consultation take?",
          answer:
            "An initial in-person scalp evaluation and treatment planning consultation typically takes 20 to 30 minutes, including time to discuss realistic timelines and transparent pricing.",
        },
        {
          question: "What are the consultation hours at the Hyderabad clinic?",
          answer:
            "The Hyderabad branch is open Monday to Saturday from 9:00 AM to 7:00 PM. You can book online or call +91-9911111247 to reserve a slot.",
        },
      ]}
    />
  );
}
