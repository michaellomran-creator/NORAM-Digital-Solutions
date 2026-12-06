import type { ProjectItem } from '@/data/projects';

interface ProjectMockupProps {
  project: ProjectItem;
}

export function ProjectMockup({ project }: ProjectMockupProps) {
  if (project.imageUrl) {
    return (
      <img
        src={project.imageUrl}
        alt={project.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    );
  }

  if (project.previewVariant === 'attendance-saas') {
    return (
      <div
        aria-label={`${project.title} architectural interface preview`}
        className="relative flex h-full w-full flex-col justify-between bg-[#0B132B] p-5 sm:p-7"
      >
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-44 w-44 rounded-full bg-[#5BC0DE]/12 blur-3xl"
        />

        {/* Top application bar */}
        <div className="relative z-10 flex items-center justify-between rounded-xl border border-[#3A506B] bg-[#1C2541] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
            <span className="font-mono text-[11px] font-medium tracking-wider text-[#F4D6B0]">
              NORAM // WORKFORCE SUITE
            </span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="rounded-md border border-[#3A506B] bg-[#0B132B] px-2 py-0.5 font-mono text-[10px] text-[#F4D6B0]/80">
              MULTI-ORG
            </span>
            <span className="rounded-md border border-[#5BC0DE] bg-[#0B132B] px-2 py-0.5 font-mono text-[10px] text-[#5BC0DE]">
              RBAC
            </span>
          </div>
        </div>

        {/* Representational dashboard layout */}
        <div className="relative z-10 my-4 grid grid-cols-12 gap-3">
          <div className="col-span-4 hidden rounded-xl border border-[#3A506B] bg-[#1C2541] p-3 sm:block">
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#5BC0DE]">
              Modules
            </div>
            <div className="mt-3 space-y-2">
              {['Organizations', 'Attendance Logs', 'Shift Schedules', 'Leave Records', 'Admin Controls'].map(
                (label, idx) => (
                  <div
                    key={label}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] ${
                      idx === 1
                        ? 'border border-[#5BC0DE] bg-[#0B132B] text-[#F4D6B0]'
                        : 'text-[#F4D6B0]/70'
                    }`}
                  >
                    {label}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="col-span-12 space-y-3 sm:col-span-8">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'ORG WORKSPACES', tone: 'bg-[#5BC0DE]' },
                { label: 'CHECK-IN SYNC', tone: 'bg-[#D97706]' },
                { label: 'AUDIT LOGS', tone: 'bg-[#F4D6B0]' },
              ].map((block) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-[#3A506B] bg-[#1C2541] p-3"
                >
                  <div className="font-mono text-[8px] tracking-wider text-[#F4D6B0]/70">
                    {block.label}
                  </div>
                  <div className={`mt-2.5 h-1.5 w-10 rounded-full ${block.tone}`} />
                  <div className="mt-1.5 h-1.5 w-16 rounded-full bg-[#3A506B]" />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-[#3A506B] bg-[#1C2541] p-3.5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-[#F4D6B0]/80">
                  Structured Workforce Directory
                </span>
                <span className="h-2 w-12 rounded-full bg-[#5BC0DE]" />
              </div>
              <div className="space-y-2">
                {[0, 1, 2].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-lg border border-[#3A506B] bg-[#0B132B] px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-5 w-5 rounded-full bg-[#3A506B]" />
                      <div className="space-y-1">
                        <div className="h-1.5 w-20 rounded bg-[#F4D6B0]/60" />
                        <div className="h-1.5 w-12 rounded bg-[#3A506B]" />
                      </div>
                    </div>
                    <div className="h-4 w-14 rounded-full border border-[#5BC0DE] bg-[#1C2541]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#5BC0DE]">
          <span>INTERFACE ARCHITECTURE PREVIEW</span>
          <span>SAAS PLATFORM</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-label={`${project.title} web experience preview`}
      className="relative flex h-full w-full flex-col justify-between bg-[#0B132B] p-5 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-0 h-48 w-48 rounded-full bg-[#D97706]/10 blur-3xl"
      />

      {/* Browser window */}
      <div className="relative z-10 flex flex-1 flex-col overflow-hidden rounded-xl border border-[#3A506B] bg-[#1C2541] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#3A506B] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#3A506B]" />
            <span className="h-2 w-2 rounded-full bg-[#3A506B]" />
            <span className="h-2 w-2 rounded-full bg-[#5BC0DE]" />
          </div>
          <div className="rounded-full border border-[#3A506B] bg-[#0B132B] px-4 py-0.5 font-mono text-[9px] text-[#F4D6B0]/80">
            hospitality-experience
          </div>
          <div className="h-2 w-8 rounded-full bg-[#3A506B]" />
        </div>

        <div className="grid flex-1 grid-cols-12 gap-4 p-4 sm:p-5">
          <div className="col-span-12 flex flex-col justify-between sm:col-span-7">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#5BC0DE]">
                Suites &amp; Hospitality
              </span>
              <div className="mt-2 font-display text-lg font-semibold leading-tight text-[#F4D6B0] sm:text-xl">
                Refined Digital Presence for Modern Properties
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-[#3A506B]" />
                <div className="h-1.5 w-5/6 rounded bg-[#3A506B]" />
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="rounded-full bg-[#D97706] px-3 py-1 text-[10px] font-semibold text-[#0B132B]">
                Explore Suites
              </div>
              <div className="rounded-full border border-[#3A506B] bg-[#0B132B] px-3 py-1 text-[10px] text-[#F4D6B0]">
                Guest Services
              </div>
            </div>
          </div>

          <div className="col-span-12 flex flex-col gap-2.5 sm:col-span-5">
            <div className="flex-1 rounded-lg border border-[#3A506B] bg-[#0B132B] p-3 flex flex-col justify-end">
              <span className="font-mono text-[8px] tracking-widest text-[#5BC0DE]">
                RESPONSIVE SHOWCASE
              </span>
              <div className="mt-1 h-1.5 w-20 rounded bg-[#F4D6B0]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-10 rounded-lg border border-[#3A506B] bg-[#0B132B] p-2">
                <div className="h-1.5 w-10 rounded bg-[#F4D6B0]/60" />
              </div>
              <div className="h-10 rounded-lg border border-[#3A506B] bg-[#0B132B] p-2">
                <div className="h-1.5 w-8 rounded bg-[#D97706]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3 flex items-center justify-between font-mono text-[10px] text-[#5BC0DE]">
        <span>EDITORIAL WEB ARCHITECTURE</span>
        <span>HOSPITALITY</span>
      </div>
    </div>
  );
}
