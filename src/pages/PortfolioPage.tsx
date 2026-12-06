import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { RevealBlock, SpotlightCard } from '@/components/MotionPrimitives';
import { MagneticButton } from '@/components/MagneticButton';
import { ProjectMockup } from '@/components/ProjectMockup';
import { FinalCTA } from '@/components/FinalCTA';
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
} from '@/data/projects';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Portfolio"
        description="Explore selected software platforms and web experiences built by NORAM DIGITAL SOLUTIONS."
        path="/portfolio"
      />

      {/* Page Hero */}
      <section className="relative overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <RevealBlock>
            <div className="mb-5 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#78A9FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#78E2D0]" aria-hidden="true" />
              <span>Selected Work</span>
            </div>
            <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#F4F6FA] sm:text-6xl">
              Ideas Into Digital Experiences.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9AA3B5] sm:text-lg">
              Focused digital systems and web experiences engineered for clarity, usability, and
              dependable day-to-day operation.
            </p>
          </RevealBlock>

          {/* Category Filter */}
          <RevealBlock delay={0.08} className="mt-10 flex flex-wrap gap-2.5">
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[#4F8CFF]/60 bg-[#4F8CFF]/15 text-white'
                      : 'border-white/10 bg-[#0C0F17] text-[#9AA3B5] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </RevealBlock>
        </div>
      </section>

      {/* Projects Showcase */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-5 sm:px-8">
          {filteredProjects.map((project, idx) => (
            <RevealBlock key={project.id} delay={idx * 0.06}>
              <article id={project.slug} className="scroll-mt-28">
                <SpotlightCard className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="min-h-[320px] border-b border-white/[0.08] lg:col-span-6 lg:min-h-[460px] lg:border-b-0 lg:border-r">
                      <ProjectMockup project={project} />
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-6">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#78A9FF]">
                          {project.categoryLabel}
                        </span>

                        <h2 className="mt-5 font-display text-2xl font-semibold text-[#F4F6FA] sm:text-3xl">
                          {project.title}
                        </h2>

                        <p className="mt-4 text-sm leading-relaxed text-[#9AA3B5] sm:text-base">
                          {project.description}
                        </p>

                        <div className="mt-6">
                          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#646D82]">
                            Architectural Highlights
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {project.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-[#78E2D0]"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6">
                          <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#646D82]">
                            Technology Stack
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-6">
                        <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 text-xs text-[#9AA3B5]">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F8CFF]" aria-hidden="true" />
                          <span>{project.statusNote}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                          <MagneticButton to="/contact" variant="primary" size="md">
                            Discuss a Similar Project
                          </MagneticButton>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#78E2D0] hover:underline"
                            >
                              <span>Visit Live Project</span>
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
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
