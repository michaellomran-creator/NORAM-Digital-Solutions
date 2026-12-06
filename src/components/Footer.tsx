import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { companyConfig } from '@/config/company';

const footerColumns = {
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Our Approach', to: '/#our-approach' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Contact', to: '/contact' },
  ],
  services: [
    { label: 'Software Development', to: '/services/software-development' },
    { label: 'Website Development', to: '/services/web-development' },
    { label: 'AI & Automation', to: '/services/ai-automation' },
    { label: 'Cybersecurity', to: '/services/cybersecurity' },
    { label: 'Cloud Solutions', to: '/services/cloud-solutions' },
    { label: 'Branding & Digital Experience', to: '/services/branding' },
  ],
  industries: [
    { label: 'Hospitality', to: '/industries#hospitality-tourism' },
    { label: 'Healthcare', to: '/industries#healthcare' },
    { label: 'Education', to: '/industries#education' },
    { label: 'Financial Services', to: '/industries#financial-services' },
    { label: 'Retail', to: '/industries#retail-ecommerce' },
    { label: 'Professional Services', to: '/industries#professional-services' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();
  const { contact, socialLinks } = companyConfig;
  const hasContactChannels = Boolean(
    contact.email || contact.phone || contact.whatsappNumber || contact.address
  );

  return (
    <footer className="relative overflow-hidden border-t border-[#3A506B] bg-[#0B132B]">
      {/* Subtle architectural horizon line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#5BC0DE]/40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1C2541]/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#3A506B] bg-[#1C2541]">
                <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <path
                    d="M18 46V18L34 38V18"
                    stroke="#F4D6B0"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M34 18L46 32L34 46"
                    stroke="#5BC0DE"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="46" cy="18" r="3.5" fill="#D97706" />
                </svg>
              </span>
              <div>
                <p className="font-display text-base font-bold tracking-[0.14em] text-[#F4D6B0]">
                  {companyConfig.name}
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F4D6B0]/80">
              {companyConfig.tagline}
            </p>

            {/* Verified Contact Details Only */}
            {hasContactChannels ? (
              <div className="mt-6 space-y-2.5 text-sm text-[#F4D6B0]/80">
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#5BC0DE]"
                  >
                    <Mail className="h-4 w-4 text-[#5BC0DE]" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                )}
                {contact.phone && (
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-[#5BC0DE]"
                  >
                    <Phone className="h-4 w-4 text-[#5BC0DE]" aria-hidden="true" />
                    <span>{contact.phone}</span>
                  </a>
                )}
                {contact.address && (
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5BC0DE]" aria-hidden="true" />
                    <span>{contact.address}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-6">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#5BC0DE] transition-colors hover:text-[#D97706]"
                >
                  <span>Start a project conversation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

            {/* Verified Social Links Only */}
            {socialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2.5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#3A506B] bg-[#1C2541] px-3.5 py-1.5 text-xs font-medium text-[#F4D6B0] transition-colors hover:border-[#5BC0DE] hover:text-[#5BC0DE]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#5BC0DE]">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerColumns.company.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#F4D6B0]/80 transition-colors hover:text-[#5BC0DE]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#5BC0DE]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerColumns.services.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#F4D6B0]/80 transition-colors hover:text-[#5BC0DE]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#5BC0DE]">
                Industries
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerColumns.industries.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#F4D6B0]/80 transition-colors hover:text-[#5BC0DE]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#5BC0DE]">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5">
                {footerColumns.legal.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-sm text-[#F4D6B0]/80 transition-colors hover:text-[#5BC0DE]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#3A506B] pt-8 text-xs text-[#F4D6B0]/65 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {companyConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] tracking-wider text-[#5BC0DE]">
            ENGINEERED FOR PRECISION &amp; CLARITY
          </p>
        </div>
      </div>
    </footer>
  );
}
