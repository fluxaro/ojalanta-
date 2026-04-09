const badgeColors = {
  'Best Seller': 'bg-[#fff8e6]0/20 text-[#fcd34d] border-[#FFAC1C]/85/30',
  'New': 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  'Sale': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Trending': 'bg-[#6c47ff]/20 text-[#a78bfa] border-[#6c47ff]/30',
  'Hot': 'bg-[#FFAC1C]/20 text-[#FFAC1C] border-[#FFAC1C]/30',
};

export default function Badge({ label, className = '' }) {
  if (!label) return null;
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeColors[label] || 'bg-white/10 text-white/70 border-white/20'} ${className}`}>
      {label}
    </span>
  );
}
