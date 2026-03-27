import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiStar,
  FiChevronRight, FiCheck, FiShoppingBag
} from 'react-icons/fi';
import {
  MdOutlineElectricBolt, MdOutlineCheckroom, MdOutlineWeekend,
  MdOutlineSpa, MdOutlineFitnessCenter, MdOutlineMenuBook,
  MdOutlineWatch, MdOutlineCoffee
} from 'react-icons/md';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { products, vendors } from '../data/mockData';

// ─── Category config ─────────────────────────────────────────────────────────
const categories = [
  { id: 1, name: 'Electronics',   Icon: MdOutlineElectricBolt, color: '#2563eb', bg: '#eff6ff' },
  { id: 2, name: 'Fashion',       Icon: MdOutlineCheckroom,    color: '#db2777', bg: '#fdf2f8' },
  { id: 3, name: 'Home & Living', Icon: MdOutlineWeekend,      color: '#d97706', bg: '#fffbeb' },
  { id: 4, name: 'Beauty',        Icon: MdOutlineSpa,          color: '#7c3aed', bg: '#f5f3ff' },
  { id: 5, name: 'Sports',        Icon: MdOutlineFitnessCenter,color: '#059669', bg: '#ecfdf5' },
  { id: 6, name: 'Books',         Icon: MdOutlineMenuBook,     color: '#0369a1', bg: '#f0f9ff' },
  { id: 7, name: 'Watches',       Icon: MdOutlineWatch,        color: '#374151', bg: '#f9fafb' },
  { id: 8, name: 'Food & Drinks', Icon: MdOutlineCoffee,       color: '#b45309', bg: '#fffbeb' },
];

