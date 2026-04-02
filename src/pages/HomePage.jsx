import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiStar,
  FiChevronRight, FiClock
} from 'react-icons/fi';
import {
  MdOutlineElectricBolt, MdOutlineCheckroom, MdOutlineWeekend,
  MdOutlineSpa, MdOutlineFitnessCenter, MdOutlineMenuBook,
  MdOutlineWatch, MdOutlineCoffee
} from 'react-icons/md';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { products as mockProducts, vendors as mockVendors, categories as mockCategories } from '../data/mockData';
import { productsApi, vendorsApi, categoriesApi } from '../api';
import { useLocale } from '../context/LocaleContext';

const categoryIcons = {
  'Electronics':   { Icon: MdOutlineElectricBolt, color: '#2563eb', bg: '#eff6ff' },
  'Fashion':       { Icon: MdOutlineCheckroom,    color: '#db2777', bg: '#fdf2f8' },
  'Home & Living': { Icon: MdOutlineWeekend,      color: '#d97706', bg: '#fffbeb' },
  'Beauty':        { Icon: MdOutlineSpa,          color: '#7c3aed', bg: '#f5f3ff' },
  'Sports':        { Icon: MdOutlineFitnessCenter,color: '#059669', bg: '#ecfdf5' },
  'Books':         { Icon: MdOutlineMenuBook,     color: '#0369a1', bg: '#f0f9ff' },
  'Watches':       { Icon: MdOutlineWatch,        color: '#374151', bg: '#f9fafb' },
  'Food & Drinks': { Icon: MdOutlineCoffee,       color: '#b45309', bg: '#fffbeb' },
};

const mockBestSellers = mockProducts.filter(p => p.badge === 'Best Seller').slice(0, 8);
const mockNewArrivals = mockProducts.filter(p => p.badge === 'New' || p.badge === 'Hot').slice(0, 4);
const flashDeals      = mockProducts.filter(p => p.originalPrice).slice(0, 5);

