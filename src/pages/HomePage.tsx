import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
  Cpu,
} from 'lucide-react';
import { SeoHead } from '@/components/SeoHead';
import { HeroCanvas } from '@/components/HeroCanvas';
import { MagneticButton } from '@/components/MagneticButton';
import { RevealBlock, SectionHeading, SpotlightCard } from '@/components/MotionPrimitives';
import { ServiceVisual } from '@/components/ServiceVisuals';
import { ProjectMockup } from '@/components/ProjectMockup';
import { FinalCTA } from '@/components/FinalCTA';
import { servicesData } from '@/data/services';
import { industriesData } from '@/data/industries';
import { projectsData, projectCategories, type ProjectCategory } from '@/data/projects';
import { technologyCategories } from '@/data/technologies';
import { verifiedTestimonials } from '@/data/testimonials';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const approachStages = [
  {
    step: '01',
    title: 'Discover',
    summary:
      'We begin by understanding your organization, objectives, challenges, and requirements.',
    detail: 'Stakeholder alignment, workflow mapping, and technical feasibility clarity.',
  },
  {
    step: '02',
    title: 'Strategize & Design',
    summary:
      'We define the right approach, develop the solution concept, and plan the user experience and technical architecture.',
    detail: 'Information architecture, interface systems, data modeling, and stack selection.',
  },
  {
    step: '03',
    title: 'Develop & Implement',
    summary:
      'We turn the plan into a working solution through thoughtful design, engineering, testing, and refinement.',
    detail: 'Iterative engineering, accessibility validation, security checks, and QA.',
  },
  {
    step: '04',
    title: 'Launch & Support',
    summary:
      'We help bring the solution into operation and provide ongoing support and improvements according to the agreed scope.',
    detail: 'Controlled deployment, documentation handover, and continuous refinement.',
  },
];

const whyNoramPrinciples = [
  {
    icon: Compass,
    title: 'Solutions Built Around Your Needs',
    description:
      'We focus on understanding your actual requirements before recommending or developing a solution.',
  },
  {
    icon: Cpu,
    title: 'Technology With Purpose',
    description:
      'We select technologies based on their suitability, reliability, and ability to solve the problem.',
  },
  {
    icon: Sparkles,
    title: 'Design That Puts People First',
    description:
      'We believe digital solutions should be intuitive, accessible, and easy to use.',
  },
  {
    icon: Layers,
    title: 'Built With Scalability in Mind',
    description:
      'We consider future needs when designing systems and digital infrastructure.',
  },
  {
    icon: ShieldCheck,
    title: 'Security and Reliability',
    description:
      'We take security, maintainability, and dependable engineering seriously.',
  },
  {
    icon: Users,
    title: 'A Collaborative Process',
    description:
      'We value clear communication, thoughtful planning, and collaboration throughout each project.',
  },
];

