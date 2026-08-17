import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export default function PublicHealthPage() {
  return (
    <main className="bg-paper text-ink font-sans">
      <SiteNav />
      <PageHeader
        eyebrow="Public health & data"
        title="Anonymized, aggregate insight for the people planning care at scale."
        description="Adams Health Cares works with public health agencies and community partners informing policy and resourcing decisions without ever exposing an individual patient record."
      />

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto space-y-14">
          <div className="border-l-2 border-brand-emerald pl-8">
            <h2 className="font-display text-xl font-semibold text-brand-charcoal mb-3">
              How the data is handled
            </h2>
            <p className="text-mist leading-relaxed">
              Facility-level data is aggregated and anonymized before it's ever shared with a
              public health partner. No individual patient record leaves a facility's own
              Adams EMR instance as part of this work.
            </p>
          </div>
          <div className="border-l-2 border-brand-emerald pl-8">
            <h2 className="font-display text-xl font-semibold text-brand-charcoal mb-3">
              Who we work with
            </h2>
            <p className="text-mist leading-relaxed">
              We partner with public health agencies and community health organizations
              operating in the regions our facilities serve, to help them plan resourcing
              and respond to emerging needs.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-charcoalDark py-20 px-6 md:px-10 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-8">
            Working in public health and want to partner with us?
          </h2>
          <Link
            href="/contact"
            className="inline-block px-7 py-3.5 bg-brand-emerald text-white font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors"
          >
            Get in touch
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}