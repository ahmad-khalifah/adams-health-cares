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
            The operating system for African healthcare. Built for offline resilience, clinical speed, and integrated care.
          </p>
        </div>
        
        <div>
          <p className="font-mono text-[11px] tracking-widest uppercase text-white/40 mb-4">Platform</p>
          <ul className="space-y-3">
            <li><Link href="/emr" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Adams EMR</Link></li>
            <li><Link href="/consult" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Adams Consult</Link></li>
            <li><Link href="/rx" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Adams Rx</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] tracking-widest uppercase text-white/40 mb-4">Company</p>
          <ul className="space-y-3">
            <li><Link href="/about" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">About Us</Link></li>
            <li><Link href="/public-health" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Public Health</Link></li>
            <li><Link href="/terms" className="text-white/70 hover:text-brand-emerald text-sm transition-colors">Terms of Service</Link></li>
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