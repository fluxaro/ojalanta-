export default function Logo({ size = 'md', dark = false, iconOnly = false }) {
  const cfg = {
    sm: { s: 26, ojaSize: 'text-xl',  lantaSize: 'text-base', gap: 'gap-1.5' },
    md: { s: 34, ojaSize: 'text-2xl', lantaSize: 'text-lg',   gap: 'gap-2'   },
    lg: { s: 44, ojaSize: 'text-4xl', lantaSize: 'text-2xl',  gap: 'gap-3'   },
  }[size] || { s: 34, ojaSize: 'text-2xl', lantaSize: 'text-lg', gap: 'gap-2' };

  return (
    <span className={`inline-flex items-center ${cfg.gap} select-none`}>

      {/* ── Icon mark ── */}
      <svg width={cfg.s} height={cfg.s} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="44" height="44" rx="10" fill="#ea580c"/>
        <rect x="1" y="1" width="42" height="42" rx="9" stroke="white" strokeOpacity="0.2" strokeWidth="1.5"/>
        {/* Large bold italic O */}
        <text x="11" y="33" fontFamily="Georgia, serif" fontSize="32" fontWeight="900"
          fontStyle="italic" fill="white" letterSpacing="-2">O</text>
        {/* ja — superscript top-right */}
        <text x="29" y="21" fontFamily="Georgia, serif" fontSize="14" fontWeight="700"
          fontStyle="italic" fill="#fed7aa" letterSpacing="-0.5">ja</text>
        <circle cx="37" cy="34" r="3" fill="#fb923c"/>
      </svg>

      {/* ── Wordmark ── */}
      {!iconOnly && (
        <span className="inline-flex items-baseline leading-none gap-0">
          {/* Oja — large, black weight, italic */}
          <span className={`font-black italic tracking-tight ${cfg.ojaSize} ${dark ? 'text-white' : 'text-orange-600'}`}>
            Oja
          </span>
          {/* lanta — same color family, lighter weight, slightly smaller, not italic */}
          <span className={`font-semibold tracking-tight ${cfg.lantaSize} ${dark ? 'text-orange-300' : 'text-orange-400'}`}>
            lanta
          </span>
        </span>
      )}
    </span>
  );
}
