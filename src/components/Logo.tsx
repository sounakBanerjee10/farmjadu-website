export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white shadow-md ring-2 ring-leaf-500/40">
        <img
          src="/images/logo.jpeg"
          alt="FarmJADU Technologies Logo"
          className="h-full w-full object-cover"
        />
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-display text-lg font-extrabold tracking-tight text-forest-900">
            Farm<span className="text-leaf-600">JADU</span>
          </div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-forest-500">
            Technologies
          </div>
        </div>
      )}
    </div>
  );
}