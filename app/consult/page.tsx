import { ProductPageTemplate, ProductPageContent } from "@/components/ProductPageTemplate";

const content: ProductPageContent = {
  eyebrow: "Virtual care",
  name: "Adams Consult",
  tagline: "Video and voice consults that run on low bandwidth, with notes that drop straight into the patient's record.",
  intro: "Stop switching between a video app and your charting software. Adams Consult integrates directly into the EMR, optimizing data usage so calls stay connected even on 3G networks.",
  fields: [
    { label: "Bandwidth", value: "Optimized, low-data" },
    { label: "Notes", value: "Auto-linked to record" },
    { label: "Access", value: "Doctor & patient app" },
    { label: "Network", value: "3G/4G resilient" },
  ],
  capabilities: [
    { title: "Integrated Charting", description: "Document the visit on the same screen as the video feed, saving everything instantly to the patient file." },
    { title: "Low-Bandwidth Mode", description: "Automatically degrades to high-quality audio if the video connection drops, keeping the consult alive." },
    { title: "Patient Portal", description: "A simple, secure link for patients to join their consult without downloading heavy applications." },
    { title: "Automated Billing", description: "Consult durations and codes are automatically passed to the billing module when the call ends." },
  ],
  ctaHeadline: "Launch virtual care that your patients can actually access.",
  heroImage: "/screen-consult.png",
  heroImageAlt: "Adams Consult virtual care video and charting interface",
};

export default function ConsultPage() {
  return <ProductPageTemplate content={content} />;
}