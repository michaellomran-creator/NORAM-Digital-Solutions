import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { RevealBlock, SpotlightCard } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';
import { FinalCTA } from '@/components/FinalCTA';
import { industriesData } from '@/data/industries';
import { servicesData } from '@/data/services';

export function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries"
        description="Discover how NORAM DIGITAL SOLUTIONS applies software engineering, web platforms, AI automation, cybersecurity, and cloud solutions across 12 industries."
        path="/industries"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#78A9FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#78E2D0]" aria-hidden="true" />
              <span>Industries We Serve</span>
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4F6FA] sm:text-6xl">
              Technology For Different Industries. Solutions For Different Challenges.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9AA3B5] sm:text-lg">
              Every sector operates with distinct workflows, compliance expectations, and user
              needs. Explore how NORAM structures digital solutions around specific industry
              realities.
            </p>
          </RevealBlock>

          {/* Quick Jump Index */}
          <RevealBlock delay={0.1} className="mt-10 flex flex-wrap gap-2">
            {industriesData.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.id}`}
                className="rounded-full border border-white/10 bg-[#0B0E16] px-3.5 py-1.5 text-xs text-[#CBD5E1] transition-colors hover:border-[#4F8CFF]/50 hover:text-white"
              >
                <span className="mr-1.5 font-mono text-[10px] text-[#78A9FF]">{ind.index}</span>
                {ind.name}
              </a>
            ))}
          </RevealBlock>
        </div>
      </section>

      {/* Industries Detailed Grid */}
      <section className="relative py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-5 sm:px-8">
          {industriesData.map((industry, idx) => (
            <RevealBlock key={industry.id} delay={(idx % 3) * 0.04}>
              <article id={industry.id} className="scroll-mt-28">
                <SpotlightCard className="p-6 sm:p-9">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="flex flex-col justify-between lg:col-span-5">
                      <div>
                        <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#78E2D0]">
                          INDUSTRY // {industry.index}
                        </span>
                        <h2 className="mt-3 font-display text-2xl font-semibold text-[#F4F6FA] sm:text-3xl">
                          {industry.name}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-[#9AA3B5] sm:text-base">
                          {industry.introduction}
                        </p>
                      </div>

                      <div className="mt-6 pt-6 border-t border-white/[0.07]">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#646D82]">
                          Applicable NORAM Services
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {industry.applicableServiceSlugs.map((slug) => {
                            const srv = servicesData.find((s) => s.slug === slug);
                            if (!srv) return null;
                            return (
                              <Link
                                key={slug}
                                to={srv.path}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-[#F4F6FA] transition-colors hover:border-[#4F8CFF]/50 hover:bg-[#4F8CFF]/10"
                              >
                                <span>{srv.shortTitle}</span>
                                <ArrowRight className="h-3 w-3 text-[#78A9FF]" aria-hidden="true" />
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                      <div className="rounded-xl border border-white/[0.07] bg-[#090B11] p-5">
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78A9FF]">
                          Common Digital Challenges
                        </h3>
                        <ul className="mt-4 space-y-3">
                          {industry.challenges.map((ch) => (
                            <li key={ch} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                              <CheckCircle2
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]"
                                aria-hidden="true"
                              />
                              <span>{ch}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-white/[0.07] bg-[#090B11] p-5 flex flex-col justify-between">
                        <div>
                          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78E2D0]">
                            Technology Opportunities
                          </h3>
                          <ul className="mt-4 space-y-3">
                            {industry.opportunities.map((opp) => (
                              <li key={opp} className="flex items-start gap-2.5 text-sm text-[#9AA3B5]">
                                <Sparkles
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#78E2D0]"
                                  aria-hidden="true"
                                />
                                <span>{opp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/[0.06]">
                          <MagneticButton
                            to="/contact"
                            variant="secondary"
                            size="sm"
                            className="w-full justify-center"
                          >
                            Discuss a {industry.name} Project
                          </MagneticButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </article>
            </RevealBlock>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
