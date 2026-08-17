import { ProductPageTemplate, ProductPageContent } from "@/components/ProductPageTemplate";

const content: ProductPageContent = {
  eyebrow: "Prescriptions",
  name: "Adams Rx",
  tagline: "E-prescriptions that route straight to a partner pharmacy, with fulfillment status visible the moment it changes.",
  intro: "Eliminate paper prescriptions and the errors that come with them. Adams Rx connects your clinicians directly to fulfillment centers, providing a secure, auditable trail from diagnosis to medication pickup.",
  fields: [
    { label: "Routing", value: "Direct to pharmacy" },
    { label: "Status", value: "Live fulfillment" },
    { label: "Trail", value: "Full audit history" },
    { label: "Alerts", value: "Contraindication checks" },
  ],
  capabilities: [
    { title: "Direct Routing", description: "Prescriptions are sent securely to the patient's preferred pharmacy before they even leave the clinic." },
    { title: "Live Status Tracking", description: "Clinicians can see if a prescription has been received, filled, or collected in real-time." },
    { title: "Safety Alerts", description: "Automated checks against the patient's history for allergies and drug interactions." },
    { title: "Digital Refills", description: "Manage chronic medication refills with one-click approvals from the physician dashboard." },
  ],
  ctaHeadline: "Close the loop between your clinic and the pharmacy.",
  heroImage: "/screen-rx.png",
  heroImageAlt: "Adams Rx prescription tracking timeline and status interface",
};

export default function RxPage() {
  return <ProductPageTemplate content={content} />;
}