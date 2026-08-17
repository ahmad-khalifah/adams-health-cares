import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

/*
  OPEN ROLES — placeholder data structure.
  Populate this array with real openings, or wire it to an ATS (Greenhouse,
  Lever, etc.) once you have one. Left empty so the page doesn't publish
  fabricated listings.
*/
const OPEN_ROLES: { title: string; team: string; location: string; href: string }[] = [];

export default function CareersPage() {
  return (
    <main className="bg-paper text-ink font-sans">
      <SiteNav />
      <PageHeader
        eyebrow="Careers"
        title="Help build the record system African clinics actually need."
        description="We're a small team working on infrastructure-level problems in healthcare offline-first software, low-bandwidth consults, and clinical workflows designed around how care actually happens here."
      />

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-3xl mx-auto">
          <p className="font-mono text-xs tracking-widest uppercase text-mist mb-8">
            Open roles
          </p>

          {OPEN_ROLES.length === 0 ? (
            <div className="border border-line rounded-xl p-10 text-center">
              <p className="text-mist mb-4">
                No open roles listed right now.
              </p>
              <a
                href="mailto:adamshealthcares@gmail.com"
                className="text-brand-emerald font-semibold hover:text-brand-emeraldLight transition-colors"
              >
                Send us your CV anyway →
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {OPEN_ROLES.map((role) => (
                <a
                  key={role.href}
                  href={role.href}
                  className="flex items-center justify-between p-6 border border-line rounded-xl hover:border-brand-emerald/40 transition-colors"
                >
                  <div>
                    <h3 className="font-display font-semibold text-lg text-brand-charcoal">
                      {role.title}
                    </h3>
                    <p className="text-sm text-mist">
                      {role.team} · {role.location}
                    </p>
                  </div>
                  <span className="text-brand-emerald">→</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}