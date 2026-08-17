import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { VitalsTrace } from "@/components/VitalsTrace";
import { CheckCircle2 } from "lucide-react";

export type ProductPageContent = {
  eyebrow: string;
  name: string;
  tagline: string;
  intro: string;
  fields: { label: string; value: string }[];
  capabilities: { title: string; description: string }[];
  ctaHeadline: string;
  heroImage?: string;
  heroImageAlt?: string;
};

export function ProductPageTemplate({ content }: { content: ProductPageContent }) {
  return (
    <main className="bg-paper text-ink font-sans w-full max-w-[100vw] overflow-x-hidden selection:bg-brand-emerald/30 selection:text-brand-charcoal">
      <SiteNav />
      
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.name}
        description={content.tagline}
        imageSrc={content.heroImage}
        imageAlt={content.heroImageAlt}
      />

      <section className="py-20 sm:py-32 px-4 sm:px-6 md:px-10 bg-paper">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_400px] gap-12 lg:gap-20 items-start">
          
          <div>
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
              Overview
            </p>
            
            <p className="text-lg sm:text-xl text-mist leading-relaxed mb-12 sm:mb-16 max-w-2xl font-light">
              {content.intro}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {content.capabilities.map((c) => (
                <div 
                  key={c.title} 
                  className="group p-6 sm:p-8 rounded-2xl bg-zinc-50 border border-line hover:border-zinc-300 hover:bg-white hover:shadow-xl hover:shadow-brand-charcoal/5 transition-all duration-300"
                >
                  <div className="mb-5">
                    <CheckCircle2 className="w-6 h-6 text-brand-charcoal/30 group-hover:text-brand-charcoal transition-colors duration-300" />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-brand-charcoal mb-3 tracking-tight">
                    {c.title}
                  </h3>
                  <p className="text-sm sm:text-base text-mist leading-relaxed font-light">
                    {c.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 sticky top-28 border border-line shadow-xl shadow-brand-charcoal/5">
            <div className="flex items-center justify-between mb-8">
              <p className="font-mono text-[10px] tracking-widest text-mist uppercase">
                Module Specs
              </p>
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal/10" />
                <span className="w-1.5 h-1.5 rounded-full bg-brand-charcoal/10" />
              </div>
            </div>

            <div className="border-b border-line pb-6 mb-6">
              <VitalsTrace className="w-full h-12 opacity-40" />
            </div>
            
            <div className="space-y-1">
              {content.fields.map((f) => (
                <div
                  key={f.label}
                  className="flex justify-between items-center py-4 border-b border-line last:border-b-0 text-sm"
                >
                  <span className="text-mist">{f.label}</span>
                  <span className="text-brand-charcoal font-mono tracking-wide">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-zinc-50 py-24 sm:py-32 px-4 sm:px-6 md:px-10 text-center overflow-hidden border-t border-line">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-full max-w-2xl h-[300px] bg-brand-emerald/[0.03] blur-[100px] rounded-full" />
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-brand-charcoal mb-10 tracking-tight leading-tight">
            {content.ctaHeadline}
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

      <Footer />
    </main>
  );
}