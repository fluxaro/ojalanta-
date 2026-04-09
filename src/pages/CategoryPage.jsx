import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiChevronRight, FiFilter, FiX, FiChevronDown, FiChevronUp,
  FiGrid, FiList, FiSearch, FiSliders
} from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import Img from '../components/ui/Img';
import { categories as mockCategories, products as mockProducts, vendors as mockVendors } from '../data/mockData';
import { productsApi, vendorsApi } from '../api';
import { useLocale } from '../context/LocaleContext';

const bannerThemes = {
  'Electronics':   { from: '#0d1b5e', to: '#1a3a6e', accent: '#4ade80' },
  'Fashion':       { from: '#831843', to: '#be185d', accent: '#fbbf24' },
  'Home & Living': { from: '#b87800', to: '#e09800', accent: '#86efac' },
  'Beauty':        { from: '#4c1d95', to: '#7c3aed', accent: '#f9a8d4' },
  'Sports':        { from: '#064e3b', to: '#059669', accent: '#fde68a' },
  'Books':         { from: '#1e3a5f', to: '#0369a1', accent: '#fbbf24' },
  'Watches':       { from: '#1c1917', to: '#44403c', accent: '#fcd34d' },
  'Food & Drinks': { from: '#7f1d1d', to: '#b91c1c', accent: '#86efac' },
};

const PRICE_RANGES = [
  { label: 'Any Price',       min: 0,      max: Infinity },
  { label: 'Under ₦50,000',  min: 0,      max: 50000    },
  { label: '₦50k – ₦150k',  min: 50000,  max: 150000   },
  { label: '₦150k – ₦300k', min: 150000, max: 300000   },
  { label: '₦300k – ₦500k', min: 300000, max: 500000   },
  { label: 'Over ₦500,000',  min: 500000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: 'Newest',       value: 'newest'     },
  { label: 'Price: Low',   value: 'price-asc'  },
  { label: 'Price: High',  value: 'price-desc' },
  { label: 'Top Rated',    value: 'rating'     },
  { label: 'Best Sellers', value: 'bestseller' },
];

function Section({ title, open, onToggle, children }) {
  return (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0">
      <button onClick={onToggle} className="flex items-center justify-between w-full mb-3 group">
        <p className="text-sm font-bold text-gray-900 group-hover:text-[#FFAC1C] transition-colors">{title}</p>
        {open ? <FiChevronUp size={14} className="text-gray-400" /> : <FiChevronDown size={14} className="text-gray-400" />}
      </button>
      {open && children}
    </div>
  );
}

const INITIAL = 12;

