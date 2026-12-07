import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { RevealBlock, SpotlightCard } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';
import { companyConfig } from '@/config/company';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mjyrvqln';

const SERVICE_OPTIONS = [
  'Software & Application Development',
  'Website Design & Development',
  'Artificial Intelligence & Automation',
  'Cybersecurity & IT Solutions',
  'Cloud Solutions & Digital Transformation',
  'Branding & Digital Experience',
  'General Inquiry',
  'Not Sure Yet',
] as const;

const BUDGET_OPTIONS = [
  'To Be Determined',
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
] as const;

interface FormState {
  fullName: string;
  email: string;
  organization: string;
  phone: string;
  serviceOfInterest: string;
  projectBudget: string;
  projectDetails: string;
  noramHpCheck: string; // Honeypot field
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  serviceOfInterest?: string;
  projectDetails?: string;
  form?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';
  const matchedService = SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase() === initialServiceParam.toLowerCase()
  );

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    organization: '',
    phone: '',
    serviceOfInterest: matchedService || '',
    projectBudget: '',
    projectDetails: '',
    noramHpCheck: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error';
    message: string;
    referenceId?: number;
  } | null>(null);

  useEffect(() => {
    if (matchedService) {
      setForm((prev) => ({ ...prev, serviceOfInterest: matchedService }));
    }
  }, [matchedService]);

  const validateClient = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s().-]{6,30}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number or leave this field blank.';
    }
    if (!form.serviceOfInterest) {
      nextErrors.serviceOfInterest = 'Please select a service of interest.';
    }
    if (form.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please share a brief overview of your project or inquiry (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitStatus(null);
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    if (form.noramHpCheck.trim().length > 0) {
      setSubmitStatus({
        type: 'error',
        message: 'Unable to process this request.',
      });
      return;
    }

    setSubmitting(true);
    setErrors({});

    const trimmedEmail = form.email.trim();

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: trimmedEmail,
          organization: form.organization.trim() || 'Not provided',
          phone: form.phone.trim() || 'Not provided',
          serviceOfInterest: form.serviceOfInterest,
          projectBudget: form.projectBudget || 'Not specified',
          projectDetails: form.projectDetails.trim(),
          _replyto: trimmedEmail,
          _subject: 'New Project Inquiry — NORAM DIGITAL SOLUTIONS',
          _gotcha: form.noramHpCheck,
        }),
      });

      let payload: {
        ok?: boolean;
        error?: string;
        errors?: Array<{ field?: string; message?: string }> | FieldErrors;
      } = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok || payload.ok === false) {
        if (Array.isArray(payload.errors)) {
          const mappedErrors: FieldErrors = {};
          for (const item of payload.errors) {
            if (
              item.field &&
              item.message &&
              ['fullName', 'email', 'phone', 'serviceOfInterest', 'projectDetails'].includes(
                item.field
              )
            ) {
              mappedErrors[item.field as keyof FieldErrors] = item.message;
            }
          }
          if (Object.keys(mappedErrors).length > 0) {
            setErrors(mappedErrors);
          }
        } else if (payload.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors);
        }

        setSubmitStatus({
          type: 'error',
          message:
            payload.error ||
            "We couldn't deliver your inquiry right now. Please try again in a moment.",
        });
        return;
      }

      setSubmitStatus({
        type: 'success',
        message:
          "Thank you for contacting NORAM DIGITAL SOLUTIONS. Your project inquiry has been successfully submitted. We'll be in touch soon.",
      });

      setForm({
        fullName: '',
        email: '',
        organization: '',
        phone: '',
        serviceOfInterest: '',
        projectBudget: '',
        projectDetails: '',
        noramHpCheck: '',
      });
    } catch {
      setSubmitStatus({
        type: 'error',
        message:
          "We couldn't deliver your inquiry right now. Please try again in a moment.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const { contact, socialLinks } = companyConfig;
  const hasDirectChannels = Boolean(
    contact.email || contact.phone || contact.whatsappNumber || contact.address
  );

  return (
    <>
      <SeoHead
        title="Contact"
        description="Start a conversation with NORAM DIGITAL SOLUTIONS. Share your project requirements for software development, websites, AI automation, cybersecurity, or cloud solutions."
        path="/contact"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden pb-14 pt-36 sm:pb-16 sm:pt-44">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Contact NORAM</span>
            </div>
            <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4D6B0] sm:text-6xl">
              Let&apos;s Start a Conversation.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F4D6B0]/80 sm:text-lg">
              Tell us a little about your organization, your goals, or the challenge you&apos;re
              trying to solve. We&apos;ll use the information to understand your needs and
              determine how we may be able to help.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Main Contact Form & Channels */}
      <section className="relative pb-28 pt-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="lg:col-span-8">
              <RevealBlock>
                <SpotlightCard className="p-6 sm:p-10">
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Honeypot field for automated spam filtering */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="noram_hp_check">Leave this field empty</label>
                      <input
                        id="noram_hp_check"
                        name="noramHpCheck"
                        type="text"
                        tabIndex={-1}
                        autoComplete="new-password"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        data-form-type="other"
                        value={form.noramHpCheck}
                        onChange={handleChange}
                      />
                    </div>

                    {submitStatus && (
                      <div
                        role="status"
                        aria-live="polite"
                        className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                          submitStatus.type === 'success'
                            ? 'border-[#5BC0DE] bg-[#0B132B] text-[#F4D6B0]'
                            : 'border-[#D97706] bg-[#0B132B] text-[#F4D6B0]'
                        }`}
                      >
                        {submitStatus.type === 'success' ? (
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#5BC0DE]"
                            aria-hidden="true"
                          />
                        ) : (
                          <AlertCircle
                            className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="font-medium">{submitStatus.message}</p>
                          {submitStatus.referenceId && (
                            <p className="mt-1 font-mono text-xs text-[#5BC0DE]">
                              Reference ID: #NRM-{submitStatus.referenceId}
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                        >
                          Full Name <span className="text-[#D97706]">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] placeholder-[#F4D6B0]/45 transition-colors focus:border-[#5BC0DE] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-[#D97706]">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                        >
                          Email Address <span className="text-[#D97706]">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="name@organization.com"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] placeholder-[#F4D6B0]/45 transition-colors focus:border-[#5BC0DE] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#D97706]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="organization"
                          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                        >
                          Organization <span className="text-[#F4D6B0]/55">(Optional)</span>
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          autoComplete="organization"
                          value={form.organization}
                          onChange={handleChange}
                          placeholder="Company or institution name"
                          className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] placeholder-[#F4D6B0]/45 transition-colors focus:border-[#5BC0DE] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                        >
                          Phone Number <span className="text-[#F4D6B0]/55">(Optional)</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          aria-invalid={Boolean(errors.phone)}
                          className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] placeholder-[#F4D6B0]/45 transition-colors focus:border-[#5BC0DE] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-[#D97706]">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="serviceOfInterest"
                          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                        >
                          Service of Interest <span className="text-[#D97706]">*</span>
                        </label>
                        <select
                          id="serviceOfInterest"
                          name="serviceOfInterest"
                          required
                          value={form.serviceOfInterest}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.serviceOfInterest)}
                          className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] transition-colors focus:border-[#5BC0DE] focus:outline-none"
                        >
                          <option value="" disabled>
                            Select a service...
                          </option>
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors.serviceOfInterest && (
                          <p className="mt-1.5 text-xs text-[#D97706]">{errors.serviceOfInterest}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="projectBudget"
                          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                        >
                          Project Budget <span className="text-[#F4D6B0]/55">(Optional)</span>
                        </label>
                        <select
                          id="projectBudget"
                          name="projectBudget"
                          value={form.projectBudget}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] transition-colors focus:border-[#5BC0DE] focus:outline-none"
                        >
                          <option value="">Select estimated range...</option>
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="projectDetails"
                        className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#F4D6B0]"
                      >
                        Project Details <span className="text-[#D97706]">*</span>
                      </label>
                      <textarea
                        id="projectDetails"
                        name="projectDetails"
                        required
                        rows={5}
                        value={form.projectDetails}
                        onChange={handleChange}
                        placeholder="Describe your objectives, current system or challenge, and any relevant timeline considerations..."
                        aria-invalid={Boolean(errors.projectDetails)}
                        className="w-full rounded-xl border border-[#3A506B] bg-[#0B132B] px-4 py-3 text-sm text-[#F4D6B0] placeholder-[#F4D6B0]/45 transition-colors focus:border-[#5BC0DE] focus:outline-none"
                      />
                      {errors.projectDetails && (
                        <p className="mt-1.5 text-xs text-[#D97706]">{errors.projectDetails}</p>
                      )}
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-2 text-xs text-[#F4D6B0]/70">
                        <ShieldCheck className="h-4 w-4 text-[#5BC0DE]" aria-hidden="true" />
                        <span>Protected inquiry submission. Your details are kept confidential.</span>
                      </div>

                      <MagneticButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={submitting}
                        showArrow={!submitting}
                      >
                        {submitting ? (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            <span>Sending Inquiry...</span>
                          </span>
                        ) : (
                          'Send Project Inquiry'
                        )}
                      </MagneticButton>
                    </div>
                  </form>
                </SpotlightCard>
              </RevealBlock>
            </div>

            {/* Sidebar Information */}
            <div className="space-y-6 lg:col-span-4">
              <RevealBlock delay={0.08}>
                <SpotlightCard className="p-6 sm:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5BC0DE]">
                    What Happens Next
                  </span>
                  <h2 className="mt-3 font-display text-xl font-semibold text-[#F4D6B0]">
                    Thoughtful Initial Review
                  </h2>
                  <ol className="mt-5 space-y-4 text-sm text-[#F4D6B0]/80">
                    <li className="flex gap-3">
                      <span className="font-mono text-xs text-[#D97706]">01</span>
                      <span>We review your project context and identify key technical or design questions.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs text-[#D97706]">02</span>
                      <span>We follow up to schedule an exploratory conversation around your needs.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-xs text-[#D97706]">03</span>
                      <span>We outline a clear, practical recommendation and proposed scope.</span>
                    </li>
                  </ol>
                </SpotlightCard>
              </RevealBlock>

              {/* Verified Contact Channels Card */}
              <RevealBlock delay={0.14}>
                <SpotlightCard className="p-6 sm:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D97706]">
                    Direct Channels
                  </span>
                  <h2 className="mt-3 font-display text-xl font-semibold text-[#F4D6B0]">
                    {companyConfig.name}
                  </h2>

                  {hasDirectChannels ? (
                    <div className="mt-5 space-y-4 text-sm text-[#F4D6B0]">
                      {contact.email && (
                        <a
                          href={`mailto:${contact.email}`}
                          className="flex items-center gap-3 rounded-xl border border-[#3A506B] bg-[#0B132B] p-3.5 transition-colors hover:border-[#5BC0DE]"
                        >
                          <Mail className="h-4 w-4 text-[#5BC0DE]" aria-hidden="true" />
                          <span>{contact.email}</span>
                        </a>
                      )}
                      {contact.phone && (
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                          className="flex items-center gap-3 rounded-xl border border-[#3A506B] bg-[#0B132B] p-3.5 transition-colors hover:border-[#5BC0DE]"
                        >
                          <Phone className="h-4 w-4 text-[#5BC0DE]" aria-hidden="true" />
                          <span>{contact.phone}</span>
                        </a>
                      )}
                      {contact.whatsappNumber && (
                        <a
                          href={`https://wa.me/${contact.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 rounded-xl border border-[#3A506B] bg-[#0B132B] p-3.5 transition-colors hover:border-[#D97706]"
                        >
                          <MessageSquare className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                          <span>WhatsApp Conversation</span>
                        </a>
                      )}
                      {contact.address && (
                        <div className="flex items-start gap-3 rounded-xl border border-[#3A506B] bg-[#0B132B] p-3.5">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5BC0DE]" aria-hidden="true" />
                          <span>{contact.address}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm leading-relaxed text-[#F4D6B0]/80">
                      {contact.responseNote}
                    </p>
                  )}

                  {socialLinks.length > 0 && (
                    <div className="mt-6 border-t border-[#3A506B] pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5BC0DE]">
                        Connect
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {socialLinks.map((social) => (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#3A506B] bg-[#0B132B] px-3.5 py-1.5 text-xs text-[#F4D6B0] hover:border-[#5BC0DE]"
                          >
                            {social.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </SpotlightCard>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
