import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export default function TermsPage() {
  return (
    <main className="bg-zinc-50 text-ink font-sans w-full max-w-[100vw] overflow-x-hidden selection:bg-brand-emerald/30 selection:text-brand-charcoal">
      <SiteNav />
      
      <PageHeader 
        eyebrow="Legal" 
        title="Terms of Service" 
        description="Please read these terms carefully before utilizing the Adams Health Cares platform."
      />

      <section className="py-20 px-4 sm:px-6 md:px-10">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-12 md:p-24 border border-line shadow-xl shadow-brand-charcoal/5 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-brand-charcoal mb-4 tracking-tight">
            Coming Soon
          </h2>
          <p className="text-brand-charcoal/70 leading-relaxed font-light text-lg">
            Our comprehensive terms of service are currently undergoing legal review. 
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}