function useCountdown(hours = 16, mins = 21, secs = 37) {
  const [time, setTime] = useState({ h: hours, m: mins, s: secs });
  useEffect(() => {
    const id = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 0, m: 0, s: 0 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function Pad(n) { return String(n).padStart(2, '0'); }

function SectionHeader({ eyebrow, title, href }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        {eyebrow && <p className="text-xs font-semibold text-[#000666] uppercase tracking-widest mb-1.5">{eyebrow}</p>}
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      {href && (
        <Link to={href} className="flex items-center gap-1 text-sm font-medium text-[#000666] hover:underline underline-offset-2 shrink-0">
          View All <FiArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const [apiProducts,   setApiProducts]   = useState(null);
  const [apiVendors,    setApiVendors]    = useState(null);
  const [apiCategories, setApiCategories] = useState(null);
  const countdown = useCountdown(16, 21, 37);
  const { t } = useLocale();

  useEffect(() => {
    productsApi.getAll().then(r => setApiProducts(r?.data || r)).catch(() => {});
    vendorsApi.getAll().then(r => setApiVendors(r?.data || r)).catch(() => {});
    categoriesApi.getAll().then(r => setApiCategories(r?.data || r)).catch(() => {});
  }, []);

  const products   = Array.isArray(apiProducts)   && apiProducts.length   ? apiProducts   : mockProducts;
  const vendors    = Array.isArray(apiVendors)     && apiVendors.length    ? apiVendors    : mockVendors;
  const categories = Array.isArray(apiCategories)  && apiCategories.length ? apiCategories : mockCategories;

  const bestSellers = products.filter(p => p.badge === 'Best Seller' || p.featured).slice(0, 8);
  const newArrivals = products.filter(p => p.badge === 'New' || p.badge === 'Hot' || p.isNew).slice(0, 4);
  const displayBestSellers = bestSellers.length ? bestSellers : mockBestSellers;
  const displayNewArrivals = newArrivals.length ? newArrivals : mockNewArrivals;

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      {/* ── HERO ── */}
      <section className="bg-[#eef2ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 items-center py-12 md:py-16">
            <div>
              <p className="text-[#000666] text-xs font-bold uppercase tracking-[0.25em] mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-[#000666]" /> {t('tagline')}
              </p>
              <h1 className="text-[40px] md:text-[52px] font-extrabold text-gray-900 leading-[1.08] tracking-tight mb-4">
                {t('heroTitle1')}<br />
                <span className="text-[#000666]">{t('heroTitle2')}</span><br />
                {t('heroTitle3')}
              </h1>
              <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-md">{t('heroDesc')}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/search">
                  <button className="flex items-center gap-2 px-7 py-3.5 bg-[#000666] text-white rounded-xl text-sm font-bold hover:bg-indigo-900 transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]">
                    {t('shopNow')} <FiArrowRight size={15} />
                  </button>
                </Link>
                <Link to="/vendors">
                  <button className="px-7 py-3.5 border-2 border-[#000666] text-[#000666] rounded-xl text-sm font-bold hover:bg-[#000666] hover:text-white transition-all active:scale-[0.98]">
                    {t('browseVendors')}
                  </button>
                </Link>
              </div>
              <div className="flex gap-8 mt-10 pt-8 border-t border-indigo-100">
                {[
                  { n: '50K+',   lKey: 'products'    },
                  { n: '2,400+', lKey: 'vendors'     },
                  { n: '180K+',  lKey: 'happyBuyers' },
                ].map(s => (
                  <div key={s.lKey}>
                    <p className="text-xl font-extrabold text-[#000666]">{s.n}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{t(s.lKey)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:grid grid-cols-2 gap-3 h-[420px]">
              <Link to={`/product/${mockProducts[0].id}`}
                className="relative rounded-2xl overflow-hidden group row-span-2 bg-white shadow-md">
                <img src={mockProducts[0].image} alt={mockProducts[0].name}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-bold text-white/70 uppercase tracking-wider">{mockProducts[0].category}</span>
                  <p className="text-white font-bold text-sm mt-0.5 clamp-1">{mockProducts[0].name}</p>
                  <p className="text-white/90 text-sm font-extrabold mt-0.5">${mockProducts[0].price}</p>
                </div>
              </Link>
              {[mockProducts[5], mockProducts[22]].map(p => (
                <Link key={p.id} to={`/product/${p.id}`}
                  className="relative rounded-2xl overflow-hidden group bg-white shadow-md">
                  <img src={p.image} alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-semibold text-xs clamp-1">{p.name}</p>
                    <p className="text-white/80 text-xs mt-0.5">${p.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { TrustIcon: FiTruck,     titleKey: 'freeShipping',   descKey: 'freeShippingDesc'   },
              { TrustIcon: FiShield,    titleKey: 'securePayment',  descKey: 'securePaymentDesc'  },
              { TrustIcon: FiRefreshCw, titleKey: 'easyReturns',    descKey: 'easyReturnsDesc'    },
              { TrustIcon: FiStar,      titleKey: 'support',        descKey: 'supportDesc'        },
            ].map(({ TrustIcon, titleKey, descKey }) => (
              <div key={titleKey} className="flex items-center gap-3 py-1">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                  <TrustIcon size={18} className="text-[#000666]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">{t(titleKey)}</p>
                  <p className="text-xs text-gray-400">{t(descKey)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FLASH DEALS ── */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-extrabold text-gray-900">{t('flashDeals')}</h2>
              <div className="flex items-center gap-1.5 bg-[#000666] text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                <FiClock size={12} />
                {t('dealsEndsIn')}:
                <span className="font-extrabold ml-1">
                  {Pad(countdown.h)}h : {Pad(countdown.m)}m : {Pad(countdown.s)}s
                </span>
              </div>
            </div>
            <Link to="/search" className="flex items-center gap-1 text-sm font-semibold text-[#000666] hover:underline">
              {t('viewAll')} <FiArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {flashDeals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow={t('browse')} title={t('shopByCategory')} href="/category/1" />
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3">
            {categories.slice(0, 8).map((cat, idx) => {
              const meta = categoryIcons[cat.name] || { Icon: MdOutlineElectricBolt, color: '#6366f1', bg: '#eef2ff' };
              const CatIcon = meta.Icon;
              return (
                <Link key={cat.id || idx} to={`/category/${cat.id || idx + 1}`}>
                  <div className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer text-center group">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: meta.bg }}>
                      <CatIcon size={24} style={{ color: meta.color }} />
                    </div>
                    <span className="text-xs font-medium text-gray-700 leading-tight">{cat.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow={t('mostPopular')} title={t('bestSellers')} href="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayBestSellers.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── FEATURED VENDORS ── */}
      <section className="py-12 bg-[#f5f6fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow={t('trustedSellers')} title={t('featuredVendors')} href="/vendors" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vendors.slice(0, 3).map(v => (
              <Link key={v.id} to={`/vendor/${v.id}`}>
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-250">
                  <div className="relative h-36 overflow-hidden bg-gray-100">
                    <img src={v.cover || v.image} alt={v.name}
                      className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                    {v.verified && (
                      <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow">
                        <FiShield size={10} /> Verified
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between -mt-10 mb-4">
                      <div className="w-16 h-16 rounded-2xl bg-white border-[3px] border-white shadow-lg flex items-center justify-center text-[#000666] font-black text-xl ring-1 ring-gray-100">
                        {v.avatar}
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold text-[#000666] bg-indigo-50 px-3 py-1.5 rounded-full group-hover:bg-[#000666] group-hover:text-white transition-colors">
                        {t('visitStore')} <FiChevronRight size={11} />
                      </span>
                    </div>
                    <h3 className="font-extrabold text-gray-900 text-base mb-1">{v.name}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed clamp-2 mb-4">{v.description}</p>
                    <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-1">
                        <FiStar size={12} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs font-bold text-gray-800">{v.rating}</span>
                      </div>
                      <span className="text-xs text-gray-400">{v.products} {t('products')}</span>
                      <span className="text-xs text-gray-400 ml-auto">{v.sales.toLocaleString()} sales</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow={t('justDropped')} title={t('newThisWeek')} href="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {displayNewArrivals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── VENDOR + NEWSLETTER BANNER ── */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-[#000666] rounded-2xl px-8 py-10 flex flex-col justify-between min-h-[200px]">
              <div>
                <h3 className="text-2xl font-extrabold text-white mb-2">{t('becomeVendor')}</h3>
                <p className="text-indigo-200 text-sm leading-relaxed max-w-xs">{t('becomeVendorDesc')}</p>
              </div>
              <div className="flex gap-3 mt-6">
                <Link to="/login">
                  <button className="px-5 py-2.5 bg-white text-[#000666] rounded-xl text-sm font-bold hover:bg-gray-100 transition-colors">
                    {t('registerNow')}
                  </button>
                </Link>
                <button className="px-5 py-2.5 border border-white/30 text-white rounded-xl text-sm font-medium hover:bg-white/10 transition-colors">
                  {t('learnMore')}
                </button>
              </div>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl px-8 py-10 flex flex-col justify-between min-h-[200px] shadow-sm">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                  <FiStar size={18} className="text-[#000666]" />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-2">{t('subscribeNewsletter')}</h3>
                <p className="text-gray-500 text-sm">{t('subscribeDesc')}</p>
              </div>
              <form className="flex gap-2 mt-6" onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder={t('emailPlaceholder')}
                  className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#000666] transition-colors bg-gray-50" />
                <button type="submit"
                  className="px-5 py-2.5 bg-[#000666] text-white text-sm font-bold rounded-xl hover:bg-indigo-900 transition-colors shrink-0">
                  {t('subscribe')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── MORE TO EXPLORE ── */}
      <section className="py-12 bg-[#f5f6fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader eyebrow={t('exploreMore')} title={t('youMightAlsoLike')} href="/search" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.slice(30, 38).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      <SharedFooter />
    </div>
  );
}
