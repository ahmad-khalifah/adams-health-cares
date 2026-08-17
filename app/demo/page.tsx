"use client";

import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

const PRODUCTS = ["Adams EMR", "Adams Consult", "Adams Rx", "Not sure yet"];

export default function DemoPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = {
      formType: "Book a Demo",
      name: formData.get("name"),
      email: formData.get("email"),
      facility: formData.get("organization"),
      message: `Interested product: ${formData.get("product")}`,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <main className="bg-paper text-ink font-sans">
      <SiteNav />
      <PageHeader
        eyebrow="Book a demo"
        title="See Adams Health Cares on your own workflow."
        description="Tell us about your facility and we will walk you through the parts of the platform that matter most to you."
      />

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-xl mx-auto">
          {status === "success" ? (
            <div className="border border-line rounded-xl p-10 text-center">
              <p className="font-display text-xl font-semibold text-brand-charcoal mb-2">
                Thanks, request received.
              </p>
              <p className="text-mist">We will reach out to schedule a time.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full name" name="name" required />
                <Field label="Work email" name="email" type="email" required />
              </div>
              <Field label="Facility / organization" name="organization" required />
              <div>
                <label className="block text-sm font-medium text-brand-charcoal mb-2">
                  Which product are you most interested in?
                </label>
                <select
                  name="product"
                  className="w-full border border-line rounded-md px-4 py-3 text-sm focus:outline-none focus:border-brand-emerald bg-white"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </div>
              
              {status === "error" && (
                <p className="text-red-600 text-sm font-medium">
                  Something went wrong sending your request. Please try again or email us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="px-7 py-3.5 bg-brand-emerald text-white font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending Request..." : "Request a demo"}
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-brand-charcoal mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full border border-line rounded-md px-4 py-3 text-sm focus:outline-none focus:border-brand-emerald bg-white"
      />
    </div>
  );
}