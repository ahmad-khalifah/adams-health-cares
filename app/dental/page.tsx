import { FacilityPageTemplate, FacilityPageContent } from "@/components/FacilityPageTemplate";

const content: FacilityPageContent = {
  eyebrow: "Dental Offices",
  name: "Comprehensive Oral Health",
  tagline: "Preventive, restorative, and cosmetic dentistry delivered in modern clinical suites.",
  intro: "Dental care shouldn't exist in a silo. Our dental suites share your unified Adams Health record, ensuring your dentist has full visibility into your medical history, allergies, and current medications before any procedure begins.",
  details: [
    { label: "Operating Hours", value: "Mon-Sat: 9AM - 6PM" },
    { label: "Consultation", value: "By Appointment" },
    { label: "Tech Backbone", value: "Unified Patient Record" },
    { label: "Emergencies", value: "Priority Triage" },
  ],
  services: [
    {
      title: "Preventive Care",
      description: "Professional cleanings, sealants, and comprehensive oral examinations to maintain long-term dental health.",
    },
    {
      title: "Restorative Dentistry",
      description: "High-quality fillings, crowns, bridges, and root canal therapies to repair and preserve your natural teeth.",
    },
    {
      title: "Oral Surgery",
      description: "Safe and comfortable extractions, including wisdom teeth removal, performed in sterile clinical environments.",
    },
    {
      title: "Pediatric Dentistry",
      description: "Specialized, gentle dental care designed to make children comfortable and build healthy lifelong habits.",
    },
  ],
  ctaHeadline: "Schedule your comprehensive dental evaluation.",
  heroImage: "/images/dental-suite.jpg", 
  heroImageAlt: "Modern dental suite at Adams Health Cares",
};

export default function DentalPage() {
  return <FacilityPageTemplate content={content} />;
}