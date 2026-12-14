"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import useTrackCTA from "@/lib/useTrackCTA";
import { WHATSAPP_SUBMIT_URL } from "@/lib/constants";

const emptyForm = {
  formtype: "Website Form",
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
  location: "India",
  source: "Main Website",
};

export default function ContactForm({ plain = false, showHeader = true }) {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: "success" | "error", text: string }
  const trackCTA = useTrackCTA();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, service: value }));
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
          ctaName: "Contact Form Submission",
          buttonLocation: "Contact Form",
        });
        setFeedback({
          type: "success",
          text: "Thank you! Your consultation request has been received. Our team will contact you shortly.",
        });
        setFormData(emptyForm);
      } else {
        setFeedback({
          type: "error",
          text: data.message || data.error || "Unable to submit your request. Please try again.",
        });
      }
    } catch (error) {
      console.error(error);
      setFeedback({
        type: "error",
        text: "Server error. Please try again later or call +91-9911111247.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={plain ? "w-full" : "md:bg-white md:rounded-lg shadow-new stickyItem"}>
      <div className={plain ? "w-full p-0" : "md:p-6 p-3 md:py-8"}>
        {showHeader && !plain && (
          <p className="md:text-[24px] text-xl font-semibold underline mb-5 text-center">
            Book Your Free Consult Now!
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
          {feedback && (
            <div
              role={feedback.type === "error" ? "alert" : "status"}
              className={`rounded-lg p-3 text-xs sm:text-sm ${
                feedback.type === "success"
                  ? "bg-green-50 border border-green-200 text-green-800"
                  : "bg-red-50 border border-red-200 text-red-700"
              }`}
            >
              <p>{feedback.text}</p>
              {feedback.type === "success" && (
                <a
                  href={WHATSAPP_SUBMIT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 font-semibold text-green-700 underline hover:text-green-900"
                >
                  Continue on WhatsApp →
                </a>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label htmlFor="cf-name" className="sr-only">Your Name</label>
              <Input
                id="cf-name"
                placeholder="Your Name*"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="cf-email" className="sr-only">Your Email</label>
              <Input
                id="cf-email"
                placeholder="Your Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cf-phone" className="sr-only">Contact Number</label>
            <Input
              id="cf-phone"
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
            value={formData.service}
            onValueChange={handleSelectChange}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="What do you want?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consultation">Free Consultation</SelectItem>
              <SelectItem value="hair-transplant">Hair Transplant</SelectItem>
              <SelectItem value="beard-transplant">Beard Transplant</SelectItem>
              <SelectItem value="eyebrow-transplant">Eyebrow Transplant</SelectItem>
              <SelectItem value="chemical-skin-peels">Chemical Skin Peels</SelectItem>
              <SelectItem value="prp-treatment">PRP Treatment</SelectItem>
              <SelectItem value="alopecia-treatments">Alopecia Treatment</SelectItem>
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

          <Button
            type="submit"
            className="w-full h-12 text-white bg-gray-800 hover:bg-gray-900"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Get a Free Consult"}
          </Button>
        </form>
      </div>
    </div>
  );
}