// ─── Curated product sets ─────────────────────────────────────────────────────
const bestSellers = products.filter(p => p.badge === 'Best Seller').slice(0, 8);
const newArrivals = products.filter(p => p.badge === 'New' || p.badge === 'Hot').slice(0, 4);
function SectionHeader({ eyebrow, title, href }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold text-[#000666] uppercase tracking-widest mb-1.5">{eyebrow}</p>
        )}
        <h2 className="text-2xl font-bold text-gray-900">
          {title}
        </h2>
      </div>
      {href && (
        <Link to={href} className="flex items-center gap-1 text-sm font-medium text-[#000666] hover:underline underline-offset-2 shrink-0">
          View all <FiArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <SharedNav />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative pt-16 min-h-[92vh] flex flex-col items-center justify-center overflow-hidden">

        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1800&h=1000&fit=crop&auto=format&q=90"
          alt="Nigerian marketplace"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85" />

        {/* Content — fully centred */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">

          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/90 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Local First Marketplace
          </div>

          {/* Headline */}
          <h1 className="text-[48px] sm:text-[64px] md:text-[80px] font-extrabold text-white leading-[1.0] tracking-tight mb-6">
            Buy From<br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Trusted Local
            </span>
            <br />Vendors
          </h1>

          {/* Subtext */}
          <p className="text-white/65 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
            A curated marketplace where quality meets community. Shop directly from
            verified independent sellers — no middlemen, real people behind every store.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <Link to="/search">
              <button className="flex items-center gap-2 px-8 py-4 bg-emerald-400 text-gray-900 rounded-full text-sm font-extrabold hover:bg-emerald-300 transition-all shadow-xl shadow-emerald-900/40 hover:scale-[1.03] active:scale-[0.98]">
                <FiShoppingBag size={16} /> Shop Now
              </button>
            </Link>
            <Link to="/login">
              <button className="px-8 py-4 bg-white/10 border border-white/30 backdrop-blur-sm text-white rounded-full text-sm font-bold hover:bg-white/20 transition-all hover:scale-[1.03] active:scale-[0.98]">
                Become a Vendor
              </button>
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            {[
              { n: '50K+',   l: 'Products'    },
              { n: '2,400+', l: 'Vendors'     },
              { n: '180K+',  l: 'Happy Buyers' },
              { n: '4.8★',   l: 'Avg Rating'  },
            ].map((s, i) => (
              <div key={s.l} className="flex items-center gap-8">
                {i > 0 && <span className="w-px h-8 bg-white/15 hidden sm:block" />}
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-white">{s.n}</p>
                  <p className="text-xs text-white/45 mt-0.5 font-medium">{s.l}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom fade into white */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ── TRUST BAR ─────────────────────────────────────────────────────── */}
      <section className="border-b border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { TrustIcon: FiShield,    title: 'Verified vendors',  desc: 'Every seller is screened'  },
              { TrustIcon: FiTruck,     title: 'Fast shipping',     desc: 'Delivered in 2–5 days'     },
              { TrustIcon: FiRefreshCw, title: '30-day returns',    desc: 'No questions asked'         },
              { TrustIcon: FiStar,      title: 'Buyer protection',  desc: 'Secure checkout always'    },
            ].map(({ TrustIcon, title, desc }) => (
              <div key={title} className="flex items-center gap-3 py-1">
                <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                  <TrustIcon size={16} className="text-[#000666]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{title}</p>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ────────────────────────────────────────────────────── */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Browse" title="Shop by category" href="/category/1" />
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
            {categories.map(({ id, name, Icon: CatIcon, color, bg }) => (
              <Link key={id} to={`/category/${id}`}>
                <div className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer text-center group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: bg }}>
                    <CatIcon size={24} style={{ color }} />
                  </div>
                  <span className="text-xs font-medium text-gray-700 leading-tight">{name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ──────────────────────────────────────────────────── */}
      <section className="py-14 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Most popular" title="Best sellers" href="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {bestSellers.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── FEATURED VENDORS ──────────────────────────────────────────────── */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Trusted sellers" title="Featured vendors" href="/vendor/1" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {vendors.slice(0, 3).map(v => (
              <Link key={v.id} to={`/vendor/${v.id}`}>
                <div className="group rounded-xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-200 bg-white">
                  <div className="relative h-44 overflow-hidden bg-gray-100">
                    <img src={v.image} alt={v.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />
                    {v.verified && (
                      <span className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-md bg-white/90 text-[11px] font-semibold text-emerald-700">
                        <FiShield size={11} /> Verified
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {v.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-0.5">
                          <FiStar size={11} className="text-amber-400 fill-amber-400" />
                          <span className="text-xs text-gray-600 font-medium">{v.rating}</span>
                          <span className="text-xs text-gray-400">· {v.sales.toLocaleString()} sales</span>
                        </div>
                      </div>
                      <span className="shrink-0 flex items-center gap-1 text-xs font-medium text-[#000666]">
                        Visit <FiChevronRight size={13} />
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed clamp-2">{v.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ──────────────────────────────────────────────────── */}
      <section className="py-14 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Just dropped" title="New this week" href="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {newArrivals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── SELL BANNER ───────────────────────────────────────────────────── */}
      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#000666] overflow-hidden">
            <div className="grid md:grid-cols-5 gap-0">
              {/* Text — 3 cols */}
              <div className="md:col-span-3 px-8 sm:px-12 py-12 flex flex-col justify-center">
                <p className="text-indigo-300 text-xs font-semibold uppercase tracking-widest mb-3">For sellers</p>
                <h2 className="text-white text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                  Reach thousands of buyers.<br />Start selling today.
                </h2>
                <p className="text-indigo-200 text-sm leading-relaxed mb-8 max-w-sm">
                  Join 2,400+ vendors already growing their business on Ojalanta.
                  Set up your store in minutes — no monthly fees, no hidden costs.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/login">
                    <button className="px-6 py-3 bg-white text-[#000666] rounded-lg text-sm font-bold hover:bg-gray-100 transition-colors">
                      Open your store
                    </button>
                  </Link>
                  <button className="px-6 py-3 border border-white/25 text-white rounded-lg text-sm font-medium hover:bg-white/10 transition-colors">
                    Learn more
                  </button>
                </div>
              </div>
              {/* Product image grid — 2 cols */}
              <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 p-4">
                {[products[16], products[23], products[40], products[44]].map(p => (
                  <div key={p.id} className="rounded-xl overflow-hidden bg-indigo-900">
                    <img src={p.image} alt={p.name}
                      className="w-full h-full object-cover opacity-80" style={{ maxHeight: 130 }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MORE TO EXPLORE ───────────────────────────────────────────────── */}
      <section className="py-14 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow="Explore more" title="You might also like" href="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.slice(30, 38).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}
