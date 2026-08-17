"use client";

import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = {
      formType: "Get in Touch",
      name: formData.get("name")?.toString() || "",
      email: formData.get("email")?.toString() || "",
      facility: formData.get("organization")?.toString() || "",
      message: formData.get("message")?.toString() || "",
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
        eyebrow="Contact"
        title="Reach out to us."
        description="Tell us about your facility and what you need — we'll get back to you."
      />

      <section className="py-20 px-6 md:px-10">
        <div className="max-w-4xl mx-auto grid md:grid-cols-[1fr_320px] gap-14">
          <div>
            {status === "success" ? (
              <div className="border border-line rounded-xl p-10 text-center">
                <p className="font-display text-xl font-semibold text-brand-charcoal mb-2">
                  Thanks — we've got it.
                </p>
                <p className="text-mist">We'll be in touch shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Full name" name="name" required />
                  <Field label="Work email" name="email" type="email" required />
                </div>
                <Field label="Facility / organization" name="organization" />
                <div>
                  <label className="block text-sm font-medium text-brand-charcoal mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    className="w-full border border-line rounded-md px-4 py-3 text-sm focus:outline-none focus:border-brand-emerald bg-white"
                  />
                </div>
                
                {status === "error" && (
                  <p className="text-red-600 text-sm font-medium">
                    Something went wrong sending your message. Please try again or use our phone number.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="px-7 py-3.5 bg-brand-emerald text-white font-semibold rounded-md hover:bg-brand-emeraldLight transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-mist mb-4">
              Location
            </p>
            <p className="text-brand-charcoal mb-8">Abuja, Nigeria</p>
            <p className="font-mono text-xs tracking-widest uppercase text-mist mb-4">
              Phone
            </p>
            <a
              href="tel:+2340000000000"
              className="text-brand-charcoal hover:text-brand-emerald transition-colors"
            >
              +234 (0) 703 880 9399
            </a>
          </div>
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