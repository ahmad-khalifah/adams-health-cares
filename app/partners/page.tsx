import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { Building, Network, ShieldCheck } from "lucide-react";

export default function PartnersPage() {
  const benefits = [
    {
      title: "Clinical Integration",
      desc: "Connect your independent practice to our unified digital infrastructure for seamless patient referrals and shared diagnostic data.",
      icon: <Network className="w-6 h-6 text-brand-emerald" />
    },
    {
      title: "Supply Chain Solutions",
      desc: "Access our centralized pharmacy procurement network to ensure authentic medications and reliable inventory for your facility.",
      icon: <Building className="w-6 h-6 text-brand-emerald" />
    },
    {
      title: "Technology Licensing",
      desc: "Deploy Adams EMR in your own hospital environment. Get offline resilience and specialized clinical workflows.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-emerald" />
    }
  ];

  return (
    <main className="bg-white text-ink font-sans selection:bg-brand-emerald/30 selection:text-brand-charcoalDark min-h-screen flex flex-col">
      <SiteNav />
      
      <div className="flex-grow pt-32 pb-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-start">
          
          <div>
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
              Partnerships
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-charcoal tracking-tight mb-6">
              Build the future of healthcare with us.
            </h1>
            <p className="text-lg text-mist max-w-xl font-light mb-12">
              Whether you are an independent clinic looking to join our network, a diagnostic center wanting seamless EMR integration, or an investor aligned with our vision, we want to hear from you.
            </p>

            <div className="space-y-8">
              {benefits.map((b) => (
                <div key={b.title} className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-paper border border-line flex items-center justify-center shrink-0">
                    {b.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-brand-charcoal mb-2">
                      {b.title}
                    </h3>
                    <p className="text-mist font-light leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-paper p-8 sm:p-10 rounded-[2rem] border border-line shadow-2xl shadow-brand-charcoal/5">
            <h2 className="font-display text-2xl font-semibold text-brand-charcoal mb-8">
              Initiate a conversation
            </h2>
            
            <form className="space-y-6">
              <div>
                <label className="block font-mono text-[10px] tracking-widest uppercase text-mist font-semibold mb-2">
                  Organization Name
                </label>
                <input 
                  type="text" 
                  className="w-full bg-white border border-line rounded-lg px-4 py-3 text-brand-charcoal focus:outline-none focus:border-brand-emerald transition-colors"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] tracking-widest uppercase text-mist font-semibold mb-2">
                    Contact Name
                  </label>
                  <input 
                    type="text" 
                    className="w-full bg-white border border-line rounded-lg px-4 py-3 text-brand-charcoal focus:outline-none focus:border-brand-emerald transition-colors"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] tracking-widest uppercase text-mist font-semibold mb-2">
                    Work Email
                  </label>
                  <input 
                    type="email" 
                    className="w-full bg-white border border-line rounded-lg px-4 py-3 text-brand-charcoal focus:outline-none focus:border-brand-emerald transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-widest uppercase text-mist font-semibold mb-2">
                  Partnership Interest
                </label>
                <select className="w-full bg-white border border-line rounded-lg px-4 py-3 text-brand-charcoal focus:outline-none focus:border-brand-emerald transition-colors appearance-none">
                  <option>Clinical Network Integration</option>
                  <option>Technology Licensing</option>
                  <option>Supply Chain</option>
                  <option>Investment</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-widest uppercase text-mist font-semibold mb-2">
                  Message
                </label>
                <textarea 
                  rows={4}
                  className="w-full bg-white border border-line rounded-lg px-4 py-3 text-brand-charcoal focus:outline-none focus:border-brand-emerald transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="button"
                className="w-full py-4 bg-brand-emerald text-white font-bold rounded-lg hover:bg-brand-emeraldLight transition-colors duration-300"
              >
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}