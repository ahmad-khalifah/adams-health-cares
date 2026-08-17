import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export default function DataPage() {
  return (
    <main className="bg-paper text-ink font-sans">
      <SiteNav />
      <PageHeader
        eyebrow="Data & insights"
        title="Facility-level insight, without compromising a single patient record."
        description="The same records that power day-to-day care in Adams EMR can be aggregated into operational insight for the people running a facility or a group of facilities."
      />

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto space-y-14">
          <div className="border-l-2 border-brand-emerald pl-8">
            <h2 className="font-display text-xl font-semibold text-brand-charcoal mb-3">
              For facility administrators
            </h2>
            <p className="text-mist leading-relaxed">
              Patient volume, visit trends, and billing summaries — the operational view a
              facility administrator needs, drawn directly from live Adams EMR data.
            </p>
          </div>
          <div className="border-l-2 border-brand-emerald pl-8">
            <h2 className="font-display text-xl font-semibold text-brand-charcoal mb-3">
              For multi-facility groups
            </h2>
            <p className="text-mist leading-relaxed">
              Compare performance and patient load across every facility in a group from a
              single view, without exporting spreadsheets by hand.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-charcoalDark py-20 px-6 md:px-10 text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-white mb-8">
            Ask us what insight looks like for a facility your size.
          </h2>
          <Link
            href="/demo"
            className="inline-block px-7 py-3.5 bg-brand-emerald text-white font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors"
          >
            Book a demo
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}