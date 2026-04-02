/**
 * Logo — icon mark + italic wordmark
 * Props:
 *   size   — 'sm' | 'md' | 'lg'  (default 'md')
 *   dark   — true = white text (for dark backgrounds)
 *   iconOnly — render just the icon mark
 */
export default function Logo({ size = 'md', dark = false, iconOnly = false }) {
  const sizes = {
    sm: { icon: 24, text: 'text-lg',  gap: 'gap-1.5' },
    md: { icon: 30, text: 'text-xl',  gap: 'gap-2'   },
    lg: { icon: 40, text: 'text-3xl', gap: 'gap-2.5' },
  };
  const { icon: s, text, gap } = sizes[size] || sizes.md;

  return (
    <span className={`inline-flex items-center ${gap} select-none`}>
      {/* Icon mark */}
      <svg width={s} height={s} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="9" fill="#000666"/>
        {/* Italic O */}
        <text
          x="20" y="29"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="26"
          fontWeight="700"
          fontStyle="italic"
          textAnchor="middle"
          fill="white"
          letterSpacing="-1"
        >O</text>
        {/* Accent dot */}
        <circle cx="29" cy="30" r="3.5" fill="#6366f1"/>
      </svg>

      {/* Wordmark */}
      {!iconOnly && (
        <span className={`font-black italic tracking-tight leading-none ${text} ${dark ? 'text-white' : 'text-gray-900'}`}>
          Ojal<span className="text-[#000666] not-italic" style={dark ? { color: '#818cf8' } : {}}>anta</span>
        </span>
      )}
    </span>
  );
}
