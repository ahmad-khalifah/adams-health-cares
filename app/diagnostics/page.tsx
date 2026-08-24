import { FacilityPageTemplate, FacilityPageContent } from "@/components/FacilityPageTemplate";

const content: FacilityPageContent = {
  eyebrow: "Diagnostic Labs",
  name: "Pathology & Imaging",
  tagline: "Accurate, rapid diagnostic testing integrated directly into your medical record for faster clinical decisions.",
  intro: "Our high-throughput laboratories operate on the same digital backbone as our clinics. The moment your sample is processed, the results are securely synced to your treating physician's dashboard and your personal patient portal—eliminating the need to carry paper test results.",
  details: [
    { label: "Operating Hours", value: "Mon-Sat: 8AM - 8PM" },
    { label: "Turnaround", value: "Same-day for routine" },
    { label: "Tech Backbone", value: "Direct EMR Sync" },
    { label: "Walk-ins", value: "Accepted" },
  ],
  services: [
    {
      title: "Clinical Chemistry",
      description: "Comprehensive metabolic panels, lipid profiles, and liver function tests processed with high precision.",
    },
    {
      title: "Hematology",
      description: "Complete blood counts and coagulation profiles to assist in rapid, accurate diagnoses.",
    },
    {
      title: "Microbiology",
      description: "Culturing and sensitivity testing to ensure targeted and effective antibiotic treatments.",
    },
    {
      title: "Medical Imaging",
      description: "Digital X-rays and ultrasound services, with images instantly attached to your electronic health record.",
    },
  ],
  ctaHeadline: "Get precise diagnostic results without the wait.",
  heroImage: "/images/diagnostic-lab.jpg", 
  heroImageAlt: "Advanced diagnostic equipment at Adams Health Cares",
};

export default function DiagnosticsPage() {
  return <FacilityPageTemplate content={content} />;
}