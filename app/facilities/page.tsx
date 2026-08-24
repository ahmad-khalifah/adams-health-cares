import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { FacilitySwitcher } from "@/components/FacilitySwitcher";
import { Texture } from "@/components/Texture";

export default function NetworkPage() {
  return (
    <main className="bg-paper text-ink font-sans w-full max-w-[100vw] overflow-x-hidden selection:bg-brand-emerald/30 selection:text-brand-charcoal">
      <SiteNav />

      {/* Structured Hero Section */}
      <section className="relative pt-36 sm:pt-48 pb-16 sm:pb-24 px-4 sm:px-6 md:px-10 overflow-hidden border-b border-line bg-zinc-50">
        <Texture opacity={0.04} color="#0f172a" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_rgba(5,150,105,0.08),_transparent_60%)]" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
            The Adams Network
          </p>
          
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-charcoal mb-6 tracking-tight leading-[1.1]">
            Physical facilities, powered by intelligent technology.
          </h1>
          
          <p className="text-lg sm:text-xl text-mist leading-relaxed font-light max-w-2xl mx-auto">
            Our outpatient clinics, diagnostic laboratories, dental offices, and pharmacies operate on a single unified digital backbone ensuring your care is seamless across every touchpoint.
          </p>
        </div>
      </section>

      {/* Interactive Facility Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-10 bg-paper">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:hidden flex justify-center">
             <span className="w-12 h-1 rounded-full bg-line" />
          </div>
          
          {/* Using the new physical facility switcher instead of software products */}
          <FacilitySwitcher />
          
        </div>
      </section>

      <Footer />
    </main>
  );
}