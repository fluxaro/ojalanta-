import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Package, TrendingUp } from 'lucide-react';
import StarRating from './ui/StarRating';

export default function VendorCard({ vendor, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Link to={`/vendor/${vendor.id}`}>
        <div className="glass rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-300 hover:shadow-2xl hover:shadow-black/40 hover:-translate-y-1 group">
          {/* Banner */}
          <div className={`h-24 bg-gradient-to-r ${vendor.banner} relative`}>
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.3),_transparent)]" />
          </div>

          <div className="px-5 pb-5">
            {/* Avatar */}
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${vendor.banner} flex items-center justify-center text-white font-bold text-lg -mt-7 mb-3 border-2 border-[#0a0a0f] shadow-xl`}>
              {vendor.avatar}
            </div>

            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-white font-semibold text-base group-hover:text-[#a78bfa] transition-colors">
                    {vendor.name}
                  </h3>
                  {vendor.verified && (
                    <ShieldCheck size={15} className="text-[#6c47ff]" />
                  )}
                </div>
                <StarRating rating={vendor.rating} reviews={vendor.sales} size={12} />
              </div>
            </div>

            <p className="text-white/40 text-xs leading-relaxed line-clamp-2 mb-4">
              {vendor.description}
            </p>

            <div className="flex items-center gap-4 pt-3 border-t border-white/5">
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <Package size={12} className="text-[#6c47ff]" />
                <span>{vendor.products} products</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-white/40">
                <TrendingUp size={12} className="text-emerald-400" />
                <span>{vendor.sales.toLocaleString()} sales</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
