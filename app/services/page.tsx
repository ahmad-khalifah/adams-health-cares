import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { Stethoscope, Microscope, Activity, Pill, ArrowRight } from "lucide-react";

const SERVICES = [
  {
    id: "general-practice",
    title: "General Practice & Specialist Care",
    description:
      "Our outpatient clinics provide comprehensive primary care, chronic disease management, and specialist referrals. Because our doctors use our unified EMR, they spend less time reading old charts and more time focused on your health.",
    icon: <Stethoscope className="w-8 h-8 text-brand-emerald" />,
    features: ["Routine Check-ups", "Pediatrics", "Internal Medicine", "Chronic Care Tracking"],
  },
  {
    id: "diagnostics",
    title: "Laboratory & Diagnostics",
    description:
      "Fast, precise diagnostic testing. Our in-house pathology labs process routine blood work and specialized tests rapidly, sending results directly to your digital patient record the moment they are verified.",
    icon: <Microscope className="w-8 h-8 text-brand-emerald" />,
    features: ["Hematology", "Clinical Chemistry", "Rapid Screening", "Digital Result Sync"],
  },
  {
    id: "dental",
    title: "Complete Dental Care",
    description:
      "Modern dental suites offering preventive, restorative, and cosmetic dentistry. Your oral health records are seamlessly integrated into your master medical file for a complete view of your overall health.",
    icon: <Activity className="w-8 h-8 text-brand-emerald" />,
    features: ["Preventive Cleanings", "Restorative Procedures", "Digital X-Rays", "Oral Surgery"],
  },
  {
    id: "pharmacy",
    title: "Pharmacy & Dispensary",
    description:
      "Fully stocked dispensaries located within our facilities. Prescriptions are routed digitally from the doctor's desk to the pharmacist, eliminating paper errors and ensuring your medication is ready quickly.",
    icon: <Pill className="w-8 h-8 text-brand-emerald" />,
    features: ["Authentic Medications", "Prescription Review", "Refill Management", "Clinical Advice"],
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-paper text-ink font-sans w-full max-w-[100vw] overflow-x-hidden selection:bg-brand-emerald/30 selection:text-white">
      <SiteNav />
      
      <PageHeader
        eyebrow="Our Services"
        title="Comprehensive healthcare under one unified system."
        description="From routine check-ups to complex diagnostics, Adams Health Cares delivers seamless medical services powered by intelligent technology."
      />

      <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10 bg-paper">
        <div className="max-w-5xl mx-auto space-y-16 sm:space-y-24">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id}
              className={`flex flex-col md:flex-row gap-10 md:gap-16 items-start ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-16 h-16 shrink-0 bg-brand-emerald/10 rounded-2xl flex items-center justify-center border border-brand-emerald/20">
                {service.icon}
              </div>
              
              <div className="flex-1">
                <h2 className="font-display text-3xl font-semibold text-brand-charcoal mb-4 tracking-tight">
                  {service.title}
                </h2>
                <p className="text-lg text-mist leading-relaxed font-light mb-8 max-w-2xl">
                  {service.description}
                </p>
                
                <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-brand-charcoal/80 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link
                  href="/book"
                  className="group inline-flex items-center gap-2 text-brand-emerald font-semibold hover:text-brand-charcoal transition-colors duration-300"
                >
                  Book this service 
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}