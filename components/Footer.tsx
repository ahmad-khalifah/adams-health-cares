import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-brand-charcoalDark py-12 px-4 sm:px-6 md:px-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <span className="font-display font-semibold text-xl tracking-tight text-white">
              Adams Health <span className="text-brand-emerald">Cares</span>
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed max-w-sm">
            Modern clinical facilities powered by a proprietary digital backbone. Elevating the standard of healthcare across Nigeria.
          </p>
        </div>
        
        <div>
          <p className="font-mono text-[11px] tracking-widest uppercase text-white/40 mb-4">Services</p>
          <ul className="space-y-3">
  <li><Link href="/clinics" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Outpatient Clinics</Link></li>
  <li><Link href="/diagnostics" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Diagnostic Labs</Link></li>
  <li><Link href="/dental" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Dental Offices</Link></li>
  <li><Link href="/pharmacy" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Pharmacy Services</Link></li>
</ul>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-widest uppercase text-white/40 mb-4">Company</p>
          <ul className="space-y-3">
            <li><Link href="/about" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">About Us</Link></li>
            <li><Link href="/careers" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Careers</Link></li>
            <li><Link href="/contact" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Contact</Link></li>
            <li><Link href="/privacy" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-xs font-mono">
          &copy; {new Date().getFullYear()} Adams Health Cares. All rights reserved.
        </p>
        <p className="text-white/40 text-xs font-mono tracking-widest">
          RC: 9682200
        </p>
      </div>
    </footer>
  );
}