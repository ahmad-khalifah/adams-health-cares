"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const PRODUCTS = [
  {
    key: "emr",
    name: "Adams EMR",
    tag: "Clinical records",
    description:
      "Documentation, scheduling, and billing that keep working through load-shedding and patchy connections. Everything syncs automatically the moment you're back online.",
    href: "/emr",
    fields: [
      { label: "Mode", value: "Offline-first" },
      { label: "Sync", value: "Auto on reconnect" },
      { label: "Devices", value: "Shared tablet ready" },
    ],
  },
  {
    key: "consult",
    name: "Adams Consult",
    tag: "Virtual care",
    description:
      "Video and voice consults that run on low bandwidth, with notes that drop straight into the patient's record. No separate app, no re-typing.",
    href: "/consult",
    fields: [
      { label: "Bandwidth", value: "Optimized, low-data" },
      { label: "Notes", value: "Auto-linked to record" },
      { label: "Access", value: "Doctor & patient app" },
    ],
  },
  {
    key: "rx",
    name: "Adams Rx",
    tag: "Prescriptions",
    description:
      "E-prescriptions route straight to a partner pharmacy, with fulfillment status visible to the clinician the moment it changes.",
    href: "/rx",
    fields: [
      { label: "Routing", value: "Direct to pharmacy" },
      { label: "Status", value: "Live fulfillment" },
      { label: "Trail", value: "Full audit history" },
    ],
  },
];

export function ProductSwitcher() {
  const [activeKey, setActiveKey] = useState(PRODUCTS[0].key);
  const [displayKey, setDisplayKey] = useState(PRODUCTS[0].key);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleSwitch = (key: string) => {
    if (key === activeKey) return;
    
    setIsAnimating(true);
    setActiveKey(key);
    
    setTimeout(() => {
      setDisplayKey(key);
      setIsAnimating(false);
    }, 200); 
  };

  const current = PRODUCTS.find((p) => p.key === displayKey)!;

  return (
    <div className="flex flex-col md:grid md:grid-cols-[280px_1fr] lg:grid-cols-[300px_1fr] gap-6 md:gap-10">
      
      {/* Navigation Container */}
      <div className="relative">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-mist mb-3 block md:hidden ml-2">
          Select Module
        </span>
        
        {/* Visual Fade Mask: Tells mobile users there is more content to the right */}
        <div className="absolute right-0 top-7 bottom-0 w-8 bg-gradient-to-l from-zinc-100 to-transparent pointer-events-none md:hidden rounded-r-2xl z-10" />

        <div className="flex flex-row md:flex-col gap-2 p-1.5 md:p-0 bg-zinc-100 md:bg-transparent rounded-2xl md:rounded-none overflow-x-auto snap-x snap-mandatory scrollbar-hide border border-line md:border-none relative">
          {PRODUCTS.map((p) => {
            const isActive = p.key === activeKey;
            return (
              <button
                key={p.key}
                onClick={() => handleSwitch(p.key)}
                /* 
                  w-[55vw] guarantees the next button is glaringly obvious on mobile.
                  Padding is tightened to px-4 py-3 on small screens.
                */
                className={`text-left px-4 py-3 sm:px-5 sm:py-4 rounded-xl transition-all duration-300 shrink-0 snap-center w-[55vw] sm:w-[280px] md:w-auto focus:outline-none ${
                  isActive
                    ? "bg-white border border-line shadow-sm shadow-brand-charcoal/5 md:border-line"
                    : "bg-white/50 border border-transparent hover:bg-black/5 md:bg-transparent"
                }`}
              >
                <p
                  className={`font-mono text-[9px] sm:text-[10px] lg:text-[11px] tracking-widest uppercase mb-1 sm:mb-1.5 transition-colors duration-300 ${
                    isActive ? "text-brand-emerald font-semibold" : "text-brand-charcoal/50"
                  }`}
                >
                  {p.tag}
                </p>
                <p className={`font-display text-base sm:text-lg lg:text-xl tracking-tight transition-all duration-300 ${
                    isActive ? "font-semibold text-brand-charcoal" : "font-medium text-brand-charcoal/70"
                }`}>
                  {p.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* The Postcard Content Frame */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-line shadow-lg shadow-brand-charcoal/5 relative overflow-hidden">
        
        <div 
          className={`transition-all duration-300 transform ${
            isAnimating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
          }`}
        >
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span className="flex h-1.5 w-1.5 rounded-full bg-brand-emerald" />
              <p className="font-mono text-[10px] sm:text-[11px] tracking-widest uppercase text-brand-emerald font-semibold">
                {current.tag}
              </p>
            </div>
          </div>
          
          <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-semibold text-brand-charcoal mb-4 tracking-tight">
            {current.name}
          </h3>
          
          <p className="text-brand-charcoal/70 leading-relaxed mb-8 max-w-xl text-sm sm:text-base md:text-lg">
            {current.description}
          </p>

          <div className="bg-zinc-50 border border-line rounded-xl overflow-hidden mb-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-line">
            {current.fields.map((f) => (
              <div
                key={f.label}
                className="py-4 px-5 flex flex-col justify-center"
              >
                <span className="text-brand-charcoal/50 text-[10px] sm:text-xs tracking-wider uppercase mb-1">{f.label}</span>
                <span className="text-brand-charcoal text-sm font-mono tracking-tight font-medium">{f.value}</span>
              </div>
            ))}
          </div>

          <Link
            href={current.href}
            className="group inline-flex items-center gap-2 text-brand-charcoal font-semibold text-sm sm:text-base hover:text-brand-emerald transition-all duration-300"
          >
            Explore {current.name}
            <ArrowRight className="w-4 h-4 text-brand-charcoal/40 group-hover:text-brand-emerald group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </div>
  );
}