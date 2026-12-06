/**
 * Central editable configuration for NORAM DIGITAL SOLUTIONS.
 *
 * IMPORTANT CREDIBILITY POLICY:
 * - Never publish fabricated phone numbers, addresses, emails, or social accounts.
 * - Leave optional contact channels as `null` until verified company details are supplied.
 * - Updating fields here automatically updates the Contact page, Footer, and SEO metadata.
 */

export interface SocialLink {
  label: string;
  href: string;
  platform: 'linkedin' | 'github' | 'x' | 'instagram';
}

export interface CompanyConfig {
  name: string;
  shortName: string;
  tagline: string;
  supportingStatement: string;
  siteUrl: string;
  contact: {
    /**
     * Set to your verified public business email (e.g., 'hello@noramdigital.com').
     * When null, the Contact page highlights the direct inquiry form without displaying a placeholder address.
     */
    email: string | null;
    /** Set to a verified phone number string or keep null to omit. */
    phone: string | null;
    /** Set to a verified WhatsApp URL or E.164 number (digits only) or keep null to omit. */
    whatsappNumber: string | null;
    /** Set to a verified physical business address or keep null to omit. */
    address: string | null;
    /** Optional operating hours note. */
    responseNote: string;
  };
  /** Only add verified social profile URLs. Empty array hides social icons cleanly. */
  socialLinks: SocialLink[];
}

export const companyConfig: CompanyConfig = {
  name: 'NORAM DIGITAL SOLUTIONS',
  shortName: 'NORAM',
  tagline: 'Building Intelligent Digital Solutions for Modern Businesses.',
  supportingStatement:
    'We design, develop, and deliver intelligent digital experiences, software solutions, and technology services that help businesses solve complex problems and move forward with confidence.',
  siteUrl: 'https://noramdigital.com',
  contact: {
    email: null, // Editable placeholder: replace null with verified email e.g. 'contact@noramdigital.com'
    phone: null, // Editable placeholder: replace null with verified phone number
    whatsappNumber: null, // Editable placeholder: replace null with verified WhatsApp digits e.g. '15550199999'
    address: null, // Editable placeholder: replace null with verified office address
    responseNote:
      'Submit your project details using the inquiry form and our team will review your requirements directly.',
  },
  socialLinks: [
    // Add verified social URLs here when available, e.g.:
    // { label: 'LinkedIn', href: 'https://linkedin.com/company/...', platform: 'linkedin' },
  ],
};
