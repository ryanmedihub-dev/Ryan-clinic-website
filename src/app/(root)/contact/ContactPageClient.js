"use client";

import { MapPin, PhoneCall, Mail } from "lucide-react";
import { useState } from "react";
import useTrackCTA from "@/lib/useTrackCTA";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AboutBanner from "../../../../public/uploads/contact.jpg";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import PageBanner from "@/components/layouts/pageBanner";
import { BRANCHES } from "@/lib/branchLocationData";
import { WHATSAPP_URL, TEL_URL, PHONE_NUMBER_DISPLAY, PRIMARY_EMAIL } from "@/lib/constants";

const CONTACT_BRANCHES = ["Delhi", "Mumbai", "Hyderabad", "Gurgaon", "Noida"]
  .map((key) => BRANCHES[key])
  .filter(Boolean);

const emptyForm = { name: "", email: "", phone: "", serviceType: "", message: "" };

export default function ContactUs() {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const trackCTA = useTrackCTA();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, serviceType: value }));
    if (feedback) setFeedback(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const phoneClean = (formData.phone || "").replace(/[\s-]/g, "");
    if (!/^\+?[0-9]{10,15}$/.test(phoneClean)) {
      setFeedback({ type: "error", text: "Please enter a valid 10-digit phone number." });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        trackCTA({
          type: "form",
          ctaName: "Contact Page Form Submission",
          buttonLocation: "Contact Page Form",
        });
        setFeedback({
          type: "success",
          text: "Thank you! Your consultation request has been submitted. Our team will reach out shortly.",
        });
        setFormData(emptyForm);
      } else {
        setFeedback({ type: "error", text: data.message || "Something went wrong. Please try again." });
      }
    } catch {
      setFeedback({ type: "error", text: "Server error. Please try again or call us directly." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
        {/* Banner */}
        <PageBanner
          title="Contact Us"
          description="Connect with Ryan Clinic for doctor-led Sapphire FUE hair restoration consultations across our branches."
          bgImage={AboutBanner}
        />

        {/* Contact Section */}
        <section className="py-16 md:py-24" style={{ background: "var(--bg-soft)" }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* Section label */}
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px" style={{ background: "var(--primary-red)" }} />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase" style={{ color: "var(--primary-red)" }}>
                Get in Touch
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-10" style={{ color: "var(--text-primary)" }}>
              Contact <span style={{ color: "var(--primary-red)" }}>Ryan Clinic</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left Side - Contact Info */}
              <div
                className="rounded-2xl p-8"
                style={{ background: "var(--bg-main)", border: "1px solid var(--border-light)" }}
              >
                <h2 className="text-xl font-bold mb-6 pb-3" style={{ color: "var(--text-primary)", borderBottom: "1px solid var(--border-light)" }}>
                  Our Branches
                </h2>

                {CONTACT_BRANCHES.map((branch) => (
                  <div key={branch.name} className="flex items-start gap-4 mb-5">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(227,10,23,0.08)" }}>
                      <MapPin className="w-4 h-4" style={{ color: "var(--primary-red)" }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold mb-0.5" style={{ color: "var(--text-primary)" }}>{branch.name} Clinic</h3>
                      <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                        {branch.address}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4 mb-5 pt-2" style={{ borderTop: "1px solid var(--border-light)" }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(227,10,23,0.08)" }}>
                    <PhoneCall className="w-4 h-4" style={{ color: "var(--primary-red)" }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold mb-0.5" style={{ color: "var(--text-primary)" }}>Phone &amp; WhatsApp</h3>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={TEL_URL}
                        className="text-sm font-semibold underline-offset-2 hover:underline"
                        style={{ color: "var(--accent-gold)" }}
                        onClick={() => trackCTA({ type: "call", ctaName: "Contact Page Phone Link", buttonLocation: "Contact Info Section" })}
                      >
                        {PHONE_NUMBER_DISPLAY}
                      </a>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors"
                        onClick={() => trackCTA({ type: "whatsapp", ctaName: "Contact Page WhatsApp", buttonLocation: "Contact Info Section" })}
                      >
                        WhatsApp Us
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(227,10,23,0.08)" }}>
                    <Mail className="w-4 h-4" style={{ color: "var(--primary-red)" }} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold mb-0.5" style={{ color: "var(--text-primary)" }}>Email</h3>
                    <a href={`mailto:${PRIMARY_EMAIL}`} className="text-sm break-all" style={{ color: "var(--text-muted)" }}>
                      {PRIMARY_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Side - Contact Form */}
              <div
                className="rounded-2xl p-8"
                style={{ background: "var(--bg-main)", border: "1px solid var(--border-light)" }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="block w-1 h-5 rounded-full" style={{ background: "var(--primary-red)" }} />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase" style={{ color: "var(--primary-red)" }}>
                    Free Consultation
                  </span>
                </div>
                <h2 className="text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>Book Your Free Consult</h2>
                <p className="text-xs mb-6" style={{ color: "var(--text-muted)" }}>Our hair restoration expert will respond within 24 hours.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {feedback && (
                    <div
                      role={feedback.type === "error" ? "alert" : "status"}
                      className={`rounded-lg p-3 text-sm ${
                        feedback.type === "success"
                          ? "bg-green-50 border border-green-200 text-green-800"
                          : "bg-red-50 border border-red-200 text-red-700"
                      }`}
                    >
                      {feedback.text}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">Your Name</label>
                      <Input
                        id="contact-name"
                        placeholder="Your Name*"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="sr-only">Your Email</label>
                      <Input
                        id="contact-email"
                        placeholder="Your Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="sr-only">Contact Number</label>
                    <Input
                      id="contact-phone"
                      placeholder="Contact Number*"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      minLength={10}
                      maxLength={15}
                      pattern="[0-9+\s-]{10,15}"
                    />
                  </div>
                  <Select
                    value={formData.serviceType}
                    onValueChange={handleSelectChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="What do you want?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="consultation">Free Consultation</SelectItem>
                      <SelectItem value="hair-transplant">Hair Transplant</SelectItem>
                      <SelectItem value="beard-transplant">Beard Transplant</SelectItem>
                      <SelectItem value="pricing">Pricing Information</SelectItem>
                    </SelectContent>
                  </Select>
                  <Textarea
                    placeholder="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="h-24"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 font-semibold text-sm py-3.5 rounded-xl text-white transition-opacity disabled:opacity-60"
                    style={{ background: "var(--primary-red)", cursor: "pointer" }}
                  >
                    {loading ? "Submitting…" : "Get a Free Consult"}
                    {!loading && (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                      </svg>
                    )}
                  </button>
                  <p className="text-[11px] text-center" style={{ color: "var(--text-muted)" }}>
                    Free scalp analysis · Graft count · Full cost breakdown — zero obligation.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
    </main>
  );
}
