"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { 
  ArrowRight, 
  Stethoscope, 
  Microscope, 
  Activity, 
  Pill 
} from "lucide-react";

const FACILITIES = [
  {
    key: "clinics",
    name: "Outpatient Clinics",
    tag: "Medical Care",
    description:
      "Modern, patient-centered clinics offering general practice, specialist consultations, and chronic disease management. Powered entirely by our digital EMR for zero wait-time bottlenecks.",
    href: "/clinics",
    icon: <Stethoscope className="w-8 h-8" />,
    fields: [
      { label: "Care Model", value: "In-person & Virtual" },
      { label: "Records", value: "EMR Integrated" },
      { label: "Wait Time", value: "< 15 mins avg" },
    ],
  },
  {
    key: "diagnostics",
    name: "Diagnostic Labs",
    tag: "Pathology & Imaging",
    description:
      "High-throughput diagnostic laboratories providing accurate routine blood work and pathology. Results sync instantly to your doctor's dashboard and your patient portal.",
    href: "/diagnostics",
    icon: <Microscope className="w-8 h-8" />,
    fields: [
      { label: "Results", value: "Digital Portal Sync" },
      { label: "Equipment", value: "High-Throughput" },
      { label: "Accuracy", value: "Triple-Checked" },
    ],
  },
  {
    key: "dental",
    name: "Dental Offices",
    tag: "Oral Health",
    description:
      "Comprehensive dental suites handling everything from preventive cleanings to restorative procedures, fully integrated into your master health record.",
    href: "/dental",
    icon: <Activity className="w-8 h-8" />,
    fields: [
      { label: "Services", value: "Full Spectrum" },
      { label: "Booking", value: "Digital Scheduling" },
      { label: "Records", value: "Unified Profile" },
    ],
  },
  {
    key: "pharmacy",
    name: "Pharmacy Services",
    tag: "Dispensary",
    description:
      "Fully stocked physical dispensaries. Prescriptions are routed digitally from the consultation room straight to the pharmacist, so your medication is ready when you walk out.",
    href: "/pharmacy",
    icon: <Pill className="w-8 h-8" />,
    fields: [
      { label: "Routing", value: "Direct from Clinic" },
      { label: "Stock", value: "100% Authentic" },
      { label: "Refills", value: "Automated Tracking" },
    ],
  },
];

export function FacilitySwitcher() {
  const [activeKey, setActiveKey] = useState(FACILITIES[0].key);
  const [displayData, setDisplayData] = useState(FACILITIES[0]);
  const [isFading, setIsFading] = useState(false);

  const handleSwitch = (key: string) => {
    if (key === activeKey) return;
    
    setIsFading(true);
    setActiveKey(key);
    
    // Brief timeout to allow the fade-out animation to play before swapping data
    setTimeout(() => {
      setDisplayData(FACILITIES.find((f) => f.key === key)!);
      setIsFading(false);
    }, 250);
  };

  return (
    <div className="w-full flex flex-col items-center">
      
      {/* 1. Sleek Top Pill Navigation */}
      <div className="bg-zinc-100/80 backdrop-blur-md p-1.5 rounded-full flex overflow-x-auto w-full md:w-auto mb-10 border border-zinc-200/50 shadow-inner scrollbar-hide">
        {FACILITIES.map((facility) => {
          const isActive = facility.key === activeKey;
          return (
            <button
              key={facility.key}
              onClick={() => handleSwitch(facility.key)}
              className={`relative px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap outline-none ${
                isActive 
                  ? "text-brand-charcoal shadow-sm bg-white" 
                  : "text-zinc-500 hover:text-brand-charcoal hover:bg-zinc-200/50"
              }`}
            >
              {facility.name}
            </button>
          );
        })}
      </div>

      {/* 2. Expansive Hero Card */}
      <div className="w-full max-w-5xl bg-white border border-line rounded-[2rem] p-6 sm:p-10 md:p-14 shadow-2xl shadow-brand-charcoal/5 relative overflow-hidden min-h-[400px] flex flex-col justify-between">
        
        {/* Ambient background glow mapped to the active card */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[radial-gradient(circle,_rgba(14,155,108,0.1)_0%,_transparent_70%)] rounded-full pointer-events-none" />

        <div 
          className={`relative z-10 transition-all duration-500 transform ${
            isFading ? "opacity-0 translate-y-4 scale-[0.98]" : "opacity-100 translate-y-0 scale-100"
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
            
            <div className="flex-1 max-w-2xl">
              <div className="w-16 h-16 bg-zinc-50 border border-line rounded-2xl flex items-center justify-center text-brand-emerald mb-8">
                {displayData.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-2 w-2 rounded-full bg-brand-emerald animate-pulse" />
                <p className="font-mono text-xs tracking-[0.2em] uppercase text-brand-emerald font-semibold">
                  {displayData.tag}
                </p>
              </div>

              <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold text-brand-charcoal mb-6 tracking-tight leading-tight">
                {displayData.name}
              </h3>
              
              <p className="text-lg md:text-xl text-mist leading-relaxed font-light mb-10">
                {displayData.description}
              </p>

              <Link
                href={displayData.href}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-charcoal text-white font-semibold rounded-xl hover:bg-brand-charcoalDark transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Explore {displayData.name}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Quick Stats Grid */}
            <div className="w-full md:w-72 shrink-0 flex flex-col gap-3">
              {displayData.fields.map((field) => (
                <div 
                  key={field.label} 
                  className="bg-zinc-50 border border-line p-5 rounded-2xl flex flex-col gap-1"
                >
                  <span className="text-xs font-mono tracking-wider uppercase text-mist">
                    {field.label}
                  </span>
                  <span className="text-base font-semibold text-brand-charcoal">
                    {field.value}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}