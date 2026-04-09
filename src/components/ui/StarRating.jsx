import { Star } from 'lucide-react';

export default function StarRating({ rating, reviews, size = 14 }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map(i => (
          <Star
            key={i}
            size={size}
            className={i <= Math.round(rating) ? 'text-[#fcd34d] fill-[#FFAC1C]/70' : 'text-white/20 fill-white/20'}
          />
        ))}
      </div>
      <span className="text-xs text-white/40">({reviews?.toLocaleString()})</span>
    </div>
  );
}
