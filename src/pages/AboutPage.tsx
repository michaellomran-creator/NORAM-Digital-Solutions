import { SeoHead } from '@/components/SeoHead';
import { RevealBlock, SectionHeading, SpotlightCard } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';
import { FinalCTA } from '@/components/FinalCTA';

const coreValues = [
  {
    index: '01',
    title: 'Innovation',
    description:
      'Exploring modern architectures and practical emerging technologies to solve complex operational problems intelligently.',
  },
  {
    index: '02',
    title: 'Integrity',
    description:
      'Communicating honestly about scope, technical trade-offs, security realities, and capabilities without inflated claims.',
  },
  {
    index: '03',
    title: 'Quality',
    description:
      'Applying disciplined engineering, thoughtful interface craft, and thorough verification before work reaches production.',
  },
  {
    index: '04',
    title: 'Collaboration',
    description:
      'Working closely alongside your team with transparent milestones, clear documentation, and responsive communication.',
  },
  {
    index: '05',
    title: 'Customer Focus',
    description:
      'Designing every workflow, interface, and system around the real people and organizations who rely on it daily.',
  },
  {
    index: '06',
    title: 'Continuous Improvement',
    description:
      'Refining tools, practices, and systems iteratively as organizations evolve and new operational needs emerge.',
  },
  {
    index: '07',
    title: 'Responsibility',
    description:
      'Building secure, maintainable, accessible digital solutions with long-term operational stewardship in mind.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About NORAM"
        description="Learn about NORAM DIGITAL SOLUTIONS—our mission, vision, values, and commitment to purposeful software engineering and digital design."
        path="/about"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 sm:pb-24 sm:pt-44">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
              <span>About NORAM</span>
            </div>

            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4D6B0] sm:text-6xl">
              Technology With Purpose. Solutions With Impact.
            </h1>
          </RevealBlock>
        </div>
      </section>

      {/* Introduction */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <RevealBlock className="space-y-6 text-base leading-relaxed text-[#F4D6B0]/80 sm:text-lg">
                <p className="text-xl font-medium leading-relaxed text-[#F4D6B0] sm:text-2xl">
                  NORAM DIGITAL SOLUTIONS brings together software development, digital design,
                  modern technologies, and strategic thinking to help organizations navigate an
                  increasingly digital world.
                </p>
                <p>
                  We believe technology should serve a purpose. It should solve problems, simplify
                  processes, improve experiences, and create opportunities.
                </p>
                <p>
                  Our work begins with understanding the people and organizations behind every
                  project. From there, we combine thoughtful planning, creative design, and reliable
                  engineering to deliver solutions shaped around real needs.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.14} className="mt-9 flex flex-wrap gap-4">
                <MagneticButton to="/services" variant="primary" size="md">
                  Explore Our Services
                </MagneticButton>
                <MagneticButton to="/contact" variant="secondary" size="md">
                  Start a Conversation
                </MagneticButton>
              </RevealBlock>
            </div>

            {/* Guiding Pillars Visual */}
            <div className="lg:col-span-5">
              <RevealBlock delay={0.1}>
                <SpotlightCard className="p-7 sm:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D97706]">
                    Operating Philosophy
                  </span>
                  <div className="mt-6 space-y-5">
                    {[
                      {
                        label: 'Problem First',
                        text: 'Clarifying operational bottlenecks before choosing tools or writing code.',
                      },
                      {
                        label: 'Design & Engineering Together',
                        text: 'Treating usability, visual clarity, and technical reliability as a unified discipline.',
                      },
                      {
                        label: 'Built to Endure',
                        text: 'Modular architectures designed so organizations can adapt and grow with confidence.',
                      },
                    ].map((pillar) => (
                      <div
                        key={pillar.label}
                        className="rounded-xl border border-[#3A506B] bg-[#0B132B] p-4"
                      >
                        <div className="font-display text-sm font-semibold text-[#F4D6B0]">
                          {pillar.label}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#F4D6B0]/80">
                          {pillar.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="relative border-y border-[#3A506B] bg-[#1C2541]/45 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <RevealBlock>
              <SpotlightCard className="h-full p-8 sm:p-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5BC0DE]">
                  Our Mission
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#F4D6B0] sm:text-3xl">
                  To create meaningful digital solutions through technology, creativity, and
                  thoughtful engineering.
                </h2>
              </SpotlightCard>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <SpotlightCard className="h-full p-8 sm:p-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#D97706]">
                  Our Vision
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-[#F4D6B0] sm:text-3xl">
                  To become a trusted technology partner recognized for building innovative,
                  dependable, and impactful digital solutions.
                </h2>
              </SpotlightCard>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="CORE VALUES"
            title="Principles That Guide Every Engagement."
            subtitle="Seven commitments shaping how we design, engineer, and collaborate."
          />

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, idx) => (
              <RevealBlock key={value.title} delay={idx * 0.04}>
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <span className="font-mono text-xs text-[#5BC0DE]">{value.index}</span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F4D6B0]">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#F4D6B0]/80">
                    {value.description}
                  </p>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
