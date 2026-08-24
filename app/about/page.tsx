import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

const VALUES = [
  {
    title: "Tech-Enabled, Not Tech-Dependent",
    description:
      "We build our facilities with offline-first infrastructure. If the grid goes down, our clinics keep running, and patient records remain fully accessible.",
  },
  {
    title: "Clinicians First",
    description:
      "Every workflow in our network is judged by whether it saves time in a busy consult and allows our doctors to focus entirely on the patient.",
  },
  {
    title: "One Unified Record",
    description:
      "Care, lab tests, and prescriptions share a single digital file. Nothing gets re-typed, lost, or delayed between the consultation room and the pharmacy.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-paper text-ink font-sans w-full max-w-[100vw] overflow-x-hidden selection:bg-brand-emerald/30 selection:text-white">
      <SiteNav />
      
      <PageHeader
        eyebrow="Company"
        title="Elevating the standard of care across Nigeria."
        description="Adams Health Cares operates modern clinical facilities powered by a proprietary digital backbone. We are engineering a healthcare network built for the realities of the market we live in."
      />

      <section className="py-20 px-6 md:px-10 bg-zinc-50 border-b border-line">
        <div className="max-w-6xl mx-auto">
          <p className="font-mono text-xs tracking-widest uppercase text-brand-emerald font-semibold mb-12 text-center">
            Our Core Principles
          </p>
          <div className="grid md:grid-cols-3 gap-10 lg:gap-16">
            {VALUES.map((v) => (
              <div key={v.title} className="relative pt-6">
                <span className="absolute top-0 left-0 w-12 h-1 bg-brand-emerald rounded-full" />
                <h3 className="font-display font-semibold text-xl text-brand-charcoal mb-4 tracking-tight">
                  {v.title}
                </h3>
                <p className="text-base text-mist leading-relaxed font-light">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-brand-charcoalDark overflow-hidden py-24 px-6 md:px-10 text-center">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.15),_transparent_60%)]" />
        
        <div className="relative max-w-3xl mx-auto">
          <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emeraldLight font-semibold mb-6">
            The Standard
          </p>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl font-medium text-white leading-snug tracking-tight">
            The precision a surgeon brings to an operating table is the same precision we expect from our clinics. No shortcuts, no dropped details, no room for a workflow that gets in the way of care.
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 sm:py-32 px-6 md:px-10 bg-paper">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-mono text-xs tracking-widest uppercase text-brand-emerald font-semibold mb-4">
              Leadership
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-brand-charcoal tracking-tight">
              The team building Adams Health Cares.
            </h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* CEO Bio */}
            <div className="p-8 rounded-2xl bg-zinc-50 border border-line text-center">
              <div className="w-24 h-24 bg-brand-charcoal/10 rounded-full mx-auto mb-6 flex items-center justify-center text-brand-charcoal/30">
                Photo
              </div>
              <h3 className="font-display font-semibold text-xl text-brand-charcoal">
                Dr. Nafiu Adamu Ahmad
              </h3>
              <p className="text-brand-emerald font-medium text-sm mb-4">Founder & CEO</p>
              <p className="text-sm text-mist leading-relaxed font-light">
                Leading the clinical strategy, operational vision, and medical standards across the Adams Health Cares facility network.
              </p>
            </div>
            
            {/* CTO Bio */}
            <div className="p-8 rounded-2xl bg-zinc-50 border border-line text-center">
              <div className="w-24 h-24 bg-brand-charcoal/10 rounded-full mx-auto mb-6 flex items-center justify-center text-brand-charcoal/30">
                Photo
              </div>
              <h3 className="font-display font-semibold text-xl text-brand-charcoal">
                Ahmad Adamu Ahmad
              </h3>
              <p className="text-brand-emerald font-medium text-sm mb-4">Co-founder & CTO</p>
              <p className="text-sm text-mist leading-relaxed font-light">
                Overseeing the technical architecture and product design of our systems and clinic operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hiring CTA Section */}
      <section className="bg-brand-charcoalDark py-24 px-6 md:px-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 border-t border-white/10" />
        <div className="max-w-2xl mx-auto relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-4 tracking-tight">
            Join the team building the future of care.
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto leading-relaxed">
            We are actively hiring an <span className="text-white font-semibold">Executive Assistant</span> to support our leadership team. 
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/careers"
              className="px-8 py-4 bg-brand-emerald text-white font-semibold rounded-lg hover:bg-brand-emeraldLight transition-colors"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}