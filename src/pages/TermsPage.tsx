import { SeoHead } from '@/components/SeoHead';
import { RevealBlock } from '@/components/MotionPrimitives';
import { companyConfig } from '@/config/company';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms of Service"
        description={`Terms of Service governing access to and use of the ${companyConfig.name} website.`}
        path="/terms"
      />

      <section className="relative pb-24 pt-36 sm:pt-44">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Legal</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F4D6B0] sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-4 text-sm text-[#5BC0DE]">
              {companyConfig.name}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="mt-12 space-y-8 text-sm leading-relaxed text-[#F4D6B0]/80 sm:text-base">
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                1. Use of Website
              </h2>
              <p>
                This website provides general information about the software engineering, web
                development, artificial intelligence, cybersecurity, cloud, and branding services of{' '}
                {companyConfig.name}. By accessing this website, you agree to use it lawfully and
                not attempt to disrupt, overload, or misuse its forms or infrastructure.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                2. Project Engagements
              </h2>
              <p>
                Submitting a project inquiry does not create a binding client contract or delivery
                obligation. Specific deliverables, timelines, fees, intellectual property terms,
                and support arrangements are governed exclusively by written agreements executed
                between {companyConfig.name} and the client organization.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                3. Intellectual Property
              </h2>
              <p>
                All original brand marks, visual compositions, interface previews, copy, and code
                presented on this website belong to {companyConfig.name} unless otherwise noted.
                Third-party technology names mentioned reflect standard industry tools and remain
                the property of their respective owners.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                4. Updates to Terms
              </h2>
              <p>
                We may update these Terms of Service periodically to reflect operational or legal
                changes. Continued use of this website after updates are posted constitutes
                acceptance of the revised terms.
              </p>
            </section>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
