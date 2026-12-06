import { SeoHead } from '@/components/SeoHead';
import { RevealBlock } from '@/components/MotionPrimitives';
import { companyConfig } from '@/config/company';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description={`Privacy Policy for ${companyConfig.name}. How inquiry and website information is handled responsibly.`}
        path="/privacy"
      />

      <section className="relative pb-24 pt-36 sm:pt-44">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Legal</span>
            </div>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F4D6B0] sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 text-sm text-[#5BC0DE]">
              {companyConfig.name}
            </p>
          </RevealBlock>

          <RevealBlock delay={0.08} className="mt-12 space-y-8 text-sm leading-relaxed text-[#F4D6B0]/80 sm:text-base">
            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                1. Information We Collect
              </h2>
              <p>
                When you submit an inquiry through our Contact page, we collect the information you
                voluntarily provide—such as your full name, email address, optional organization and
                phone number, service of interest, estimated project budget, and project details.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                2. How We Use Information
              </h2>
              <p>
                Inquiry information is used solely to review your request, communicate with you
                regarding potential digital solutions or services, and maintain internal inquiry
                records. We do not sell, rent, or trade your personal information to third parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                3. Security and Retention
              </h2>
              <p>
                We apply technical safeguards—including input validation, rate limiting, and
                controlled data storage—to protect submitted inquiry data against unauthorized
                access. We retain inquiry records only as long as reasonably necessary to respond to
                your request or fulfill legitimate business communication.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#F4D6B0]">
                4. Your Choices &amp; Requests
              </h2>
              <p>
                You may request access to, correction of, or deletion of personal contact details
                submitted via our inquiry form by reaching out through our Contact page.
              </p>
            </section>
          </RevealBlock>
        </div>
      </section>
    </>
  );
}
