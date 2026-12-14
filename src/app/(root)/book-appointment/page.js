"use client";
import { useState } from "react";
import {
  Mail,
  Phone,
  User,
  Calendar,
  Clock,
  MapPin,
  MessageSquare,
} from "lucide-react";
import AppointmentFormField from "@/components/pages/AppointmentFormField";
import { PHONE_NUMBER, PHONE_NUMBER_DISPLAY, WHATSAPP_URL } from "@/lib/constants";

const inputCls =
  "w-full pl-10 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none";
const selectCls =
  "w-full pl-10 border border-gray-300 rounded-lg px-4 py-3 bg-white text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  visitDate: "",
  visit: "",
  location: "",
  remarks: "",
  tag: "From Leads"
};

export default function BookAppointment() {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
      const response = await fetch("/api/send-to-sheet", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: { "Content-Type": "application/json" },
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setFeedback({
          type: "success",
          text: "Appointment request submitted! Our clinic team will contact you shortly to confirm your slot.",
        });
        setFormData(emptyForm);
      } else {
        setFeedback({
          type: "error",
          text: result.message || "Failed to book your appointment. Please try again.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Something went wrong. Please try again later or call +91-9911111247.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-b from-blue-50 via-white to-blue-50 px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center md:mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Book Your Appointment
          </h1>
          <p className="text-gray-600 text-base md:text-lg">
            Fill in your details and we&apos;ll confirm your appointment shortly.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:bg-white rounded-2xl p-6 sm:p-8 md:border md:border-gray-200 md:shadow-md space-y-4 md:space-y-6"
        >
          {feedback && (
            <div
              role={feedback.type === "error" ? "alert" : "status"}
              className={`rounded-lg p-3.5 text-sm ${
                feedback.type === "success"
                  ? "bg-green-50 border border-green-200 text-green-800"
                  : "bg-red-50 border border-red-200 text-red-700"
              }`}
            >
              {feedback.text}
            </div>
          )}
          <AppointmentFormField label="Full Name" required icon={User}>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className={inputCls}
            />
          </AppointmentFormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <AppointmentFormField label="Phone Number" required icon={Phone}>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                minLength={10}
                maxLength={15}
                pattern="[0-9+\s-]{10,15}"
                placeholder="+91 92179 58539"
                className={inputCls}
              />
            </AppointmentFormField>
            <AppointmentFormField label="Email Address" icon={Mail}>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputCls}
              />
            </AppointmentFormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <AppointmentFormField label="Preferred Date" icon={Calendar}>
              <input
                type="date"
                name="visitDate"
                value={formData.visitDate}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                className={inputCls}
              />
            </AppointmentFormField>
            <AppointmentFormField label="When do you plan for hair transplant?" icon={Clock}>
              <select
                name="visit"
                value={formData.visit}
                onChange={handleChange}
                className={selectCls}
              >
                <option value="within week">Within a week</option>
                <option value="within month">Within a month</option>
                <option value="next 2-3 month">Next 2-3 months</option>
                <option value="not sure">Not Sure</option>
              </select>
            </AppointmentFormField>
          </div>

          <AppointmentFormField label="Select Location" required icon={MapPin}>
            <select
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className={selectCls}
            >
              <option value="">Choose a location</option>
              <option value="Delhi">Delhi</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Gurgaon">Gurgaon</option>
              <option value="Noida">Noida</option>
              <option value="Bangalore">Bangalore</option>
            </select>
          </AppointmentFormField>

          <AppointmentFormField label="Remarks / Concerns" icon={MessageSquare}>
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              placeholder="Any special concerns..."
              rows="3"
              className={inputCls}
            />
          </AppointmentFormField>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 md:py-4 rounded-lg font-semibold text-white text-lg transition-all duration-300 ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
            }`}
          >
            {loading ? "Processing..." : "Book Appointment"}
          </button>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-300 text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
            >
              <Phone className="w-4 h-4 text-red-600" />
              Call {PHONE_NUMBER_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-green-600 text-sm font-medium text-green-700 hover:bg-green-50 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>

          <p className="text-xs text-gray-500 text-center">
            Your details are safe with us. We never share your information. Treatment suitability and exact quotes are confirmed after an in-person clinical evaluation.
          </p>
        </form>
      </div>
    </section>
  );
}
