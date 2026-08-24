import { FacilityPageTemplate, FacilityPageContent } from "@/components/FacilityPageTemplate";

const content: FacilityPageContent = {
  eyebrow: "Outpatient Clinics",
  name: "General & Specialist Care",
  tagline: "Expert medical consultations powered by instant digital records. No lost files, no double-testing, no unnecessary waiting.",
  intro: "Our modern outpatient clinics are designed around the patient experience. By running our facilities on our proprietary EMR technology, your doctor has your complete medical history the moment you step into the consultation room, allowing them to focus entirely on your care.",
  details: [
    { label: "Operating Hours", value: "Mon-Sat: 8AM - 8PM" },
    { label: "Walk-ins", value: "Welcome" },
    { label: "Tech Backbone", value: "Adams EMR Integrated" },
    { label: "Wait Time", value: "< 15 Minutes avg." },
  ],
  services: [
    {
      title: "General Practice",
      description: "Comprehensive primary care, routine check-ups, and immediate attention for non-emergency illnesses.",
    },
    {
      title: "Specialist Consultations",
      description: "Access to experienced specialists across internal medicine, pediatrics, and more, with seamless internal referrals.",
    },
    {
      title: "Chronic Disease Management",
      description: "Ongoing, data-driven care plans for hypertension, diabetes, and other chronic conditions, tracked accurately in your digital file.",
    },
    {
      title: "Preventive Clinical Care",
      description: "Proactive health screenings, immunizations, and wellness checks to keep you out of the hospital.",
    },
  ],
  ctaHeadline: "Experience a clinic where technology works for you.",
  heroImage: "/images/clinic-room.jpg", 
  heroImageAlt: "Modern consultation room at Adams Health Cares",
};

export default function ClinicsPage() {
  return <FacilityPageTemplate content={content} />;
}