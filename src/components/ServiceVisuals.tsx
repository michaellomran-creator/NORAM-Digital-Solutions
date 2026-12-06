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
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A10] p-4`}
        >
          <div className="bg-architectural-grid absolute inset-0 opacity-60" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#4F8CFF]" />
                <span className="font-mono text-[10px] text-[#9AA3B5]">CORE_MODULE</span>
              </div>
              <span className="rounded border border-[#78E2D0]/30 bg-[#78E2D0]/10 px-2 py-0.5 font-mono text-[9px] text-[#78E2D0]">
                API v2
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-white/10 bg-[#0F131D] p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="h-1.5 w-8 rounded bg-[#4F8CFF]/70" />
                <div className="mt-2 h-1.5 w-full rounded bg-white/10" />
                <div className="mt-1 h-1.5 w-2/3 rounded bg-white/10" />
              </div>
              <div className="rounded-lg border border-[#4F8CFF]/30 bg-[#121828] p-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="h-1.5 w-10 rounded bg-[#78E2D0]/80" />
                <div className="mt-2 h-1.5 w-full rounded bg-white/15" />
                <div className="mt-1 h-1.5 w-4/5 rounded bg-white/10" />
              </div>
              <div className="rounded-lg border border-white/10 bg-[#0F131D] p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <div className="h-1.5 w-6 rounded bg-white/40" />
                <div className="mt-2 h-1.5 w-full rounded bg-white/10" />
                <div className="mt-1 h-1.5 w-3/4 rounded bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'web':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A10] p-4`}
        >
          <div className="relative flex h-full flex-col rounded-lg border border-white/10 bg-[#0D1018] overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-[#4F8CFF]/70" />
              </div>
              <div className="h-2 w-28 rounded-full bg-white/[0.07]" />
              <div className="h-2 w-6 rounded-full bg-[#78E2D0]/40" />
            </div>
            <div className="grid flex-1 grid-cols-12 gap-3 p-3">
              <div className="col-span-7 flex flex-col justify-center gap-2">
                <div className="h-2.5 w-4/5 rounded bg-white/75" />
                <div className="h-2 w-full rounded bg-white/20" />
                <div className="h-2 w-3/4 rounded bg-white/15" />
                <div className="mt-1 h-4 w-16 rounded-full bg-[#4F8CFF]/80 transition-all duration-300 group-hover:w-20" />
              </div>
              <div className="col-span-5 rounded-lg border border-white/10 bg-gradient-to-br from-[#4F8CFF]/20 via-[#121622] to-[#78E2D0]/15" />
            </div>
          </div>
        </div>
      );

    case 'ai':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A10] p-4`}
        >
          <svg viewBox="0 0 320 140" className="h-full w-full" fill="none">
            <line x1="56" y1="36" x2="156" y2="70" stroke="rgba(79,140,255,0.45)" strokeWidth="1.5" />
            <line x1="56" y1="104" x2="156" y2="70" stroke="rgba(79,140,255,0.35)" strokeWidth="1.5" />
            <line x1="156" y1="70" x2="262" y2="38" stroke="rgba(120,226,208,0.55)" strokeWidth="1.5" />
            <line x1="156" y1="70" x2="262" y2="104" stroke="rgba(79,140,255,0.45)" strokeWidth="1.5" />
            <line x1="56" y1="36" x2="262" y2="38" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />
            <line x1="56" y1="104" x2="262" y2="104" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

            <circle cx="56" cy="36" r="10" fill="#0F1420" stroke="#4F8CFF" strokeWidth="1.5" />
            <circle cx="56" cy="104" r="10" fill="#0F1420" stroke="#4F8CFF" strokeWidth="1.5" />
            <circle cx="156" cy="70" r="18" fill="#111829" stroke="#78E2D0" strokeWidth="1.8" />
            <circle cx="156" cy="70" r="6" fill="#78E2D0" />
            <circle cx="262" cy="38" r="10" fill="#0F1420" stroke="#78E2D0" strokeWidth="1.5" />
            <circle cx="262" cy="104" r="10" fill="#0F1420" stroke="#4F8CFF" strokeWidth="1.5" />
          </svg>
        </div>
      );

    case 'security':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A10] p-4 flex items-center justify-center`}
        >
          <div className="relative flex items-center justify-center">
            <div className="h-24 w-24 rounded-full border border-white/[0.08] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
              <div className="h-16 w-16 rounded-full border border-[#4F8CFF]/40 flex items-center justify-center bg-[#4F8CFF]/[0.06]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#78E2D0" strokeWidth="1.75">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" stroke="#F4F6FA" />
                </svg>
              </div>
            </div>
            <span className="absolute -right-12 top-2 rounded border border-white/10 bg-[#0E121B] px-2 py-0.5 font-mono text-[9px] text-[#9AA3B5]">
              TLS 1.3
            </span>
            <span className="absolute -left-14 bottom-2 rounded border border-[#4F8CFF]/30 bg-[#0E121B] px-2 py-0.5 font-mono text-[9px] text-[#78A9FF]">
              RBAC
            </span>
          </div>
        </div>
      );

    case 'cloud':
      return (
        <div
          aria-hidden="true"
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A10] p-4`}
        >
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="rounded-md border border-[#4F8CFF]/35 bg-[#4F8CFF]/10 px-2.5 py-1 font-mono text-[10px] text-[#78A9FF]">
                EDGE_LAYER
              </div>
              <div className="h-px flex-1 mx-3 bg-gradient-to-r from-[#4F8CFF]/50 to-[#78E2D0]/50" />
              <div className="rounded-md border border-[#78E2D0]/35 bg-[#78E2D0]/10 px-2.5 py-1 font-mono text-[10px] text-[#78E2D0]">
                CI / CD
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-white/10 bg-[#0F131E] p-2.5">
                <div className="font-mono text-[9px] text-[#646D82]">CLUSTER_A</div>
                <div className="mt-2 flex gap-1.5">
                  <span className="h-2 flex-1 rounded bg-[#4F8CFF]/60" />
                  <span className="h-2 flex-1 rounded bg-[#4F8CFF]/35" />
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#0F131E] p-2.5">
                <div className="font-mono text-[9px] text-[#646D82]">STORAGE_SYNC</div>
                <div className="mt-2 flex gap-1.5">
                  <span className="h-2 flex-1 rounded bg-[#78E2D0]/60" />
                  <span className="h-2 flex-1 rounded bg-white/15" />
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
          className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/[0.07] bg-[#080A10] p-4`}
        >
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0E121B] p-3">
              <span className="font-mono text-[9px] tracking-[0.2em] text-[#78A9FF]">Aa Bb Cc</span>
              <div>
                <div className="font-display text-lg font-bold leading-none text-white">Identity</div>
                <div className="mt-1 font-mono text-[9px] text-[#646D82]">GRID / TYPE / VOICE</div>
              </div>
            </div>
            <div className="col-span-5 flex flex-col gap-2">
              <div className="flex-1 rounded-lg border border-white/10 bg-[#4F8CFF]/80 transition-transform duration-300 group-hover:scale-[1.03]" />
              <div className="flex flex-1 gap-2">
                <div className="flex-1 rounded-lg border border-white/10 bg-[#F4F6FA]" />
                <div className="flex-1 rounded-lg border border-white/10 bg-[#78E2D0]" />
              </div>
            </div>
          </div>
        </div>
      );
  }
}
