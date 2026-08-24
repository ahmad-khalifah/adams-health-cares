"use client";

import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { Calendar, MapPin, Clock, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function BookPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 1. Capture the form reference immediately
    const form = e.currentTarget; 
    
    // 2. Use the captured reference
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert("Appointment requested successfully. Our team will contact you shortly.");
        // 3. Reset using the stored reference instead of e.currentTarget
        form.reset(); 
      } else {
        alert("Failed to submit the request. Please try again or call the clinic.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("A network error occurred. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <main className="bg-paper text-ink font-sans w-full max-w-[100vw] overflow-x-hidden selection:bg-brand-emerald/30 selection:text-brand-charcoal">
      <SiteNav />

      <section className="pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 md:px-10 bg-zinc-50 min-h-screen">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          
          <div className="pt-8">
            <p className="font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-brand-emerald font-semibold mb-6">
              Schedule a Visit
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-brand-charcoal mb-6 tracking-tight leading-[1.1]">
              Book your consultation.
            </h1>
            <p className="text-lg text-mist leading-relaxed font-light mb-12 max-w-md">
              Access modern clinical care, precise diagnostics, and integrated pharmacy services across our physical network.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-emerald/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-emerald" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-charcoal mb-1">Multiple Locations</h3>
                  <p className="text-sm text-mist font-light">Choose the facility closest to you in Abuja. Walk-ins are also welcome at all clinic locations.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-emerald/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-emerald" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-charcoal mb-1">Zero Wait-Time Bottlenecks</h3>
                  <p className="text-sm text-mist font-light">Our digital EMR ensures your records are ready before you even step into the consultation room.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-emerald/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-brand-emerald" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-charcoal mb-1">Secure & Confidential</h3>
                  <p className="text-sm text-mist font-light">Your health data is encrypted and stored securely on our proprietary offline-resilient servers.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-line shadow-2xl shadow-brand-charcoal/5">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-line">
              <Calendar className="w-6 h-6 text-brand-charcoal" />
              <h2 className="font-display text-2xl font-semibold text-brand-charcoal tracking-tight">
                Request an Appointment
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-line bg-zinc-50 focus:bg-white focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all"
                    placeholder="Jane"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-line bg-zinc-50 focus:bg-white focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-line bg-zinc-50 focus:bg-white focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-line bg-zinc-50 focus:bg-white focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all"
                    placeholder="+234 ..."
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                  Required Service
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full px-4 py-3 rounded-lg border border-line bg-zinc-50 focus:bg-white focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all appearance-none"
                >
                  <option value="" disabled>Select a facility or service...</option>
                  <option value="clinic">Outpatient Clinic (General/Specialist)</option>
                  <option value="diagnostic">Diagnostic Lab (Tests & Imaging)</option>
                  <option value="dental">Dental Suite</option>
                  <option value="pharmacy">Pharmacy Consultation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="reason" className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
                  Reason for Visit (Optional)
                </label>
                <textarea
                  id="reason"
                  name="reason"
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-line bg-zinc-50 focus:bg-white focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald outline-none transition-all resize-none"
                  placeholder="Briefly describe your symptoms or the reason for your appointment..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-brand-charcoal text-white font-semibold rounded-lg hover:bg-brand-charcoalDark transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Request Appointment"
                )}
              </button>
              
              <p className="text-center text-xs text-mist font-light mt-4">
                By submitting this form, you agree to our Privacy Policy regarding the handling of your medical data.
              </p>
            </form>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}