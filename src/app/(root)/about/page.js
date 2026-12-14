import PageBanner from "@/components/layouts/pageBanner";
import AboutSection from "./aboutSection";
import StepsSection from "./stepsSection";
import ChooseSection from "./chooseSection";

export const metadata = {
  title: "About Ryan Clinic | Doctor-Led Sapphire FUE Hair Restoration",
  description:
    "Learn about Ryan Clinic — doctor-led Sapphire FUE hair transplant and clinical hair restoration across Delhi, Mumbai, Hyderabad, Gurgaon, and Noida.",
  alternates: {
    canonical: "https://www.clinicryan.com/about",
  },
};

const page = () => {
  return (
    <>
      <PageBanner
        title="About us"
        description="Doctor-led Sapphire FUE hair restoration and personalised scalp care at Ryan Clinic."
        bgImage="/uploads/about.jpg"
      />
      <AboutSection />
      <StepsSection />
      <ChooseSection />
    </>
  );
};

export default page;
