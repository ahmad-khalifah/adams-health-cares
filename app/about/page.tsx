import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

const VALUES = [
  {
    title: "Built for the connection you actually have",
    description:
      "We design offline-first, for shared devices and inconsistent power, instead of assuming infrastructure we don't have.",
  },
  {
    title: "Clinicians first",
    description:
      "Every workflow is judged by whether it saves time in a busy consult, not by how it looks in a pitch deck.",
  },
  {
    title: "One record, not five apps",
    description:
      "Care, consults, and prescriptions share a single patient record, so nothing gets re-typed or lost between tools.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-paper text-ink font-sans">
      <SiteNav />
      <PageHeader
        eyebrow="Company"
        title="We're on a journey to digitize healthcare across Nigeria."
        description="Clinicians, pharmacies, and patients rely on Adams Health Cares to elevate standards across the continuum of care. We build for the market we live in, engineering our products for the infrastructure realities on the ground."
      />

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-xs tracking-widest uppercase text-mist mb-10">
            What we believe
          </p>
          <div className="grid md:grid-cols-3 gap-10">
            {VALUES.map((v) => (
              <div key={v.title} className="border-t border-line pt-5">
                <h3 className="font-display font-semibold text-lg text-brand-charcoal mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-mist leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial section without the stock image, converted to a centered layout */}
      <section className="relative bg-brand-charcoal overflow-hidden py-24 px-6 md:px-10">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(14,155,108,0.12), transparent 70%)" }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="font-mono text-xs tracking-widest uppercase text-brand-emeraldLight mb-5">
            The standard
          </p>
          <p className="font-display text-2xl md:text-4xl font-medium text-white leading-snug">
            The precision a surgeon brings to an operating table is the
            same precision we expect from a record system. No shortcuts,
            no dropped detail, no room for a workflow that gets in the way
            of care.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 md:px-10 bg-zinc-50">
        <div className="max-w-5xl mx-auto text-center">
          <p className="font-mono text-xs tracking-widest uppercase text-mist mb-4">
            Team
          </p>
          <p className="text-mist max-w-md mx-auto">
            Team profiles coming soon.
          </p>
        </div>
      </section>

      <section className="bg-brand-charcoalDark py-20 px-6 md:px-10 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-8">
            Interested in what we're building?
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/careers"
              className="px-7 py-3.5 bg-brand-emerald text-white font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors"
            >
              See open roles
            </Link>
            <Link
              href="/contact"
              className="px-7 py-3.5 border border-white/15 text-white font-medium rounded-md hover:border-white/30 transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}