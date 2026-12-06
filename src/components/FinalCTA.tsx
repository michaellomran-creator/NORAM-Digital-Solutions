import { RevealBlock } from './MotionPrimitives';
import { MagneticButton } from './MagneticButton';

interface FinalCTAProps {
  headline?: string;
  supportingText?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function FinalCTA({
  headline = "Have an Idea? Let's Build Something Meaningful.",
  supportingText = "Whether you're planning a new digital product, improving an existing system, or exploring how technology can help your organization, we'd love to hear what you're working on.",
  primaryLabel = 'Start a Conversation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Our Services',
  secondaryTo = '/services',
}: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealBlock>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0D14] px-6 py-16 sm:px-14 sm:py-22 lg:px-20">
            {/* Ambient geometric grid & controlled radial illumination */}
            <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#4F8CFF]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-[#78E2D0]/10 blur-3xl"
            />

            <div className="relative z-10 max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#78A9FF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#78E2D0]" aria-hidden="true" />
                <span>Next Step</span>
              </div>

              <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F6FA] sm:text-5xl">
                {headline}
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9AA3B5] sm:text-lg">
                {supportingText}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton to={primaryTo} variant="primary" size="lg">
                  {primaryLabel}
                </MagneticButton>
                <MagneticButton to={secondaryTo} variant="secondary" size="lg">
                  {secondaryLabel}
                </MagneticButton>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
