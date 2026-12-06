const ALLOWED_SERVICES = new Set([
  'Software & Application Development',
  'Website Design & Development',
  'Artificial Intelligence & Automation',
  'Cybersecurity & IT Solutions',
  'Cloud Solutions & Digital Transformation',
  'Branding & Digital Experience',
  'General Inquiry',
  'Not Sure Yet',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeText(value, maxLength = 2000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function validateContactPayload(body) {
  const errors = {};

  if (!body || typeof body !== 'object') {
    return { valid: false, errors: { form: 'Invalid request payload.' }, data: null };
  }

  // Honeypot check: automated bots often populate hidden website fields
  const honeypot = sanitizeText(body.website, 200);
  if (honeypot.length > 0) {
    return { valid: false, isSpam: true, errors: { form: 'Submission rejected.' }, data: null };
  }

  const fullName = sanitizeText(body.fullName, 120);
  const email = sanitizeText(body.email, 160);
  const organization = sanitizeText(body.organization, 160);
  const phone = sanitizeText(body.phone, 40);
  const serviceOfInterest = sanitizeText(body.serviceOfInterest, 120);
  const projectBudget = sanitizeText(body.projectBudget, 80);
  const projectDetails = sanitizeText(body.projectDetails, 4000);

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!serviceOfInterest || !ALLOWED_SERVICES.has(serviceOfInterest)) {
    errors.serviceOfInterest = 'Please select a service of interest.';
  }

  if (projectDetails.length < 15) {
    errors.projectDetails = 'Please share a brief overview of your project or inquiry (at least 15 characters).';
  }

  if (phone && !/^[+\d\s().-]{6,30}$/.test(phone)) {
    errors.phone = 'Please enter a valid phone number or leave this field blank.';
  }

  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    isSpam: false,
    errors,
    data: valid
      ? {
          fullName,
          email,
          organization,
          phone,
          serviceOfInterest,
          projectBudget,
          projectDetails,
        }
      : null,
  };
}