export default function CategoryPage() {
  const { id } = useParams();
  const { fmt } = useLocale();

  const [apiProducts, setApiProducts] = useState(null);
  const [apiVendors,  setApiVendors]  = useState(null);
  const [priceRange,  setPriceRange]  = useState(0);
  const [customMin,   setCustomMin]   = useState('');
  const [customMax,   setCustomMax]   = useState('');
  const [minRating,   setMinRating]   = useState(0);
  const [selVendors,  setSelVendors]  = useState([]);
  const [inStock,     setInStock]     = useState(false);
  const [onSale,      setOnSale]      = useState(false);
  const [sort,        setSort]        = useState('newest');
  const [search,      setSearch]      = useState('');
  const [view,        setView]        = useState('grid');
  const [visible,     setVisible]     = useState(INITIAL);
  const [drawer,      setDrawer]      = useState(false);
  const [sPrice,      setSPrice]      = useState(true);
  const [sRating,     setSRating]     = useState(true);
  const [sVendor,     setSVendor]     = useState(true);
  const [sAvail,      setSAvail]      = useState(true);

  useEffect(() => {
    setVisible(INITIAL); setSearch('');
    productsApi.getAll().then(r => setApiProducts(r?.data || r)).catch(() => {});
    vendorsApi.getAll().then(r => setApiVendors(r?.data || r)).catch(() => {});
  }, [id]);

  const allP = Array.isArray(apiProducts) && apiProducts.length ? apiProducts : mockProducts;
  const allV = Array.isArray(apiVendors)  && apiVendors.length  ? apiVendors  : mockVendors;
  const cat  = mockCategories.find(c => c.id === Number(id)) || mockCategories[0];
  const theme = bannerThemes[cat.name] || bannerThemes['Electronics'];

  const catVendorIds = [...new Set(allP.filter(p => p.category === cat.name).map(p => p.vendorId))];
  const catVendors   = allV.filter(v => catVendorIds.includes(v.id));

  const toggleV = vid => setSelVendors(p => p.includes(vid) ? p.filter(x => x !== vid) : [...p, vid]);

  const clearAll = useCallback(() => {
    setPriceRange(0); setCustomMin(''); setCustomMax('');
    setMinRating(0); setSelVendors([]); setInStock(false); setOnSale(false);
    setSearch(''); setVisible(INITIAL);
  }, []);

  const eMin = customMin !== '' ? Number(customMin) : PRICE_RANGES[priceRange].min;
  const eMax = customMax !== '' ? Number(customMax) : PRICE_RANGES[priceRange].max;

  const filtered = allP
    .filter(p => p.category === cat.name || p.categoryId === Number(id))
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => p.price >= eMin && p.price <= eMax)
    .filter(p => p.rating >= minRating)
    .filter(p => selVendors.length === 0 || selVendors.includes(p.vendorId))
    .filter(p => !inStock || p.inStock)
    .filter(p => !onSale  || p.originalPrice)
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating')     return b.rating - a.rating;
      if (sort === 'bestseller') return (b.reviews || 0) - (a.reviews || 0);
      return (b.id || 0) - (a.id || 0);
    });

  const shown    = filtered.slice(0, visible);
  const hasMore  = visible < filtered.length;
  const actCount = [
    priceRange !== 0 || customMin !== '' || customMax !== '',
    minRating > 0,
    selVendors.length > 0,
    inStock,
    onSale,
    search !== '',
  ].filter(Boolean).length;

  const Sidebar = () => (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <FiSliders size={15} className="text-[#FFAC1C]" />
          <h2 className="font-extrabold text-gray-900 text-sm">Filters</h2>
          {actCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-[#FFAC1C] text-gray-900 text-[10px] font-bold flex items-center justify-center">{actCount}</span>
          )}
        </div>
        {actCount > 0 && <button onClick={clearAll} className="text-xs font-bold text-[#FFAC1C] hover:underline">Clear all</button>}
      </div>

      <div className="relative mb-5">
        <FiSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input value={search} onChange={e => { setSearch(e.target.value); setVisible(INITIAL); }}
          placeholder={`Search ${cat.name}...`}
          className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#FFAC1C] bg-gray-50 transition-colors" />
      </div>

      <Section title="Price Range" open={sPrice} onToggle={() => setSPrice(o => !o)}>
        <div className="space-y-2 mb-3">
          {PRICE_RANGES.map((r, i) => (
            <label key={r.label} className="flex items-center gap-2 cursor-pointer group">
              <input type="radio" name="price" checked={priceRange === i && !customMin && !customMax}
                onChange={() => { setPriceRange(i); setCustomMin(''); setCustomMax(''); setVisible(INITIAL); }}
                className="w-4 h-4 accent-[#FFAC1C]" />
              <span className={`text-sm ${priceRange === i && !customMin && !customMax ? 'font-bold text-[#FFAC1C]' : 'text-gray-600 group-hover:text-gray-900'}`}>{r.label}</span>
            </label>
          ))}
        </div>
        <p className="text-xs font-bold text-gray-500 mb-2">Custom (₦)</p>
        <div className="flex items-center gap-2">
          <input type="number" placeholder="Min" value={customMin}
            onChange={e => { setCustomMin(e.target.value); setPriceRange(0); setVisible(INITIAL); }}
            className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#FFAC1C] bg-gray-50" />
          <span className="text-gray-400 text-xs shrink-0">–</span>
          <input type="number" placeholder="Max" value={customMax}
            onChange={e => { setCustomMax(e.target.value); setPriceRange(0); setVisible(INITIAL); }}
            className="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#FFAC1C] bg-gray-50" />
        </div>
      </Section>

      <Section title="Customer Rating" open={sRating} onToggle={() => setSRating(o => !o)}>
        <div className="space-y-2.5">
          {[0, 4, 3, 2].map(r => (
            <label key={r} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name="rating" checked={minRating === r}
                onChange={() => { setMinRating(r); setVisible(INITIAL); }}
                className="w-4 h-4 accent-[#FFAC1C]" />
              {r === 0 ? (
                <span className="text-sm text-gray-600">Any Rating</span>
              ) : (
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(s => <AiFillStar key={s} size={13} className={s <= r ? 'text-[#fcd34d]' : 'text-gray-200'} />)}
                  <span className={`text-xs ml-1 ${minRating === r ? 'font-bold text-[#FFAC1C]' : 'text-gray-500'}`}>{r}.0 & up</span>
                </div>
              )}
            </label>
          ))}
        </div>
      </Section>

      {catVendors.length > 0 && (
        <Section title="Vendor" open={sVendor} onToggle={() => setSVendor(o => !o)}>
          <div className="space-y-2">
            {catVendors.map(v => (
              <label key={v.id} className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" checked={selVendors.includes(v.id)}
                  onChange={() => { toggleV(v.id); setVisible(INITIAL); }}
                  className="w-4 h-4 rounded accent-[#FFAC1C]" />
                <span className={`text-sm flex-1 ${selVendors.includes(v.id) ? 'font-bold text-[#FFAC1C]' : 'text-gray-600 group-hover:text-gray-900'}`}>{v.name}</span>
                <span className="text-xs text-gray-400">({allP.filter(p => p.vendorId === v.id && p.category === cat.name).length})</span>
              </label>
            ))}
          </div>
        </Section>
      )}

      <Section title="Availability" open={sAvail} onToggle={() => setSAvail(o => !o)}>
        <div className="space-y-2.5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={inStock} onChange={e => { setInStock(e.target.checked); setVisible(INITIAL); }} className="w-4 h-4 rounded accent-[#FFAC1C]" />
            <span className="text-sm text-gray-600">In Stock Only</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={onSale} onChange={e => { setOnSale(e.target.checked); setVisible(INITIAL); }} className="w-4 h-4 rounded accent-[#FFAC1C]" />
            <span className="text-sm text-gray-600">On Sale</span>
          </label>
        </div>
      </Section>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      {drawer && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setDrawer(false)} />
          <div className="relative ml-auto w-80 max-w-full h-full bg-white shadow-2xl overflow-y-auto p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-extrabold text-gray-900">Filters</h2>
              <button onClick={() => setDrawer(false)} className="p-1.5 rounded-lg hover:bg-gray-100"><FiX size={18} /></button>
            </div>
            <Sidebar />
            <button onClick={() => setDrawer(false)} className="w-full mt-6 py-3 bg-[#FFAC1C] text-gray-900 font-bold rounded-xl hover:bg-[#e09800] transition-colors">
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <nav className="flex items-center gap-1.5 py-4 text-xs text-gray-400">
          <Link to="/" className="hover:text-[#FFAC1C] transition-colors">Home</Link>
          <FiChevronRight size={11} />
          <span className="text-gray-700 font-semibold">{cat.name}</span>
        </nav>

        <div className="relative rounded-2xl overflow-hidden mb-8" style={{ minHeight: 200, background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}>
          <div className="px-8 md:px-12 py-10 relative z-10">
            <p className="text-xs font-extrabold uppercase tracking-widest mb-2" style={{ color: theme.accent }}>{cat.name} Collection</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-5">
              Up to 50% Off<br /><span style={{ color: theme.accent }}>{cat.name}</span>
            </h1>
            <div className="flex items-center gap-3">
              <Link to="/search">
                <button className="px-6 py-2.5 rounded-xl text-sm font-extrabold hover:opacity-90 active:scale-[0.97] transition-all"
                  style={{ backgroundColor: theme.accent, color: theme.from }}>Shop Now</button>
              </Link>
              <span className="text-white/60 text-sm">{cat.count?.toLocaleString()} products</span>
            </div>
          </div>
          {filtered[0] && (
            <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[40%]">
              <Img src={filtered[0].image} alt={cat.name} className="w-full h-full object-cover opacity-70"
                style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 35%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%)' }} />
            </div>
          )}
        </div>

        <div className="flex gap-6 items-start">
          <aside className="w-60 shrink-0 hidden lg:block">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
              <Sidebar />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
              <div className="flex items-center gap-2">
                <button onClick={() => setDrawer(true)}
                  className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:border-[#FFAC1C] transition-colors">
                  <FiFilter size={14} /> Filters
                  {actCount > 0 && <span className="w-4 h-4 rounded-full bg-[#FFAC1C] text-gray-900 text-[9px] font-bold flex items-center justify-center">{actCount}</span>}
                </button>
                <p className="text-sm text-gray-500"><span className="font-bold text-gray-900">{filtered.length}</span> products</p>
              </div>
              <div className="flex items-center gap-2">
                <select value={sort} onChange={e => { setSort(e.target.value); setVisible(INITIAL); }}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#FFAC1C] bg-white text-gray-700">
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setView('grid')} className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-[#FFAC1C] text-gray-900' : 'text-gray-400 hover:bg-gray-50'}`}><FiGrid size={15} /></button>
                  <button onClick={() => setView('list')} className={`p-2.5 transition-colors ${view === 'list' ? 'bg-[#FFAC1C] text-gray-900' : 'text-gray-400 hover:bg-gray-50'}`}><FiList size={15} /></button>
                </div>
              </div>
            </div>

            {actCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {priceRange !== 0 && !customMin && !customMax && (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#e09800] text-xs font-semibold rounded-full border border-[#fde9a0]">
                    {PRICE_RANGES[priceRange].label} <button onClick={() => setPriceRange(0)}><FiX size={11} /></button>
                  </span>
                )}
                {(customMin || customMax) && (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#e09800] text-xs font-semibold rounded-full border border-[#fde9a0]">
                    ₦{customMin||'0'} – ₦{customMax||'∞'} <button onClick={() => { setCustomMin(''); setCustomMax(''); }}><FiX size={11} /></button>
                  </span>
                )}
                {minRating > 0 && (
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#e09800] text-xs font-semibold rounded-full border border-[#fde9a0]">
                    {minRating}★ & up <button onClick={() => setMinRating(0)}><FiX size={11} /></button>
                  </span>
                )}
                {selVendors.map(vid => {
                  const v = allV.find(x => x.id === vid);
                  return v ? (
                    <span key={vid} className="flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#e09800] text-xs font-semibold rounded-full border border-[#fde9a0]">
                      {v.name} <button onClick={() => toggleV(vid)}><FiX size={11} /></button>
                    </span>
                  ) : null;
                })}
                {inStock && <span className="flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#e09800] text-xs font-semibold rounded-full border border-[#fde9a0]">In Stock <button onClick={() => setInStock(false)}><FiX size={11} /></button></span>}
                {onSale  && <span className="flex items-center gap-1.5 px-3 py-1 bg-[#fff8e6] text-[#e09800] text-xs font-semibold rounded-full border border-[#fde9a0]">On Sale <button onClick={() => setOnSale(false)}><FiX size={11} /></button></span>}
                <button onClick={clearAll} className="text-xs font-bold text-gray-400 hover:text-red-500 transition-colors px-1">Clear all</button>
              </div>
            )}

            {shown.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
                <FiSearch size={36} className="text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 font-semibold mb-2">No products match your filters.</p>
                <button onClick={clearAll} className="text-sm text-[#FFAC1C] hover:underline font-semibold">Clear all filters</button>
              </div>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {shown.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="space-y-3">
                {shown.map(p => (
                  <Link key={p.id} to={`/product/${p.id}`}>
                    <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:shadow-md hover:border-[#fde9a0] transition-all group">
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                        <Img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-[#FFAC1C] uppercase tracking-widest mb-0.5">{p.vendor}</p>
                        <h3 className="font-semibold text-gray-900 text-sm clamp-1 group-hover:text-[#FFAC1C] transition-colors">{p.name}</h3>
                        <div className="flex items-center gap-1 mt-1">
                          {[1,2,3,4,5].map(s => <AiFillStar key={s} size={11} className={s <= Math.round(p.rating) ? 'text-[#fcd34d]' : 'text-gray-200'} />)}
                          <span className="text-xs text-gray-400 ml-1">({p.reviews})</span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-extrabold text-gray-900">{fmt(p.price)}</p>
                        {p.originalPrice && <p className="text-xs text-gray-400 line-through">{fmt(p.originalPrice)}</p>}
                        {!p.inStock && <p className="text-xs text-red-500 mt-0.5">Out of stock</p>}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {hasMore && (
              <div className="flex justify-center mt-10">
                <button onClick={() => setVisible(v => v + INITIAL)}
                  className="px-10 py-3 border-2 border-[#fde9a0] rounded-full text-sm font-bold text-[#FFAC1C] hover:bg-[#FFAC1C] hover:text-gray-900 hover:border-[#FFAC1C] transition-all">
                  Load More ({filtered.length - visible} remaining)
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      <SharedFooter />
    </div>
  );
}