export function HomePage() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedIndustryId, setSelectedIndustryId] = useState(industriesData[0].id);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('All');
  const [techFilter, setTechFilter] = useState<string>('all');
  const [activeApproachIndex, setActiveApproachIndex] = useState(0);

  const approachSectionRef = useRef<HTMLElement | null>(null);
  const approachProgressRef = useRef<HTMLDivElement | null>(null);

  const selectedIndustry =
    industriesData.find((ind) => ind.id === selectedIndustryId) || industriesData[0];

  const filteredProjects =
    projectFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === projectFilter);

  const visibleTechCategories =
    techFilter === 'all'
      ? technologyCategories
      : technologyCategories.filter((cat) => cat.id === techFilter);

  // GSAP ScrollTrigger timeline progression for Our Approach section
  useEffect(() => {
    if (prefersReducedMotion || !approachSectionRef.current) return;

    const ctx = gsap.context(() => {
      if (approachProgressRef.current) {
        gsap.fromTo(
          approachProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: approachSectionRef.current,
              start: 'top 60%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          }
        );
      }

      const stageNodes = gsap.utils.toArray<HTMLElement>('.approach-stage-card');
      stageNodes.forEach((node, index) => {
        ScrollTrigger.create({
          trigger: node,
          start: 'top 58%',
          end: 'bottom 45%',
          onEnter: () => setActiveApproachIndex(index),
          onEnterBack: () => setActiveApproachIndex(index),
        });
      });
    }, approachSectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <>
      <SeoHead
        title="NORAM DIGITAL SOLUTIONS | Building Intelligent Digital Solutions for Modern Businesses"
        description="NORAM DIGITAL SOLUTIONS designs, develops, and delivers intelligent digital experiences, custom software, AI-powered automation, cybersecurity, cloud solutions, and branding."
        path="/"
      />

      {/* SECTION 1: HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24">
        <div aria-hidden="true" className="bg-radial-atmosphere pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75" />

        <HeroCanvas />

        {/* Subtle legibility gradient over left canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06070A] via-[#06070A]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#06070A] to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#78E2D0]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#CBD5E1]">
                NORAM DIGITAL SOLUTIONS
              </span>
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-[#F4F6FA] sm:text-6xl lg:text-[4.25rem]"
            >
              Technology That Moves Your Business{' '}
              <span className="bg-gradient-to-r from-[#F4F6FA] via-[#78A9FF] to-[#78E2D0] bg-clip-text text-transparent">
                Forward.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#9AA3B5] sm:text-lg lg:text-[1.15rem]"
            >
              From intelligent software and modern websites to AI-powered automation and
              cybersecurity, we transform business challenges into purposeful digital solutions.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton to="/services" variant="primary" size="lg">
                Explore Our Services
              </MagneticButton>
              <MagneticButton to="/contact" variant="secondary" size="lg">
                Let&apos;s Discuss Your Project
              </MagneticButton>
            </motion.div>

            {/* Core Disciplines Strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/[0.08] pt-7 text-xs text-[#646D82]"
            >
              <span className="font-mono uppercase tracking-[0.2em] text-[#9AA3B5]">
                Core Capabilities
              </span>
              {['Software Engineering', 'Web Platforms', 'AI & Automation', 'Cybersecurity', 'Cloud & Strategy'].map(
                (cap) => (
                  <span key={cap} className="inline-flex items-center gap-2 text-[#9AA3B5]">
                    <span className="h-1 w-1 rounded-full bg-[#4F8CFF]" aria-hidden="true" />
                    {cap}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INTRODUCTION — WHO WE ARE */}
      <section className="relative py-24 sm:py-32">
        <div className="hairline-divider mb-20 sm:mb-24" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                label="WHO WE ARE"
                title="We Turn Complex Challenges Into Meaningful Digital Solutions."
              />

              <RevealBlock delay={0.1} className="mt-7 space-y-5 text-base leading-relaxed text-[#9AA3B5] sm:text-lg">
                <p>
                  Every organization has different challenges, ambitions, and opportunities.
                </p>
                <p>
                  At NORAM DIGITAL SOLUTIONS, we combine technology, creativity, and strategic
                  thinking to build digital solutions that address real business needs.
                </p>
                <p>
                  Whether developing a custom software platform, creating a powerful online
                  presence, automating workflows, or strengthening digital infrastructure, our focus
                  remains the same: building solutions that make a meaningful difference.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.18} className="mt-8">
                <MagneticButton to="/about" variant="ghost">
                  More About NORAM
                </MagneticButton>
              </RevealBlock>
            </div>

            {/* Interactive Triad Architecture Composition */}
            <div className="lg:col-span-5">
              <RevealBlock delay={0.12}>
                <SpotlightCard className="p-6 sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#78A9FF]">
                      NORAM Synthesis Model
                    </span>
                    <span className="font-mono text-[10px] text-[#78E2D0]">01 // ALIGNED</span>
                  </div>

                  <div className="relative my-8 flex flex-col items-center">
                    <svg viewBox="0 0 320 250" className="w-full max-w-[320px]" fill="none">
                      {/* Connecting Triangle Edges */}
                      <line
                        x1="160"
                        y1="38"
                        x2="58"
                        y2="202"
                        stroke="url(#gradTechBiz)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="160"
                        y1="38"
                        x2="262"
                        y2="202"
                        stroke="url(#gradTechCre)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="58"
                        y1="202"
                        x2="262"
                        y2="202"
                        stroke="rgba(255,255,255,0.18)"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />

                      {/* Center Nexus */}
                      <circle
                        cx="160"
                        cy="144"
                        r="34"
                        fill="#0C101B"
                        stroke="rgba(79,140,255,0.45)"
                        strokeWidth="1.5"
                      />
                      <circle cx="160" cy="144" r="14" fill="#4F8CFF" fillOpacity="0.2" />
                      <circle cx="160" cy="144" r="4.5" fill="#78E2D0" />

                      {/* Spokes to center */}
                      <line x1="160" y1="62" x2="160" y2="110" stroke="rgba(120,226,208,0.4)" />
                      <line x1="76" y1="190" x2="132" y2="160" stroke="rgba(79,140,255,0.4)" />
                      <line x1="244" y1="190" x2="188" y2="160" stroke="rgba(79,140,255,0.4)" />

                      <defs>
                        <linearGradient id="gradTechBiz" x1="160" y1="38" x2="58" y2="202" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#78E2D0" />
                          <stop offset="1" stopColor="#4F8CFF" />
                        </linearGradient>
                        <linearGradient id="gradTechCre" x1="160" y1="38" x2="262" y2="202" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#78E2D0" />
                          <stop offset="1" stopColor="#CBD5E1" />
                        </linearGradient>
                      </defs>

                      {/* Node 1: Technology */}
                      <g>
                        <rect x="102" y="14" width="116" height="36" rx="18" fill="#101524" stroke="#78E2D0" strokeOpacity="0.45" />
                        <text x="160" y="36" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          Technology
                        </text>
                      </g>

                      {/* Node 2: Creativity */}
                      <g>
                        <rect x="8" y="190" width="112" height="36" rx="18" fill="#101524" stroke="#4F8CFF" strokeOpacity="0.45" />
                        <text x="64" y="212" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          Creativity
                        </text>
                      </g>

                      {/* Node 3: Business */}
                      <g>
                        <rect x="200" y="190" width="112" height="36" rx="18" fill="#101524" stroke="rgba(255,255,255,0.22)" />
                        <text x="256" y="212" textAnchor="middle" fill="#F4F6FA" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          Business
                        </text>
                      </g>
                    </svg>
                  </div>

                  <p className="text-center text-xs leading-relaxed text-[#9AA3B5]">
                    Understanding the operational problem first ensures engineering and design serve
                    real organizational outcomes.
                  </p>
                </SpotlightCard>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES — WHAT WE DO */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              label="WHAT WE DO"
              title="Technology Solutions. Designed Around Your Ambition."
              subtitle="A comprehensive range of digital services to help organizations build, improve, secure, and scale their operations."
            />
            <RevealBlock delay={0.1} className="shrink-0">
              <MagneticButton to="/services" variant="secondary" size="md">
                View All Services
              </MagneticButton>
            </RevealBlock>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <RevealBlock key={service.slug} delay={index * 0.05}>
                <SpotlightCard className="flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#78A9FF]">
                      {service.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-[#78E2D0]" />
                  </div>

                  <div className="mt-4">
                    <ServiceVisual type={service.visualType} compact />
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug text-[#F4F6FA]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#9AA3B5]">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-1.5 border-t border-white/[0.07] pt-4 text-xs text-[#9AA3B5]">
                    {service.capabilities.slice(0, 4).map((cap) => (
                      <li key={cap} className="flex items-center gap-2">
                        <span className="h-1 w-1 rounded-full bg-[#4F8CFF]" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <Link
                      to={service.path}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F6FA] transition-colors hover:text-[#78A9FF]"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: INDUSTRIES WE SERVE */}
      <section className="relative bg-[#080A0F] py-24 sm:py-32 border-y border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              label="INDUSTRIES"
              title="Technology For Different Industries. Solutions For Different Challenges."
              subtitle="We recognize that every industry operates differently. Our solutions are designed around the needs, workflows, and opportunities of the organizations we serve."
            />
            <RevealBlock delay={0.1} className="shrink-0">
              <MagneticButton to="/industries" variant="secondary" size="md">
                Explore Industries
              </MagneticButton>
            </RevealBlock>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Interactive Industry Selector Matrix */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {industriesData.map((industry) => {
                  const active = industry.id === selectedIndustry.id;
                  return (
                    <button
                      key={industry.id}
                      type="button"
                      onClick={() => setSelectedIndustryId(industry.id)}
                      className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#4F8CFF]/60 bg-[#4F8CFF]/10 text-white shadow-[0_0_24px_-10px_rgba(79,140,255,0.45)]'
                          : 'border-white/[0.07] bg-[#0C0E15] text-[#9AA3B5] hover:border-white/18 hover:text-[#F4F6FA]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[11px] ${
                            active ? 'text-[#78E2D0]' : 'text-[#646D82]'
                          }`}
                        >
                          {industry.index}
                        </span>
                        <span className="text-sm font-medium">{industry.name}</span>
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          active
                            ? 'translate-x-0 text-[#78A9FF]'
                            : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Industry Context Panel */}
            <div className="lg:col-span-5">
              <div className="surface-card sticky top-28 rounded-2xl p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedIndustry.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#78E2D0]">
                        Industry // {selectedIndustry.index}
                      </span>
                      <Link
                        to={`/industries#${selectedIndustry.id}`}
                        className="inline-flex items-center gap-1 text-xs text-[#78A9FF] hover:text-white"
                      >
                        <span>Full Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold text-[#F4F6FA]">
                      {selectedIndustry.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#9AA3B5]">
                      {selectedIndustry.introduction}
                    </p>

                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#646D82]">
                        Challenges We Address
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {selectedIndustry.challenges.map((challenge) => (
                          <li key={challenge} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#4F8CFF]"
                              aria-hidden="true"
                            />
                            <span>{challenge}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#646D82]">
                        Relevant Services
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selectedIndustry.applicableServiceSlugs.map((slug) => {
                          const srv = servicesData.find((s) => s.slug === slug);
                          if (!srv) return null;
                          return (
                            <Link
                              key={slug}
                              to={srv.path}
                              className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-[#F4F6FA] transition-colors hover:border-[#4F8CFF]/50 hover:bg-[#4F8CFF]/10"
                            >
                              {srv.shortTitle}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR APPROACH — HOW WE WORK */}
      <section
        id="our-approach"
        ref={approachSectionRef}
        className="relative py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="HOW WE WORK"
            title="From First Conversation to Finished Solution."
            subtitle="A structured four-stage process built around clarity, collaborative engineering, and dependable delivery."
          />

          <div className="relative mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left stage summary indicator */}
            <div className="lg:col-span-4">
              <div className="surface-card sticky top-28 rounded-2xl p-6 sm:p-7">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#78A9FF]">
                  Active Stage
                </span>
                <div className="mt-3 font-display text-4xl font-bold text-[#78E2D0]">
                  {approachStages[activeApproachIndex].step}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F6FA]">
                  {approachStages[activeApproachIndex].title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA3B5]">
                  {approachStages[activeApproachIndex].detail}
                </p>

                <div className="mt-6 flex gap-2">
                  {approachStages.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      aria-label={`Highlight stage ${st.step}: ${st.title}`}
                      onClick={() => setActiveApproachIndex(idx)}
                      className={`h-1.5 flex-1 rounded-full transition-all cursor-pointer ${
                        idx <= activeApproachIndex ? 'bg-[#4F8CFF]' : 'bg-white/12'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Connected vertical timeline stages */}
            <div className="relative lg:col-span-8 lg:pl-8">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-4 top-4 hidden w-px bg-white/10 sm:block"
              >
                <div
                  ref={approachProgressRef}
                  className="h-full w-full origin-top bg-gradient-to-b from-[#4F8CFF] via-[#78E2D0] to-[#4F8CFF]"
                />
              </div>

              <div className="space-y-6">
                {approachStages.map((stage, idx) => {
                  const isCurrent = idx === activeApproachIndex;
                  return (
                    <RevealBlock key={stage.step} delay={idx * 0.06}>
                      <div
                        onMouseEnter={() => setActiveApproachIndex(idx)}
                        className={`approach-stage-card relative rounded-2xl border p-6 transition-all duration-300 sm:ml-10 sm:p-8 ${
                          isCurrent
                            ? 'border-[#4F8CFF]/45 bg-[#101421] shadow-[0_20px_45px_-25px_rgba(79,140,255,0.45)]'
                            : 'border-white/[0.08] bg-[#0B0D14]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[31px] top-9 hidden h-3 w-3 rounded-full border-2 transition-colors sm:block ${
                            isCurrent
                              ? 'border-[#78E2D0] bg-[#06070A]'
                              : 'border-white/25 bg-[#06070A]'
                          }`}
                        />

                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#78E2D0]">
                            {stage.step}
                          </span>
                          <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                          <h3 className="font-display text-xl font-semibold text-[#F4F6FA] sm:text-2xl">
                            {stage.title}
                          </h3>
                        </div>

                        <p className="mt-3 text-base leading-relaxed text-[#9AA3B5]">
                          {stage.summary}
                        </p>
                      </div>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED PROJECTS */}
      <section className="relative border-t border-white/[0.06] bg-[#080A0F] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              label="SELECTED WORK"
              title="Ideas Into Digital Experiences."
              subtitle="Explore selected digital projects that demonstrate our approach to design, engineering, and practical problem-solving."
            />

            {/* Category filter */}
            <RevealBlock delay={0.08} className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => {
                const active = projectFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProjectFilter(cat)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-[#4F8CFF]/60 bg-[#4F8CFF]/15 text-white'
                        : 'border-white/10 bg-white/[0.02] text-[#9AA3B5] hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </RevealBlock>
          </div>

          <div className="mt-14 space-y-8">
            {filteredProjects.map((project, idx) => (
              <RevealBlock key={project.id} delay={idx * 0.08}>
                <SpotlightCard className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`min-h-[300px] border-b border-white/[0.08] lg:col-span-7 lg:min-h-[380px] lg:border-b-0 ${
                        idx % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                      }`}
                    >
                      <ProjectMockup project={project} />
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[#4F8CFF]/30 bg-[#4F8CFF]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#78A9FF]">
                          {project.categoryLabel}
                        </span>

                        <h3 className="mt-5 font-display text-2xl font-semibold text-[#F4F6FA] sm:text-3xl">
                          {project.title}
                        </h3>

                        <p className="mt-3.5 text-sm leading-relaxed text-[#9AA3B5] sm:text-base">
                          {project.summary}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-2">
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

                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                        <Link
                          to={`/portfolio#${project.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#F4F6FA] transition-colors hover:text-[#78A9FF]"
                        >
                          <span>Explore Project Overview</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78E2D0] hover:underline"
                          >
                            <span>View Project</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock delay={0.14} className="mt-10 flex justify-center">
            <MagneticButton to="/portfolio" variant="secondary" size="md">
              View Full Portfolio
            </MagneticButton>
          </RevealBlock>
        </div>
      </section>

      {/* SECTION 7: WHY NORAM */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  label="WHY NORAM"
                  title="More Than Technology. A Thoughtful Approach to Solving Problems."
                />
                <RevealBlock delay={0.12}>
                  <p className="mt-5 text-base leading-relaxed text-[#9AA3B5]">
                    We treat engineering and design as disciplined problem-solving—prioritizing
                    long-term maintainability, clear communication, and systems tailored to your
                    organization.
                  </p>
                  <div className="mt-8">
                    <MagneticButton to="/contact" variant="primary" size="md">
                      Discuss Your Requirements
                    </MagneticButton>
                  </div>
                </RevealBlock>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {whyNoramPrinciples.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <RevealBlock key={item.title} delay={idx * 0.04}>
                      <div className="group flex items-start gap-5 py-7 transition-colors">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0D111B] text-[#78A9FF] transition-colors duration-300 group-hover:border-[#4F8CFF]/50 group-hover:text-[#78E2D0]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#F4F6FA] sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#9AA3B5] sm:text-base">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </RevealBlock>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: TECHNOLOGY AND EXPERTISE */}
      <section className="relative border-t border-white/[0.06] bg-[#080A0F] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              label="OUR TECHNOLOGY"
              title="The Right Tools. Thoughtfully Applied."
              subtitle="Modern, proven technologies selected for reliability, maintainability, and suitability to each problem."
            />

            <RevealBlock delay={0.08} className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTechFilter('all')}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  techFilter === 'all'
                    ? 'border-[#4F8CFF]/60 bg-[#4F8CFF]/15 text-white'
                    : 'border-white/10 bg-white/[0.02] text-[#9AA3B5] hover:text-white'
                }`}
              >
                All Categories
              </button>
              {technologyCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setTechFilter(cat.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    techFilter === cat.id
                      ? 'border-[#4F8CFF]/60 bg-[#4F8CFF]/15 text-white'
                      : 'border-white/10 bg-white/[0.02] text-[#9AA3B5] hover:text-white'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </RevealBlock>
          </div>

          <div className="mt-14 space-y-6">
            {visibleTechCategories.map((category) => (
              <RevealBlock key={category.id}>
                <div className="surface-card rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-2 border-b border-white/[0.07] pb-5 sm:flex-row sm:items-end">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F4F6FA] sm:text-xl">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#9AA3B5]">{category.description}</p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#646D82]">
                      {category.items.length} Technologies
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {category.items.map((tech) => (
                      <div
                        key={tech.name}
                        className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-[#0B0E16] p-3.5 transition-colors hover:border-[#4F8CFF]/40"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121726] font-mono text-[11px] font-semibold tracking-tight text-[#78A9FF] transition-colors group-hover:text-[#78E2D0]">
                          {tech.mark}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#F4F6FA]">{tech.name}</div>
                          <div className="truncate text-xs text-[#646D82]">{tech.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS (Rendered only when genuine verified testimonials exist) */}
      {verifiedTestimonials.length > 0 && (
        <section className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              label="CLIENT PERSPECTIVES"
              title="Built on Communication. Driven by Results."
            />
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {verifiedTestimonials.map((item) => (
                <SpotlightCard key={item.id} className="p-7">
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-6 border-t border-white/[0.08] pt-4">
                    <div className="text-sm font-semibold text-[#F4F6FA]">{item.authorName}</div>
                    <div className="text-xs text-[#9AA3B5]">
                      {item.authorRole}, {item.organization}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 10: FINAL CALL TO ACTION */}
      <FinalCTA />
    </>
  );
}
