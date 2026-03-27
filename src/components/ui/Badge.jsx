const badgeColors = {
  'Best Seller': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'New': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Sale': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Trending': 'bg-[#6c47ff]/20 text-[#a78bfa] border-[#6c47ff]/30',
  'Hot': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
};

export default function Badge({ label, className = '' }) {
  if (!label) return null;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeColors[label] || 'bg-white/10 text-white/70 border-white/20'} ${className}`}>
      {label}
    </span>
  );
}
