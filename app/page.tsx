import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { ProductSwitcher } from "@/components/ProductSwitcher";
import { VitalsTrace } from "@/components/VitalsTrace";
import { Texture } from "@/components/Texture";
import { LiveClock } from "@/components/LiveClock";
import { WifiOff, Zap, Building2, Smartphone, ChevronRight } from "lucide-react";

export default function Home() {
  return (
    <main className="text-ink font-sans selection:bg-brand-emerald/30 selection:text-brand-charcoal w-full max-w-[100vw] overflow-x-hidden">
      <SiteNav />
      <Hero />
      <CapabilityStrip />
      <Platform />
      <PublicHealth />
      <Mission />
      <CTA />
      <Footer />
    </main>
  );
}

/* ---------------- HERO (Ultra-Minimalist) ---------------- */

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 md:px-10 border-b border-line bg-paper">
      
      {/* Clean, subtle top glow replacing the heavy grid */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-brand-emerald/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center z-10">
        <div className="relative text-center lg:text-left mt-10 md:mt-0">
          
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6 sm:mb-8">
            Care delivery, digitized
          </p>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-brand-charcoal leading-[1.1] tracking-tight mb-6 sm:mb-8 relative">
            The record system <br className="hidden sm:block" /> built for how{" "}
            <span className="text-brand-emerald relative">
              African
              <span className="absolute bottom-1 left-0 w-full h-1.5 bg-brand-emerald/20 -z-10"></span>
            </span>{" "}
            clinics actually run.
          </h1>
          
          <p className="text-base sm:text-lg md:text-xl text-mist leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10 font-light">
            Adams EMR keeps working on a bad connection, in a packed ward, on
            a shared tablet. Your staff spend less time on paperwork and more
            time on patients.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start">
            <Link
              href="/demo"
              className="group w-full sm:w-auto text-center px-8 py-4 bg-brand-emerald text-white font-semibold rounded-lg hover:bg-brand-emeraldLight transition-all duration-300 shadow-lg"
            >
              Book a demo
            </Link>
            <Link
              href="/platform"
              className="group w-full sm:w-auto text-center px-8 py-4 bg-white border border-line text-brand-charcoal font-medium rounded-lg hover:bg-zinc-50 hover:border-brand-charcoal/30 transition-all duration-300 flex items-center justify-center gap-2"
            >
              See the platform 
              <ChevronRight className="w-4 h-4 text-brand-charcoal/70 group-hover:text-brand-charcoal group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-md mx-auto lg:ml-auto">
          <div className="absolute inset-0 bg-brand-charcoal/5 blur-[80px] rounded-full" />
          
          <div className="relative bg-zinc-900 border border-black/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden transform hover:-translate-y-1 transition-transform duration-500">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-brand-emerald animate-pulse" />
                <p className="font-mono text-[9px] sm:text-[10px] tracking-widest text-white/40 uppercase">
                  Patient Record · #A-1042
                </p>
              </div>
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
              </div>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/5 mb-6">
              <div className="pb-4 mb-4 border-b border-white/10">
                <VitalsTrace className="w-full h-10 sm:h-12 opacity-80" />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs sm:text-sm">
                  <span className="text-white/40">System time</span>
                  <LiveClock className="text-white/80 font-mono bg-white/5 px-2 py-1 rounded" />
                </div>
                {[
                  ["Last synced", "Offline, queued", "text-amber-400"],
                  ["Facility", "General Hospital", "text-white/80"],
                  ["Attending", "Dr. N. Adamu", "text-white/80"],
                ].map(([label, value, colorClass]) => (
                  <div key={label} className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-white/40">{label}</span>
                    <span className={`font-mono ${colorClass}`}>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CAPABILITY STRIP ---------------- */

function CapabilityStrip() {
  const items = [
    { text: "Works offline", icon: <WifiOff className="w-4 h-4 text-brand-charcoal/60" /> },
    { text: "Low bandwidth", icon: <Zap className="w-4 h-4 text-brand-charcoal/60" /> },
    { text: "Multi-facility", icon: <Building2 className="w-4 h-4 text-brand-charcoal/60" /> },
    { text: "Shared-device", icon: <Smartphone className="w-4 h-4 text-brand-charcoal/60" /> },
  ];
  return (
    <section className="bg-zinc-50 border-b border-line px-4 sm:px-6 md:px-10 py-6 sm:py-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:flex md:flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-16">
        {items.map((item, i) => (
          <div key={item.text} className="flex items-center gap-4 sm:gap-8">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-2 bg-white border border-line rounded-md hidden sm:block shadow-sm">
                {item.icon}
              </div>
              <span className="font-mono text-[11px] sm:text-[13px] text-brand-charcoal/80 tracking-wide font-medium">
                {item.text}
              </span>
            </div>
            {i < items.length - 1 && (
              <span className="hidden md:block w-px h-6 bg-line rotate-12" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- PLATFORM ---------------- */

function Platform() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-4 sm:mb-6">
              The platform
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.1] tracking-tight">
              One system, from first visit to fulfilled prescription.
            </h2>
          </div>
          <p className="text-mist max-w-sm text-base sm:text-lg leading-relaxed md:pb-2 font-light">
            Seamlessly integrated modules designed to eliminate operational bottlenecks and data silos.
          </p>
        </div>
        
        <ProductSwitcher />
      </div>
    </section>
  );
}

/* ---------------- PUBLIC HEALTH ---------------- */

function PublicHealth() {
  return (
    <section className="relative py-20 sm:py-32 px-4 sm:px-6 md:px-10 overflow-hidden border-t border-line">
      {/* Soft emerald radial glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.05),_transparent_70%)]" />

      {/* Data Node Background Pattern */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #0f172a 1.5px, transparent 0)`,
          backgroundSize: `24px 24px`
        }}
      />

      {/* Structured Glassmorphic Card */}
      <div className="relative max-w-4xl mx-auto text-center z-10 bg-white/60 backdrop-blur-md p-8 sm:p-12 md:p-16 rounded-3xl border border-line shadow-xl shadow-brand-charcoal/5">
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6 sm:mb-8">
          Public health & data
        </p>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal mb-6 sm:mb-8 tracking-tight leading-[1.1]">
          Anonymized, aggregate insight for planning care at scale.
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-mist leading-relaxed mb-10 sm:mb-12 max-w-2xl mx-auto font-light">
          Adams Health works with public health agencies and community
          partners, informing policy and resourcing decisions without ever
          exposing an individual patient record.
        </p>
        
        <Link
          href="/public-health"
          className="group inline-flex items-center gap-1.5 text-brand-charcoal font-medium hover:text-brand-emerald transition-colors duration-300 text-base sm:text-lg"
        >
          More on public health & data 
          <ChevronRight className="w-5 h-5 text-brand-emerald/70 group-hover:text-brand-emerald group-hover:translate-x-1 transition-all" />
        </Link>
      </div>
    </section>
  );
}

/* ---------------- MISSION ---------------- */

function Mission() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10 relative overflow-hidden bg-zinc-50 border-t border-line">
      <div className="max-w-6xl mx-auto">
        
        {/* Premium Dark Mode Card */}
        <div className="bg-brand-charcoalDark rounded-3xl p-8 sm:p-12 md:p-20 shadow-2xl relative overflow-hidden text-white">
          
          {/* Subtle emerald glow inside the dark card */}
          <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-brand-emerald/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 items-start relative z-10">
            <div>
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold">
                Our mission
              </p>
            </div>
            
            <div className="relative mt-4 md:mt-0">
              <span className="absolute -top-10 -left-4 sm:-top-16 sm:-left-8 text-[80px] sm:text-[120px] font-display text-white/10 leading-none pointer-events-none">
                &ldquo;
              </span>
              <p className="relative z-10 font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-[1.3] tracking-tight">
                Clinicians, pharmacies, and patients across Nigeria deserve care
                infrastructure built for the realities of the market they live in,
                not adapted from somewhere else.
              </p>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}

/* ---------------- CTA ---------------- */

function CTA() {
  return (
    <section className="relative bg-zinc-50 py-24 sm:py-32 px-4 sm:px-6 md:px-10 text-center overflow-hidden border-t border-line">
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-full max-w-2xl h-[300px] bg-brand-emerald/[0.03] blur-[100px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal mb-10 tracking-tight leading-tight">
          Get your facility live in weeks.
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            href="/demo"
            className="w-full sm:w-auto px-8 py-4 bg-brand-emerald text-white font-bold rounded-lg hover:bg-brand-emeraldLight transition-all duration-300 shadow-lg"
          >
            Book a demo
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-white border border-line text-brand-charcoal font-medium rounded-lg hover:border-brand-charcoal/30 transition-all duration-300"
          >
            Talk to sales
          </Link>
        </div>
      </div>
    </section>
  );
}