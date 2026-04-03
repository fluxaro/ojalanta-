import { Link } from 'react-router-dom';
import { FiStar, FiPackage, FiTrendingUp, FiShield, FiArrowRight } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import Img from './ui/Img';

export default function VendorCard({ vendor, index = 0 }) {
  return (
    <Link to={`/vendor/${vendor.id}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 flex flex-col h-full">

        {/* ── Cover banner ── */}
        <div className="relative h-32 overflow-hidden bg-gray-100 shrink-0">
          <Img
            src={vendor.cover || vendor.image}
            alt={vendor.name}
            className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Verified badge top-right */}
          {vendor.verified && (
            <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-sm text-[10px] font-bold text-white shadow-lg">
              <FiShield size={10} /> Verified
            </span>
          )}
        </div>

        {/* ── Body ── */}
        <div className="px-5 pb-5 flex flex-col flex-1">

          {/* Avatar + visit button row */}
          <div className="flex items-end justify-between -mt-8 mb-4">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-2xl bg-white border-[3px] border-white shadow-lg flex items-center justify-center text-orange-600 font-black text-xl ring-1 ring-gray-100 shrink-0 overflow-hidden">
              {vendor.image ? (
                <Img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
              ) : (
                <span>{vendor.avatar}</span>
              )}
            </div>

            {/* Visit store pill */}
            <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full group-hover:bg-orange-600 group-hover:text-white transition-all duration-200 shrink-0">
              Visit Store <FiArrowRight size={11} />
            </span>
          </div>

          {/* Name + verified */}
          <div className="flex items-center gap-1.5 mb-1">
            <h3 className="font-extrabold text-gray-900 text-base leading-tight group-hover:text-orange-600 transition-colors">
              {vendor.name}
            </h3>
            {vendor.verified && (
              <MdVerified size={16} className="text-emerald-500 shrink-0" />
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-gray-500 leading-relaxed clamp-2 mb-4 flex-1">
            {vendor.description}
          </p>

          {/* Stats row */}
          <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
            {/* Rating */}
            <div className="flex items-center gap-1">
              <FiStar size={12} className="text-amber-400 fill-amber-400" />
              <span className="text-xs font-extrabold text-gray-800">{vendor.rating}</span>
            </div>

            <span className="w-px h-3 bg-gray-200" />

            {/* Products */}
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <FiPackage size={11} className="text-orange-600" />
              <span className="font-semibold">{vendor.products}</span>
              <span>products</span>
            </div>

            <span className="w-px h-3 bg-gray-200" />

            {/* Sales */}
            <div className="flex items-center gap-1 text-xs text-gray-500 ml-auto">
              <FiTrendingUp size={11} className="text-emerald-500" />
              <span className="font-semibold">{vendor.sales.toLocaleString()}</span>
              <span>sales</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
