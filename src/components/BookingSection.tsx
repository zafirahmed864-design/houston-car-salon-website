import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, CheckCircle2, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../config/business';
import { LUXURY_EASE, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion';

interface BookingSectionProps {
  preselectedService: string;
}

interface BookingFormState {
  customerName: string;
  phoneNumber: string;
  vehicleMakeModel: string;
  requiredService: string;
  preferredDate: string;
  additionalMessage: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

export const BookingSection: React.FC<BookingSectionProps> = ({ preselectedService }) => {
  const todayIso = new Date().toISOString().split('T')[0];
  const shouldReduceMotion = useReducedMotion();

  const [formState, setFormState] = useState<BookingFormState>({
    customerName: '',
    phoneNumber: '',
    vehicleMakeModel: '',
    requiredService: preselectedService || SERVICES[0].title,
    preferredDate: '',
    additionalMessage: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormState((prev) => ({ ...prev, requiredService: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (state: BookingFormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!state.customerName.trim()) {
      nextErrors.customerName = 'Please enter your name.';
    }

    const digitsOnly = state.phoneNumber.replace(/\D/g, '');
    if (!state.phoneNumber.trim()) {
      nextErrors.phoneNumber = 'Please enter your phone number.';
    } else if (digitsOnly.length < 10) {
      nextErrors.phoneNumber = 'Please enter a valid 10-digit phone number.';
    }

    if (!state.vehicleMakeModel.trim()) {
      nextErrors.vehicleMakeModel = 'Please enter your vehicle make and model.';
    }

    if (!state.requiredService.trim()) {
      nextErrors.requiredService = 'Please select a service.';
    }

    if (!state.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof BookingFormState,
    value: string
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formState);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedWhatsAppUrl(null);
      return;
    }

    const lines = [
      'Hello Houston Car Salon! I would like to request an appointment.',
      '',
      `Name: ${formState.customerName.trim()}`,
      `Phone: ${formState.phoneNumber.trim()}`,
      `Vehicle: ${formState.vehicleMakeModel.trim()}`,
      `Requested Service: ${formState.requiredService}`,
      `Preferred Date: ${formState.preferredDate}`,
    ];

    if (formState.additionalMessage.trim()) {
      lines.push(`Additional Notes: ${formState.additionalMessage.trim()}`);
    }

    lines.push('', 'Please let me know your availability and options.');

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="booking" className="py-20 md:py-28 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column Info */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: MOTION_TIMINGS.textReveal, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-0.5 bg-[#FF6B00]" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FF6B00]">
                Request Appointment
              </span>
            </div>

            <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              BOOK YOUR DETAILING REQUEST.
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
              Complete the form with your vehicle details and preferred service. Submitting opens
              WhatsApp directly with your formatted request so our team can review availability and
              confirm your appointment time.
            </p>

            <div className="mt-8 bg-[#181818] border border-white/10 rounded-2xl p-6 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#FF6B00]">
                Direct WhatsApp Assistance
              </div>
              <p className="text-sm text-[#A5A5A5] leading-relaxed">
                Prefer to message us right away without filling out a form? Tap below to start a
                direct WhatsApp conversation.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-lg bg-[#121212] border border-white/15 hover:border-[#FF6B00] text-white text-sm font-semibold uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF6B00]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column Form */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{
              duration: MOTION_TIMINGS.sectionTransition,
              delay: 0.1,
              ease: LUXURY_EASE,
            }}
            className="lg:col-span-7 bg-[#181818] border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                  >
                    Customer Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="customerName"
                    type="text"
                    required
                    value={formState.customerName}
                    onChange={(e) => handleChange('customerName', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.customerName)}
                    className={`w-full px-4 py-3 rounded-lg bg-[#121212] text-white placeholder-[#A5A5A5]/60 border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] transition-colors ${
                      errors.customerName ? 'border-red-500' : 'border-white/15'
                    }`}
                  />
                  {errors.customerName && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.customerName}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                  >
                    Phone Number <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phoneNumber"
                    type="tel"
                    required
                    value={formState.phoneNumber}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    placeholder="(713) 555-0199"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    className={`w-full px-4 py-3 rounded-lg bg-[#121212] text-white placeholder-[#A5A5A5]/60 border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] transition-colors ${
                      errors.phoneNumber ? 'border-red-500' : 'border-white/15'
                    }`}
                  />
                  {errors.phoneNumber && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phoneNumber}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Vehicle Make & Model */}
                <div>
                  <label
                    htmlFor="booking-vehicle"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                  >
                    Vehicle Make &amp; Model <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="booking-vehicle"
                    name="vehicleMakeModel"
                    type="text"
                    required
                    value={formState.vehicleMakeModel}
                    onChange={(e) => handleChange('vehicleMakeModel', e.target.value)}
                    placeholder="e.g. 2023 Porsche 911 / Ford F-150"
                    aria-invalid={Boolean(errors.vehicleMakeModel)}
                    className={`w-full px-4 py-3 rounded-lg bg-[#121212] text-white placeholder-[#A5A5A5]/60 border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] transition-colors ${
                      errors.vehicleMakeModel ? 'border-red-500' : 'border-white/15'
                    }`}
                  />
                  {errors.vehicleMakeModel && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.vehicleMakeModel}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                  >
                    Preferred Date <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="booking-date"
                    name="preferredDate"
                    type="date"
                    min={todayIso}
                    required
                    value={formState.preferredDate}
                    onChange={(e) => handleChange('preferredDate', e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    className={`w-full px-4 py-3 rounded-lg bg-[#121212] text-white border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] transition-colors [color-scheme:dark] ${
                      errors.preferredDate ? 'border-red-500' : 'border-white/15'
                    }`}
                  />
                  {errors.preferredDate && (
                    <p
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.preferredDate}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Required Service */}
              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                >
                  Required Service <span className="text-[#FF6B00]">*</span>
                </label>
                <select
                  id="booking-service"
                  name="requiredService"
                  required
                  value={formState.requiredService}
                  onChange={(e) => handleChange('requiredService', e.target.value)}
                  aria-invalid={Boolean(errors.requiredService)}
                  className={`w-full px-4 py-3 rounded-lg bg-[#121212] text-white border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] transition-colors ${
                    errors.requiredService ? 'border-red-500' : 'border-white/15'
                  }`}
                >
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.title}>
                      {svc.title}
                    </option>
                  ))}
                  <option value="General Inquiry / Custom Detailing Request">
                    General Inquiry / Custom Detailing Request
                  </option>
                </select>
                {errors.requiredService && (
                  <p
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.requiredService}</span>
                  </p>
                )}
              </div>

              {/* Additional Message */}
              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-white/90 mb-2"
                >
                  Additional Message <span className="text-[#A5A5A5] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="booking-message"
                  name="additionalMessage"
                  rows={3}
                  value={formState.additionalMessage}
                  onChange={(e) => handleChange('additionalMessage', e.target.value)}
                  placeholder="Share any vehicle condition notes, stains, pet hair, or preferred time of day..."
                  className="w-full px-4 py-3 rounded-lg bg-[#121212] text-white placeholder-[#A5A5A5]/60 border border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#FF6B00] hover:bg-[#FF8533] text-white font-semibold text-sm sm:text-base uppercase tracking-wider rounded-lg transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#181818]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Booking Request via WhatsApp</span>
              </button>

              {submittedWhatsAppUrl && (
                <div
                  role="status"
                  className="p-4 rounded-xl bg-[#121212] border border-[#FF6B00]/40 text-sm text-white/90 space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-white">
                        WhatsApp inquiry prepared for Houston Car Salon.
                      </p>
                      <p className="mt-1 text-xs text-[#A5A5A5]">
                        Appointments are confirmed directly by our team once you send the WhatsApp
                        message. If WhatsApp did not open automatically, use the link below:
                      </p>
                    </div>
                  </div>
                  <a
                    href={submittedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FF6B00] hover:text-[#FF8533] underline underline-offset-4"
                  >
                    <span>Open WhatsApp Message</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
