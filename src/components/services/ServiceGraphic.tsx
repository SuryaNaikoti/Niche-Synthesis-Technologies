interface ServiceGraphicProps {
  slug: string;
  number: string;
  shortTitle: string;
}

/**
 * Refined architectural graphic compositions for each service division
 * matching the strict #F3F2EE / #20252D / #3563E9 palette without generic AI images.
 */
export function ServiceGraphic({ slug, number, shortTitle }: ServiceGraphicProps) {
  return (
    <div className="relative flex h-full min-h-[250px] w-full flex-col justify-between overflow-hidden bg-[#20252D] p-7 sm:p-9 arch-grid-dark">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs tracking-[0.14em] text-[#B5BDC9] uppercase">
          Division {number}
        </span>
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#3563E9]" />
      </div>

      {/* Distinct minimalist geometric schematic per division */}
      <div className="my-6 flex flex-1 items-center justify-center">
        {slug === 'web-application-development' && (
          <div className="w-full max-w-[270px] rounded-[4px] border border-[#F3F2EE]/18 bg-[#262C36] p-4">
            <div className="flex items-center gap-1.5 border-b border-[#F3F2EE]/12 pb-2.5">
              <span className="h-2 w-2 rounded-full bg-[#F3F2EE]/30" />
              <span className="h-2 w-2 rounded-full bg-[#F3F2EE]/20" />
              <span className="h-2 w-2 rounded-full bg-[#3563E9]" />
              <span className="ml-2 h-2 w-20 rounded-[2px] bg-[#F3F2EE]/12" />
            </div>
            <div className="mt-4 grid grid-cols-12 gap-2.5">
              <div className="col-span-8 space-y-2">
                <div className="h-3 w-4/5 rounded-[2px] bg-[#F3F2EE]/75" />
                <div className="h-2 w-full rounded-[2px] bg-[#F3F2EE]/20" />
                <div className="h-2 w-3/4 rounded-[2px] bg-[#F3F2EE]/20" />
                <div className="mt-3 h-5 w-16 rounded-[2px] bg-[#3563E9]" />
              </div>
              <div className="col-span-4 rounded-[2px] border border-[#F3F2EE]/14 bg-[#20252D]" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="h-8 rounded-[2px] border border-[#F3F2EE]/12 bg-[#20252D]" />
              <div className="h-8 rounded-[2px] border border-[#F3F2EE]/12 bg-[#20252D]" />
              <div className="h-8 rounded-[2px] border border-[#3563E9]/50 bg-[#3563E9]/15" />
            </div>
          </div>
        )}

        {slug === 'digital-marketing' && (
          <div className="w-full max-w-[270px] rounded-[4px] border border-[#F3F2EE]/18 bg-[#262C36] p-5">
            <div className="flex items-end justify-between gap-2.5 h-24">
              <div className="w-full h-[32%] rounded-t-[2px] bg-[#F3F2EE]/20" />
              <div className="w-full h-[46%] rounded-t-[2px] bg-[#F3F2EE]/28" />
              <div className="w-full h-[40%] rounded-t-[2px] bg-[#F3F2EE]/24" />
              <div className="w-full h-[64%] rounded-t-[2px] bg-[#F3F2EE]/40" />
              <div className="w-full h-[78%] rounded-t-[2px] bg-[#F3F2EE]/65" />
              <div className="w-full h-[96%] rounded-t-[2px] bg-[#3563E9]" />
            </div>
            <div className="mt-3.5 flex items-center justify-between border-t border-[#F3F2EE]/12 pt-3 font-mono text-[10px] tracking-[0.1em] text-[#B5BDC9] uppercase">
              <span>Search · Social</span>
              <span className="text-[#F3F2EE]">Growth</span>
            </div>
          </div>
        )}

        {slug === 'automation-integration' && (
          <div className="flex w-full max-w-[270px] items-center justify-between">
            <div className="flex h-14 w-16 flex-col items-center justify-center rounded-[4px] border border-[#F3F2EE]/20 bg-[#262C36] font-mono text-[10px] text-[#B5BDC9]">
              Web
            </div>
            <div className="h-[1px] flex-1 bg-[#F3F2EE]/25" />
            <div className="flex h-16 w-18 flex-col items-center justify-center rounded-[4px] border border-[#3563E9] bg-[#3563E9]/20 font-mono text-[10px] font-medium text-[#F3F2EE]">
              API
            </div>
            <div className="h-[1px] flex-1 bg-[#3563E9]/70" />
            <div className="flex h-14 w-16 flex-col items-center justify-center rounded-[4px] border border-[#F3F2EE]/20 bg-[#262C36] font-mono text-[10px] text-[#B5BDC9]">
              CRM
            </div>
          </div>
        )}

        {slug === 'ai-powered-solutions' && (
          <div className="w-full max-w-[270px] space-y-2.5 rounded-[4px] border border-[#F3F2EE]/18 bg-[#262C36] p-4">
            <div className="ml-auto w-3/4 rounded-[3px] border border-[#F3F2EE]/15 bg-[#20252D] px-3 py-2">
              <div className="h-2 w-full rounded-[2px] bg-[#F3F2EE]/30" />
            </div>
            <div className="w-5/6 rounded-[3px] border border-[#3563E9]/50 bg-[#3563E9]/15 px-3 py-2.5 space-y-1.5">
              <div className="h-2 w-5/6 rounded-[2px] bg-[#F3F2EE]/75" />
              <div className="h-2 w-2/3 rounded-[2px] bg-[#F3F2EE]/40" />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3563E9]" />
              <span className="font-mono text-[10px] tracking-[0.08em] text-[#B5BDC9] uppercase">
                Assisted Workflow
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between border-t border-[#F3F2EE]/12 pt-4">
        <span className="font-display text-lg font-medium text-[#F3F2EE]">
          {shortTitle}
        </span>
        <span className="font-mono text-2xl font-semibold text-[#F3F2EE]/30 tabular-nums">
          {number}
        </span>
      </div>
    </div>
  );
}
