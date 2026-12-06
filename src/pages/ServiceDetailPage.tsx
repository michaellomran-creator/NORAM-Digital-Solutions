import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { RevealBlock, SectionHeading, SpotlightCard } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';
import { ServiceVisual } from '@/components/ServiceVisuals';
import { FinalCTA } from '@/components/FinalCTA';
import { getServiceBySlug, servicesData } from '@/data/services';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relatedServices = servicesData.filter((s) => service.relatedSlugs.includes(s.slug));

  const inquiryServiceParam =
    service.slug === 'ai-automation'
      ? 'Artificial Intelligence & Automation'
      : service.title;

  return (
    <>
      <SeoHead
        title={service.title}
        description={service.summary}
        path={service.path}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.summary,
          provider: {
            '@type': 'Organization',
            name: 'NORAM DIGITAL SOLUTIONS',
          },
        }}
      />

      {/* 1. Distinctive Service Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <RevealBlock>
            <Link
              to="/services"
              className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-[#5BC0DE] transition-colors hover:text-[#F4D6B0]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Services</span>
            </Link>

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
                  <span>Service {service.number}</span>
                </div>

                <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4D6B0] sm:text-5xl lg:text-[3.5rem]">
                  {service.title}
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F4D6B0]/80 sm:text-lg">
                  {service.summary}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <MagneticButton
                    to={`/contact?service=${encodeURIComponent(inquiryServiceParam)}`}
                    variant="primary"
                    size="lg"
                  >
                    Discuss Your Project
                  </MagneticButton>
                  <MagneticButton to="/portfolio" variant="secondary" size="lg">
                    See Selected Work
                  </MagneticButton>
                </div>
              </div>

              <div className="lg:col-span-5">
                <SpotlightCard className="p-5 sm:p-6">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5BC0DE]">
                    <span>{service.shortTitle}</span>
                    <span className="text-[#D97706]">{service.number}</span>
                  </div>
                  <ServiceVisual type={service.visualType} />
                  <p className="mt-4 text-xs leading-relaxed text-[#F4D6B0]/80">{service.tagline}</p>
                </SpotlightCard>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 2. Clear Explanation of the Service */}
      <section className="relative border-t border-[#3A506B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading label="OVERVIEW" title="Built Around Real Operational Needs." />
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#F4D6B0]/80 sm:text-lg lg:col-span-8">
              {service.overview.map((paragraph) => (
                <RevealBlock key={paragraph}>
                  <p>{paragraph}</p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Capabilities & Deliverables */}
      <section className="relative border-y border-[#3A506B] bg-[#1C2541]/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <RevealBlock>
              <SpotlightCard className="h-full p-7 sm:p-9">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
                  Capabilities
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-[#F4D6B0]">
                  What This Practice Covers
                </h2>
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 rounded-xl border border-[#3A506B] bg-[#0B132B] p-3.5 text-sm text-[#F4D6B0]/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5BC0DE]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <SpotlightCard className="h-full p-7 sm:p-9">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D97706]">
                  Deliverables
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-[#F4D6B0]">
                  Typical Engagement Outputs
                </h2>
                <ul className="mt-6 space-y-3">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-3 border-b border-[#3A506B] pb-3 text-sm text-[#F4D6B0]/85 last:border-b-0 last:pb-0"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]"
                        aria-hidden="true"
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 4. Problems Addressed & 5. Relevant Business Use Cases */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                label="CHALLENGES WE SOLVE"
                title="Problems This Service Addresses."
              />
              <ul className="mt-8 space-y-4">
                {service.problemsSolved.map((problem, idx) => (
                  <RevealBlock key={problem} delay={idx * 0.04}>
                    <li className="flex items-start gap-3.5 rounded-xl border border-[#3A506B] bg-[#1C2541] p-4 text-sm leading-relaxed text-[#F4D6B0]/90">
                      <span className="font-mono text-xs text-[#5BC0DE]">0{idx + 1}</span>
                      <span>{problem}</span>
                    </li>
                  </RevealBlock>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                label="APPLICATIONS"
                title="Relevant Business Use Cases."
              />
              <div className="mt-8 space-y-4">
                {service.useCases.map((uc, idx) => (
                  <RevealBlock key={uc.title} delay={idx * 0.06}>
                    <SpotlightCard className="p-6 sm:p-7">
                      <h3 className="font-display text-lg font-semibold text-[#F4D6B0] sm:text-xl">
                        {uc.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4D6B0]/80 sm:text-base">
                        {uc.description}
                      </p>
                    </SpotlightCard>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Approach */}
      <section className="relative border-y border-[#3A506B] bg-[#1C2541]/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="OUR APPROACH"
            title={`How We Deliver ${service.shortTitle}.`}
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.approachHighlights.map((item, idx) => (
              <RevealBlock key={item.phase} delay={idx * 0.05}>
                <SpotlightCard className="h-full p-6">
                  <span className="font-mono text-xs font-medium text-[#D97706]">{item.phase}</span>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4D6B0]/90">{item.detail}</p>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Related Services & 8. Frequently Asked Questions */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading label="FAQ" title="Common Questions." />

              <div className="mt-8 space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-[#3A506B] bg-[#1C2541] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-medium text-[#F4D6B0] transition-colors hover:text-[#5BC0DE] sm:text-base cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#5BC0DE] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#3A506B] px-6 py-4 text-sm leading-relaxed text-[#F4D6B0]/80">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <SectionHeading label="RELATED SERVICES" title="Complementary Capabilities." />

              <div className="mt-8 space-y-4">
                {relatedServices.map((rel) => (
                  <Link key={rel.slug} to={rel.path} className="block group">
                    <SpotlightCard className="p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#5BC0DE]">{rel.number}</span>
                        <ArrowRight
                          className="h-4 w-4 text-[#D97706] transition-all group-hover:translate-x-1 group-hover:text-[#5BC0DE]"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#F4D6B0]">
                        {rel.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F4D6B0]/80">{rel.tagline}</p>
                    </SpotlightCard>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Project Inquiry CTA */}
      <FinalCTA
        headline={`Planning a ${service.shortTitle} Initiative?`}
        supportingText="Share your goals, technical context, or operational challenge and we will help outline a practical path forward."
        primaryLabel="Send Project Inquiry"
        primaryTo={`/contact?service=${encodeURIComponent(inquiryServiceParam)}`}
        secondaryLabel="Explore All Services"
        secondaryTo="/services"
      />
    </>
  );
}
