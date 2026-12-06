import { CheckCircle2 } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { RevealBlock, SpotlightCard } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';
import { ServiceVisual } from '@/components/ServiceVisuals';
import { FinalCTA } from '@/components/FinalCTA';
import { servicesData } from '@/data/services';

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services"
        description="Explore NORAM DIGITAL SOLUTIONS services across software development, web design & development, AI automation, cybersecurity, cloud solutions, and branding."
        path="/services"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>Capabilities &amp; Services</span>
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4D6B0] sm:text-6xl">
              Technology Solutions. Designed Around Your Ambition.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F4D6B0]/80 sm:text-lg">
              Six focused practices uniting software engineering, thoughtful design, artificial
              intelligence, security, cloud infrastructure, and brand identity.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Services Architecture List */}
      <section className="relative py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-5 sm:px-8">
          {servicesData.map((service, idx) => (
            <RevealBlock key={service.slug} delay={idx * 0.04}>
              <SpotlightCard className="p-6 sm:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#D97706]">
                          {service.number}
                        </span>
                        <span className="h-px w-8 bg-[#3A506B]" aria-hidden="true" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5BC0DE]">
                          {service.shortTitle}
                        </span>
                      </div>

                      <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#F4D6B0] sm:text-3xl">
                        {service.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#F4D6B0]/80 sm:text-base">
                        {service.overview[0]}
                      </p>
                    </div>

                    <div className="mt-6">
                      <ServiceVisual type={service.visualType} />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between lg:col-span-7">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5BC0DE]">
                          Core Capabilities
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {service.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2.5 text-sm text-[#F4D6B0]/90">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#5BC0DE]"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5BC0DE]">
                          Challenges Addressed
                        </h3>
                        <ul className="mt-4 space-y-2.5">
                          {service.problemsSolved.map((problem) => (
                            <li key={problem} className="flex items-start gap-2.5 text-sm text-[#F4D6B0]/80">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D97706]"
                                aria-hidden="true"
                              />
                              <span>{problem}</span>
                            </li>
                          ))}
                        </ul>

                        <h3 className="mt-7 font-mono text-[11px] uppercase tracking-[0.2em] text-[#5BC0DE]">
                          Typical Use Cases
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {service.useCases.map((uc) => (
                            <span
                              key={uc.title}
                              className="rounded-lg border border-[#3A506B] bg-[#0B132B] px-2.5 py-1 text-xs text-[#F4D6B0]/90"
                            >
                              {uc.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#3A506B] pt-6">
                      <MagneticButton to={service.path} variant="primary" size="md">
                        Explore {service.shortTitle}
                      </MagneticButton>
                      <MagneticButton
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="secondary"
                        size="md"
                      >
                        Inquire About This Service
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </RevealBlock>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
