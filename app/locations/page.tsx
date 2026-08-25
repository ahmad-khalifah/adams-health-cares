import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";

export default function LocationsPage() {
  const locations = [
    {
      name: "Adams Outpatient Clinic",
      type: "General Practice & Specialist Care",
      address: "Abuja, Nigeria",
      hours: "Mon to Sat: 8:00 AM to 8:00 PM",
      phone: "+234 800 000 0001",
    },
    {
      name: "Adams Diagnostics",
      type: "Pathology & Imaging",
      address: "Abuja, Nigeria",
      hours: "24 Hours / 7 Days",
      phone: "+234 800 000 0002",
    },
    {
      name: "Adams Pharmacy",
      type: "Dispensary & Clinical Advice",
      address: "Abuja, Nigria",
      hours: "Mon to Sun: 8:00 AM to 10:00 PM",
      phone: "+234 800 000 0003",
    }
  ];

  return (
    <main className="bg-white text-ink font-sans selection:bg-brand-emerald/30 selection:text-brand-charcoalDark min-h-screen flex flex-col">
      <SiteNav />
      
      <div className="flex-grow pt-32 pb-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-5xl mx-auto">
          <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
            Our Network
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-charcoal tracking-tight mb-6">
            Find a facility near you.
          </h1>
          <p className="text-lg text-mist max-w-2xl font-light mb-16">
            Access our integrated clinical services across our growing network of modern facilities. All locations run on our unified digital records system.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((loc) => (
              <div key={loc.name} className="p-8 border border-line rounded-2xl hover:border-brand-emerald/30 hover:shadow-xl hover:shadow-brand-charcoal/5 transition-all duration-300 group flex flex-col">
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-brand-emerald font-semibold mb-3">
                  {loc.type}
                </p>
                <h2 className="font-display text-2xl font-semibold text-brand-charcoal mb-6">
                  {loc.name}
                </h2>
                
                <div className="space-y-4 mb-8 flex-grow">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-mist shrink-0 mt-0.5" />
                    <p className="text-mist font-light leading-relaxed">{loc.address}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-mist shrink-0 mt-0.5" />
                    <p className="text-mist font-light leading-relaxed">{loc.hours}</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-mist shrink-0 mt-0.5" />
                    <p className="text-mist font-light leading-relaxed">{loc.phone}</p>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-brand-emerald font-semibold group-hover:text-brand-charcoal transition-colors duration-300">
                  Get Directions <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}