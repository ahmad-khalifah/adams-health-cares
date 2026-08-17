import { ProductPageTemplate, ProductPageContent } from "@/components/ProductPageTemplate";

const content: ProductPageContent = {
  eyebrow: "Clinical records",
  name: "Adams EMR",
  tagline: "The operating system for your facility — documentation, scheduling, and billing that keep working through load-shedding and patchy connections.",
  intro: "Adams EMR is built offline-first: every record, chart, and bill stays fully usable without a live connection, then syncs automatically the moment the facility is back online. No lost data, no waiting on a spinner during a consult.",
  fields: [
    { label: "Mode", value: "Offline-first" },
    { label: "Sync", value: "Auto on reconnect" },
    { label: "Devices", value: "Shared tablet ready" },
    { label: "Facilities", value: "Multi-facility ready" },
  ],
  capabilities: [
    { title: "Clinical documentation", description: "Structured charting for visits, vitals, and history, built for fast entry during a busy clinic day." },
    { title: "Scheduling", description: "Appointment booking and queue management that front-desk staff can run without training on a full hospital system." },
    { title: "Billing", description: "Itemized billing tied directly to the patient record, so nothing gets charged or missed by hand." },
    { title: "Facility administration", description: "Staff roles, inventory, and multi-facility oversight for groups running more than one clinic." },
  ],
  ctaHeadline: "See Adams EMR running on your own facility's workflow.",
  heroImage: "/screen-emr.png",
  heroImageAlt: "Adams EMR dashboard and patient queue interface",
};

export default function EMRPage() {
  return <ProductPageTemplate content={content} />;
}