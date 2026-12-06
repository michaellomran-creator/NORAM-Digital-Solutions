import type { ServiceDetail } from '@/data/services';

interface ServiceVisualProps {
  type: ServiceDetail['visualType'];
  compact?: boolean;
}

export function ServiceVisual({ type, compact = false }: ServiceVisualProps) {
  const heightClass = compact ? 'h-32' : 'h-48 sm:h-56';

  switch (type) {
    case 'software':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3A506B] bg-[#0B132B] p-4`}
        >
          <div className="bg-architectural-grid absolute inset-0 opacity-60" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#5BC0DE]" />
                <span className="font-mono text-[10px] text-[#F4D6B0]/80">CORE_MODULE</span>
              </div>
              <span className="rounded border border-[#D97706] bg-[#D97706]/15 px-2 py-0.5 font-mono text-[9px] text-[#F4D6B0]">
                API v2
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[#3A506B] bg-[#1C2541] p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="h-1.5 w-8 rounded bg-[#5BC0DE]" />
                <div className="mt-2 h-1.5 w-full rounded bg-[#3A506B]" />
                <div className="mt-1 h-1.5 w-2/3 rounded bg-[#3A506B]" />
              </div>
              <div className="rounded-lg border border-[#5BC0DE] bg-[#1C2541] p-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="h-1.5 w-10 rounded bg-[#D97706]" />
                <div className="mt-2 h-1.5 w-full rounded bg-[#F4D6B0]/30" />
                <div className="mt-1 h-1.5 w-4/5 rounded bg-[#3A506B]" />
              </div>
              <div className="rounded-lg border border-[#3A506B] bg-[#1C2541] p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="h-1.5 w-6 rounded bg-[#F4D6B0]/60" />
                <div className="mt-2 h-1.5 w-full rounded bg-[#3A506B]" />
                <div className="mt-1 h-1.5 w-3/4 rounded bg-[#3A506B]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'web':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3A506B] bg-[#0B132B] p-4`}
        >
          <div className="relative flex h-full flex-col rounded-lg border border-[#3A506B] bg-[#1C2541] overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#3A506B] px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#3A506B]" />
                <span className="h-2 w-2 rounded-full bg-[#3A506B]" />
                <span className="h-2 w-2 rounded-full bg-[#5BC0DE]" />
              </div>
              <div className="h-2 w-28 rounded-full bg-[#0B132B]" />
              <div className="h-2 w-6 rounded-full bg-[#D97706]" />
            </div>
            <div className="grid flex-1 grid-cols-12 gap-3 p-3">
              <div className="col-span-7 flex flex-col justify-center gap-2">
                <div className="h-2.5 w-4/5 rounded bg-[#F4D6B0]" />
                <div className="h-2 w-full rounded bg-[#3A506B]" />
                <div className="h-2 w-3/4 rounded bg-[#3A506B]" />
                <div className="mt-1 h-4 w-16 rounded-full bg-[#D97706] transition-all duration-300 group-hover:w-20" />
              </div>
              <div className="col-span-5 rounded-lg border border-[#3A506B] bg-[#0B132B]" />
            </div>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3A506B] bg-[#0B132B] p-4`}
        >
          <svg viewBox="0 0 320 140" className="h-full w-full" fill="none">
            <line x1="56" y1="36" x2="156" y2="70" stroke="#5BC0DE" strokeOpacity="0.6" strokeWidth="1.5" />
            <line x1="56" y1="104" x2="156" y2="70" stroke="#5BC0DE" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="156" y1="70" x2="262" y2="38" stroke="#D97706" strokeOpacity="0.7" strokeWidth="1.5" />
            <line x1="156" y1="70" x2="262" y2="104" stroke="#5BC0DE" strokeOpacity="0.6" strokeWidth="1.5" />
            <line x1="56" y1="36" x2="262" y2="38" stroke="#3A506B" strokeDasharray="4 4" />
            <line x1="56" y1="104" x2="262" y2="104" stroke="#3A506B" strokeDasharray="4 4" />

            <circle cx="56" cy="36" r="10" fill="#1C2541" stroke="#5BC0DE" strokeWidth="1.5" />
            <circle cx="56" cy="104" r="10" fill="#1C2541" stroke="#5BC0DE" strokeWidth="1.5" />
            <circle cx="156" cy="70" r="18" fill="#1C2541" stroke="#D97706" strokeWidth="1.8" />
            <circle cx="156" cy="70" r="6" fill="#F4D6B0" />
            <circle cx="262" cy="38" r="10" fill="#1C2541" stroke="#D97706" strokeWidth="1.5" />
            <circle cx="262" cy="104" r="10" fill="#1C2541" stroke="#5BC0DE" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'security':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3A506B] bg-[#0B132B] p-4 flex items-center justify-center`}
        >
          <div className="relative flex items-center justify-center">
            <div className="h-24 w-24 rounded-full border border-[#3A506B] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
              <div className="h-16 w-16 rounded-full border border-[#5BC0DE] flex items-center justify-center bg-[#1C2541]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#5BC0DE" strokeWidth="1.75">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" stroke="#F4D6B0" />
                </svg>
              </div>
            </div>
            <span className="absolute -right-12 top-2 rounded border border-[#3A506B] bg-[#1C2541] px-2 py-0.5 font-mono text-[9px] text-[#F4D6B0]">
              TLS 1.3
            </span>
            <span className="absolute -left-14 bottom-2 rounded border border-[#5BC0DE] bg-[#1C2541] px-2 py-0.5 font-mono text-[9px] text-[#5BC0DE]">
              RBAC
            </span>
          </div>
        </div>
      );

    case 'cloud':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3A506B] bg-[#0B132B] p-4`}
        >
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="rounded-md border border-[#5BC0DE] bg-[#1C2541] px-2.5 py-1 font-mono text-[10px] text-[#5BC0DE]">
                EDGE_LAYER
              </div>
              <div className="h-px flex-1 mx-3 bg-[#3A506B]" />
              <div className="rounded-md border border-[#D97706] bg-[#1C2541] px-2.5 py-1 font-mono text-[10px] text-[#F4D6B0]">
                CI / CD
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-[#3A506B] bg-[#1C2541] p-2.5">
                <div className="font-mono text-[9px] text-[#F4D6B0]/75">CLUSTER_A</div>
                <div className="mt-2 flex gap-1.5">
                  <span className="h-2 flex-1 rounded bg-[#5BC0DE]" />
                  <span className="h-2 flex-1 rounded bg-[#3A506B]" />
                </div>
              </div>
              <div className="rounded-lg border border-[#3A506B] bg-[#1C2541] p-2.5">
                <div className="font-mono text-[9px] text-[#F4D6B0]/75">STORAGE_SYNC</div>
                <div className="mt-2 flex gap-1.5">
                  <span className="h-2 flex-1 rounded bg-[#D97706]" />
                  <span className="h-2 flex-1 rounded bg-[#3A506B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'branding':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#3A506B] bg-[#0B132B] p-4`}
        >
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[#3A506B] bg-[#1C2541] p-3">
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#5BC0DE]">Aa Bb Cc</span>
              <div>
                <div className="font-display text-lg font-bold leading-none text-[#F4D6B0]">Identity</div>
                <div className="mt-1 font-mono text-[9px] text-[#F4D6B0]/70">GRID / TYPE / VOICE</div>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-[#3A506B] bg-[#5BC0DE] transition-transform duration-300 group-hover:scale-[1.03]" />
              <div className="flex flex-1 gap-2">
                <div className="flex-1 rounded-lg border border-[#3A506B] bg-[#F4D6B0]" />
                <div className="flex-1 rounded-lg border border-[#3A506B] bg-[#D97706]" />
              </div>
            </div>
          </div>
        </div>
      );
  }
}
