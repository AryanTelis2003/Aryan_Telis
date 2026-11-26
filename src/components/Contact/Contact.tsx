import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { SectionHeader } from '@/components/common/SectionHeader';
import {
  ContactPayload,
  ContactValidationErrors,
  submitContactForm,
  validateContactForm,
} from '@/utils/contactService';

interface ContactProps {
  prefillSubject?: string;
}

export const Contact: React.FC<ContactProps> = ({ prefillSubject }) => {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
    mailtoUrl?: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setForm((prev) => ({ ...prev, subject: prefillSubject }));
    }
  }, [prefillSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored gracefully if clipboard API is unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    setStatusMessage(null);

    const result = await submitContactForm(form);
    setSubmitting(false);

    if (result.mode === 'api') {
      if (result.ok) {
        setStatusMessage({ type: 'success', text: result.detail });
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatusMessage({ type: 'error', text: result.detail });
      }
      return;
    }

    // Honest mailto fallback when no endpoint is configured
    setStatusMessage({
      type: 'info',
      text: result.detail,
      mailtoUrl: result.mailtoUrl,
    });
    window.location.href = result.mailtoUrl;
  };

  return (
    <section id="contact" aria-label="Contact" className="relative py-24 sm:py-28">
      <div className="section-container relative z-10">
        <SectionHeader
          eyebrow="COMMUNICATION LINK // CONTACT"
          title="LET'S BUILD SOMETHING EXTRAORDINARY"
          subtitle="Have a project, opportunity, or technical challenge? Let's connect."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <p className="tech-label text-[10px] text-[#22D3EE]">
                DIRECT TRANSMISSION CHANNELS
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#A5B4CF]">
                Open to full-stack software engineering roles, Python/Django development,
                and IT support / technical operations opportunities.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#050611]/65 p-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm text-[#F8FAFC] hover:text-[#22D3EE]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 text-[#22D3EE]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="truncate font-medium">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A1024] px-2.5 text-[11px] font-medium text-[#A5B4CF] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#050611]/65 p-3.5 text-sm text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/45"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#60A5FA]/30 bg-[#60A5FA]/10 text-[#60A5FA]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="tech-label text-[9px] text-[#A5B4CF]">LINKEDIN</p>
                    <p className="truncate font-medium">aryan-telis-6980552a6</p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#050611]/65 p-3.5 text-sm text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/45"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#8B5CF6]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="tech-label text-[9px] text-[#A5B4CF]">GITHUB</p>
                    <p className="truncate font-medium">github.com/AryanTelis2003</p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#050611]/65 p-3.5 text-sm text-[#A5B4CF]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#A855F7]/30 bg-[#A855F7]/10 text-[#A855F7]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="tech-label text-[9px] text-[#A5B4CF]">BASE LOCATION</p>
                    <p className="font-medium text-[#F8FAFC]">{PROFILE.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/15 bg-[#050611]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A5B4CF]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#050611]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A5B4CF]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Role, project, or technical inquiry"
                  className="w-full rounded-xl border border-white/15 bg-[#050611]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A5B4CF]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#F8FAFC]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share details about the opportunity or technical challenge..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-[#050611]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A5B4CF]/50 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-2xl border p-4 text-xs leading-relaxed ${
                    statusMessage.type === 'success'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : statusMessage.type === 'error'
                        ? 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                        : 'border-[#22D3EE]/35 bg-[#22D3EE]/10 text-[#F8FAFC]'
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <div className="space-y-2">
                    <p>{statusMessage.text}</p>
                    {statusMessage.mailtoUrl && (
                      <a
                        href={statusMessage.mailtoUrl}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#22D3EE] underline underline-offset-4"
                      >
                        Open email draft manually
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] text-[#A5B4CF]">
                  {PROFILE.contactEndpoint
                    ? 'Direct form relay active.'
                    : 'Static mode: opens pre-filled email draft directly.'}
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#22D3EE] via-[#60A5FA] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-[#050611] shadow-[0_0_24px_rgba(34,211,238,0.28)] transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
