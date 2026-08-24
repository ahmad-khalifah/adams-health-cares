import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { 
  Stethoscope, 
  Microscope, 
  Activity, 
  Pill, 
  WifiOff, 
  Server, 
  ShieldCheck, 
  ChevronRight 
} from "lucide-react";

export default function Home() {
  return (
    <main className="bg-paper text-ink font-sans selection:bg-brand-emerald/30 selection:text-white w-full max-w-[100vw] overflow-x-hidden">
      <SiteNav />
      <Hero />
      <IntegratedServices />
      <DigitalBackbone />
      <ValueProposition />
      <CTA />
      <Footer />
    </main>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section className="relative bg-white overflow-hidden pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 md:px-10">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_rgba(5,150,105,0.05),_transparent_50%)]" />
      
      <div className="relative max-w-5xl mx-auto text-center">
        
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6 sm:mb-8">
          Integrated Healthcare Delivery
        </p>
        
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-brand-charcoal leading-[1.1] tracking-tight mb-6 sm:mb-8 max-w-4xl mx-auto">
          Driven by technology, <br className="hidden sm:block" /> built for{" "}
          <span className="text-brand-emerald">patient care.</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-mist leading-relaxed max-w-3xl mx-auto mb-10 sm:mb-12 font-light">
          We operate modern outpatient clinics, diagnostic laboratories, dental offices, and pharmacy dispensaries all powered by our proprietary, offline resilient healthcare operating system.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link
            href="/locations"
            className="w-full sm:w-auto text-center px-8 py-4 bg-brand-emerald text-white font-semibold rounded-lg hover:bg-brand-emeraldLight transition-all duration-300 shadow-lg"
          >
            Find a Facility
          </Link>
          <Link
            href="/book"
            className="group w-full sm:w-auto text-center px-8 py-4 border border-line text-brand-charcoal font-medium rounded-lg hover:border-brand-charcoal/30 hover:bg-zinc-50 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Book a Consultation
            <ChevronRight className="w-4 h-4 text-brand-charcoal/70 group-hover:text-brand-charcoal group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------------- INTEGRATED SERVICES ---------------- */

function IntegratedServices() {
  const services = [
    {
      title: "Outpatient Clinics",
      focus: "General & Specialist Care",
      desc: "Expert general practice, specialist consultations, chronic disease management, and preventive clinical care.",
      icon: <Stethoscope className="w-6 h-6 text-brand-emerald" />
    },
    {
      title: "Diagnostic Laboratories",
      focus: "Fast, Precise Testing",
      desc: "High throughput diagnostic labs providing accurate pathology, routine blood work, and rapid results.",
      icon: <Microscope className="w-6 h-6 text-brand-emerald" />
    },
    {
      title: "Dental Offices",
      focus: "Complete Oral Health",
      desc: "Comprehensive dental services from preventive cleanings to restorative procedures in modern clinical suites.",
      icon: <Activity className="w-6 h-6 text-brand-emerald" />
    },
    {
      title: "Pharmacy Services",
      focus: "Trusted Dispensing",
      desc: "Fully stocked dispensaries providing authentic medications, prescription reviews, and clinical advice.",
      icon: <Pill className="w-6 h-6 text-brand-emerald" />
    }
  ];

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10 bg-zinc-50 border-b border-line">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 sm:mb-20">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-4">
            Our Integrated Services
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal tracking-tight">
            Comprehensive care across every discipline.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((s) => (
            <div key={s.title} className="bg-brand-emerald p-8 sm:p-10 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-6 shadow-sm">
                {s.icon}
              </div>
              <h3 className="font-display text-2xl font-semibold text-white mb-2">
                {s.title}
              </h3>
              <p className="font-mono text-xs tracking-wide text-white/90 font-medium mb-4 uppercase">
                {s.focus}
              </p>
              <p className="text-white/80 leading-relaxed text-base sm:text-lg font-light">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- DIGITAL BACKBONE ---------------- */

function DigitalBackbone() {
  const features = [
    {
      title: "Offline Resilient System",
      desc: "Our clinical facilities run on Adams EMR, our custom platform designed to keep records accessible during internet or power interruptions.",
      icon: <WifiOff className="w-5 h-5 text-brand-emerald" />
    },
    {
      title: "Unified Patient Records",
      desc: "Consultations, lab results, and prescriptions sync instantly across our network eliminating lost files and long wait times.",
      icon: <Server className="w-5 h-5 text-brand-emerald" />
    },
    {
      title: "Streamlined Care",
      desc: "Real time data sharing allows our doctors, lab techs, and pharmacists to collaborate seamlessly on your treatment plan.",
      icon: <ShieldCheck className="w-5 h-5 text-brand-emerald" />
    }
  ];

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10 bg-paper">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-20 items-center">
        <div>
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
            The Digital Backbone
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.1] tracking-tight mb-8">
            Proprietary technology powering physical care.
          </h2>
          <p className="text-lg text-brand-charcoal/70 leading-relaxed font-light mb-10 max-w-xl">
            We do not rely on fragmented legacy software. Our entire network operates on a single unified operating system engineered specifically for our clinical environments.
          </p>
        </div>

        <div className="space-y-6">
          {features.map((f) => (
            <div key={f.title} className="flex gap-4 p-6 bg-zinc-50 border border-line rounded-2xl">
              <div className="mt-1">
                {f.icon}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-brand-charcoal mb-2 tracking-tight">
                  {f.title}
                </h3>
                <p className="text-brand-charcoal/70 leading-relaxed font-light">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY CHOOSE US ---------------- */

function ValueProposition() {
  const values = [
    {
      title: "End to End Care",
      desc: "Get consulted, tested, treated, and medicated all within our unified care ecosystem."
    },
    {
      title: "Zero Technical Bottlenecks",
      desc: "Our custom tech stack ensures zero operational downtime, meaning faster check ins and zero lost health data."
    },
    {
      title: "High Clinical Standards",
      desc: "Managed by senior clinicians and experienced medical staff committed to quality, evidence based care."
    }
  ];

  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10 bg-zinc-50 border-t border-line">
      <div className="max-w-6xl mx-auto text-center">
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-charcoal/50 font-semibold mb-12 sm:mb-16">
          Why Patients & Health Partners Choose Us
        </p>
        
        <div className="grid md:grid-cols-3 gap-10 lg:gap-16 text-left">
          {values.map((v) => (
            <div key={v.title} className="relative">
              <span className="w-8 h-px bg-brand-emerald block mb-6" />
              <h3 className="font-display text-2xl font-semibold text-brand-charcoal mb-4 tracking-tight">
                {v.title}
              </h3>
              <p className="text-brand-charcoal/70 leading-relaxed font-light">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */

function CTA() {
  return (
    <section className="relative bg-brand-charcoalDark py-24 sm:py-32 px-4 sm:px-6 md:px-10 text-center overflow-hidden">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-full max-w-2xl h-[300px] bg-white/[0.02] blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-white mb-6 tracking-tight leading-[1.1]">
          Modern Clinical Care Meeting Intelligent Health Tech.
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Experience streamlined medical consultations, fast diagnostic testing, and secure digital health records across all our physical locations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/book"
            className="w-full sm:w-auto px-8 py-4 bg-brand-emerald text-white font-bold rounded-lg hover:bg-brand-emeraldLight transition-all duration-300 shadow-lg"
          >
            Schedule a Visit
          </Link>
          <Link
            href="/partners"
            className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
}