import Image from "next/image";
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
  ChevronRight,
  ArrowRight
} from "lucide-react";

export default function Home() {
  return (
    <main className="bg-white text-ink font-sans selection:bg-brand-emerald/30 selection:text-brand-charcoalDark w-full max-w-[100vw] overflow-x-hidden">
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

/* ---------------- REUSABLE DECORATIVE VECTORS ---------------- */

function HeroGraphic({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="200" cy="200" r="199" stroke="currentColor" strokeOpacity="0.05" strokeWidth="2" strokeDasharray="4 4" className="animate-[spin_60s_linear_infinite]" />
      <circle cx="200" cy="200" r="140" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
      <circle cx="200" cy="200" r="80" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" className="animate-[spin_40s_linear_infinite_reverse]" strokeDasharray="8 8" />
      <path d="M200 40 L200 360 M40 200 L360 200" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
    </svg>
  );
}

function NetworkBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 100 L400 250 L300 400 L100 100Z" stroke="currentColor" strokeOpacity="0.1" strokeWidth="1" />
      <path d="M400 250 L450 150 L250 50 L100 100" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
      <circle cx="100" cy="100" r="6" fill="currentColor" opacity="0.2" />
      <circle cx="300" cy="400" r="5" fill="currentColor" opacity="0.2" />
      <circle cx="450" cy="150" r="4" fill="currentColor" opacity="0.1" />
      <circle cx="250" cy="50" r="5" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section className="relative bg-white overflow-hidden pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 md:px-10">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <HeroGraphic className="absolute -top-40 -right-40 w-[600px] h-[600px] text-brand-emerald" />
        <HeroGraphic className="absolute -bottom-60 -left-40 w-[800px] h-[800px] text-brand-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Editorial Typography instead of a pill */}
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-8">
          Integrated Healthcare Delivery
        </p>
        
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-brand-charcoal leading-[1.05] tracking-tight mb-8 max-w-5xl mx-auto">
          Driven by technology, <br className="hidden sm:block" /> built for{" "}
          <span className="text-brand-emerald relative whitespace-nowrap">
            patient care
            <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-emerald/20" viewBox="0 0 100 12" preserveAspectRatio="none">
              <path d="M0,10 Q50,0 100,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </span>.
        </h1>
        
        <p className="text-lg sm:text-xl md:text-2xl text-mist leading-relaxed max-w-3xl mx-auto mb-12 font-light">
          We operate modern outpatient clinics, diagnostic laboratories, dental offices, and pharmacy dispensaries all powered by our proprietary, offline resilient healthcare operating system.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Link
            href="/locations"
            className="group w-full sm:w-auto text-center px-8 py-4 bg-brand-emerald text-white font-semibold rounded-lg hover:bg-brand-emeraldLight transition-all duration-300 shadow-lg shadow-brand-emerald/20 flex items-center justify-center gap-2"
          >
            Find a Facility
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/book"
            className="group w-full sm:w-auto text-center px-8 py-4 border border-line text-brand-charcoal font-medium rounded-lg hover:border-brand-charcoal/30 hover:bg-paper transition-all duration-300 flex items-center justify-center gap-2"
          >
            Book a Consultation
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
      icon: <Stethoscope className="w-5 h-5" />,
      image: "/image_4.png.jpeg"
    },
    {
      title: "Diagnostic Laboratories",
      focus: "Fast Precise Testing",
      desc: "High throughput diagnostic labs providing accurate pathology, routine blood work, and rapid results.",
      icon: <Microscope className="w-5 h-5" />,
      image: "/image_3.png.jpeg"
    },
    {
      title: "Dental Offices",
      focus: "Complete Oral Health",
      desc: "Comprehensive dental services from preventive cleanings to restorative procedures in modern clinical suites.",
      icon: <Activity className="w-5 h-5" />,
      image: "/image.png.jpg"
    },
    {
      title: "Pharmacy Services",
      focus: "Trusted Dispensing",
      desc: "Fully stocked dispensaries providing authentic medications, prescription reviews, and clinical advice.",
      icon: <Pill className="w-5 h-5" />,
      image: "/image_2.png.jpeg"
    }
  ];

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 bg-paper overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-20 sm:mb-28 max-w-3xl">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-4">
            Our Integrated Services
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-charcoal tracking-tight leading-[1.1]">
            Comprehensive care across every discipline.
          </h2>
        </div>

        <div className="space-y-24 sm:space-y-32">
          {services.map((s, idx) => (
            <div key={s.title} className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-20 items-center group`}>
              
              <div className="w-full lg:w-1/2 relative h-[350px] sm:h-[450px] lg:h-[550px] rounded-[2rem] overflow-hidden shadow-2xl shadow-brand-charcoal/5 border border-line">
                <div className="absolute inset-0 bg-brand-charcoal/5 z-10 group-hover:bg-transparent transition-colors duration-700" />
                <Image 
                  src={s.image} 
                  alt={s.title}
                  fill
                  className="object-cover transform transition-transform duration-1000 group-hover:scale-105"
                />
              </div>

              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                {/* Clean typographic lockup instead of a pill shape */}
                <div className="flex items-center gap-3 mb-6 text-brand-emerald">
                  {s.icon}
                  <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] font-semibold uppercase">
                    {s.focus}
                  </span>
                </div>
                
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal mb-6 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-lg sm:text-xl text-mist leading-relaxed font-light mb-10 max-w-lg">
                  {s.desc}
                </p>
                
                <Link href="/book" className="inline-flex items-center gap-2 text-brand-emerald font-semibold hover:text-brand-charcoal transition-colors duration-300 w-max border-b-2 border-brand-emerald/30 hover:border-brand-charcoal pb-1">
                  Explore services <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              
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
    <section className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1fr] gap-16 lg:gap-24 items-center relative z-10">
        
        <div className="relative">
          <NetworkBackdrop className="absolute -top-20 -left-20 w-[400px] h-[400px] text-brand-emerald pointer-events-none" />
          
          <div className="relative z-10">
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
              The Digital Backbone
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-charcoal leading-[1.1] tracking-tight mb-8">
              Proprietary technology powering physical care.
            </h2>
            <p className="text-lg sm:text-xl text-mist leading-relaxed font-light max-w-xl">
              We do not rely on fragmented legacy software. Our entire network operates on a single unified operating system engineered specifically for our clinical environments.
            </p>
          </div>
        </div>

        <div className="space-y-6 relative z-10">
          {features.map((f) => (
            <div key={f.title} className="group flex gap-5 p-6 sm:p-8 bg-paper border border-line rounded-3xl hover:border-brand-emerald/30 transition-all duration-300">
              <div className="mt-1 w-10 h-10 rounded-full bg-white flex items-center justify-center shrink-0 border border-line shadow-sm group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-brand-charcoal mb-2 tracking-tight">
                  {f.title}
                </h3>
                <p className="text-mist leading-relaxed font-light">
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
    <section className="py-24 sm:py-32 px-4 sm:px-6 md:px-10 bg-paper border-t border-line">
      <div className="max-w-7xl mx-auto">
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-mist font-semibold mb-16 text-center">
          Why Patients & Health Partners Choose Us
        </p>
        
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {values.map((v, idx) => (
            <div key={v.title} className="relative group">
              <div className="absolute -top-10 -left-6 text-[100px] font-display font-bold text-brand-emerald/5 pointer-events-none group-hover:-translate-y-2 group-hover:text-brand-emerald/10 transition-all duration-500">
                0{idx + 1}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-2 h-2 rounded-full bg-brand-emerald" />
                  <span className="flex-1 h-px bg-line block" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-brand-charcoal mb-4 tracking-tight">
                  {v.title}
                </h3>
                <p className="text-mist leading-relaxed font-light text-lg">
                  {v.desc}
                </p>
              </div>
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
      {/* Stark, minimalist background - no glowing blurs, no grid lines */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white mb-8 tracking-tight leading-[1.1]">
          Modern Clinical Care <br className="hidden sm:block"/> Meeting Intelligent Health Tech.
        </h2>
        <p className="text-lg sm:text-xl text-white/70 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Experience streamlined medical consultations, fast diagnostic testing, and secure digital health records across all our physical locations.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/book"
            className="group w-full sm:w-auto px-10 py-5 bg-brand-emerald text-white font-bold rounded-xl hover:bg-brand-emeraldLight transition-all duration-300 shadow-xl shadow-brand-emerald/20 flex items-center justify-center gap-2"
          >
            Schedule a Visit
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/partners"
            className="w-full sm:w-auto px-10 py-5 border border-white/20 text-white font-medium rounded-xl hover:border-white/40 hover:bg-white/5 transition-all duration-300"
          >
            Partner With Us
          </Link>
        </div>
      </div>
    </section>
  );
}