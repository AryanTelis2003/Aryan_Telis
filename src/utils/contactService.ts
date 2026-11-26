import { PROFILE } from '@/data/profile';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export type ContactSubmitResult =
  | { mode: 'api'; ok: true; detail: string }
  | { mode: 'api'; ok: false; detail: string }
  | { mode: 'mailto'; mailtoUrl: string; detail: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(payload: ContactPayload): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!payload.email.trim() || !EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!payload.subject.trim() || payload.subject.trim().length < 3) {
    errors.subject = 'Please provide a brief subject.';
  }
  if (!payload.message.trim() || payload.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}

export function buildMailtoLink(payload: ContactPayload): string {
  const subject = encodeURIComponent(`[Portfolio] ${payload.subject.trim()}`);
  const body = encodeURIComponent(
    `Name: ${payload.name.trim()}\nEmail: ${payload.email.trim()}\n\n${payload.message.trim()}`
  );
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}

export async function submitContactForm(
  payload: ContactPayload
): Promise<ContactSubmitResult> {
  const endpoint = PROFILE.contactEndpoint.trim();

  // If no backend or form relay endpoint is configured, use an honest mailto fallback.
  if (!endpoint) {
    const mailtoUrl = buildMailtoLink(payload);
    return {
      mode: 'mailto',
      mailtoUrl,
      detail:
        'No remote email endpoint is configured on this static deployment. Launching your email client with a pre-filled draft to aryantls2024@gmail.com.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        mode: 'api',
        ok: false,
        detail: `Relay responded with status ${response.status}. You can still send directly via email below.`,
      };
    }

    return {
      mode: 'api',
      ok: true,
      detail: 'Message transmitted successfully. Thank you for reaching out.',
    };
  } catch {
    return {
      mode: 'api',
      ok: false,
      detail:
        'Network error while reaching the configured contact endpoint. Please use the direct email option below.',
    };
  }
}
