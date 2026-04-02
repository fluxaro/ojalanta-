import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiChevronRight, FiFilter, FiChevronDown } from 'react-icons/fi';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { categories as mockCategories, products as mockProducts, vendors as mockVendors } from '../data/mockData';
import { productsApi, vendorsApi } from '../api';

// Banner colours per category
const bannerThemes = {
  'Electronics':   { bg: 'from-[#0d1b5e] to-[#1a3a6e]', accent: '#4ade80' },
  'Fashion':       { bg: 'from-[#831843] to-[#be185d]',  accent: '#fbbf24' },
  'Home & Living': { bg: 'from-[#78350f] to-[#b45309]',  accent: '#86efac' },
  'Beauty':        { bg: 'from-[#4c1d95] to-[#7c3aed]',  accent: '#f9a8d4' },
  'Sports':        { bg: 'from-[#064e3b] to-[#059669]',  accent: '#fde68a' },
  'Books':         { bg: 'from-[#1e3a5f] to-[#0369a1]',  accent: '#fbbf24' },
  'Watches':       { bg: 'from-[#1c1917] to-[#44403c]',  accent: '#fcd34d' },
  'Food & Drinks': { bg: 'from-[#7f1d1d] to-[#b91c1c]',  accent: '#86efac' },
};

const INITIAL_COUNT = 8;

export default function CategoryPage() {
  const { id } = useParams();

  const [apiProducts, setApiProducts] = useState(null);
  const [apiVendors,  setApiVendors]  = useState(null);
  const [priceFilter, setPriceFilter] = useState('Any');
  const [ratingFilter, setRatingFilter] = useState('Any');
  const [vendorFilter, setVendorFilter] = useState('Any');
  const [sort,         setSort]         = useState('Newest');
  const [visible,      setVisible]      = useState(INITIAL_COUNT);
  const [openPill,     setOpenPill]     = useState(null);

  useEffect(() => {
    setVisible(INITIAL_COUNT);
    productsApi.getAll().then(r => setApiProducts(r?.data || r)).catch(() => {});
    vendorsApi.getAll().then(r => setApiVendors(r?.data || r)).catch(() => {});
  }, [id]);

  const allProducts = Array.isArray(apiProducts) && apiProducts.length ? apiProducts : mockProducts;
  const allVendors  = Array.isArray(apiVendors)  && apiVendors.length  ? apiVendors  : mockVendors;

  const category = mockCategories.find(c => c.id === Number(id)) || mockCategories[0];
  const theme    = bannerThemes[category.name] || bannerThemes['Electronics'];

  const vendorNames = [...new Set(allVendors.map(v => v.name).filter(Boolean))];

  // Filter + sort
  const filtered = allProducts
    .filter(p => p.category === category.name || p.categoryId === Number(id))
    .filter(p => {
      if (priceFilter === 'Under $50')   return p.price < 50;
      if (priceFilter === '$50–$150')    return p.price >= 50  && p.price <= 150;
      if (priceFilter === '$150–$300')   return p.price >= 150 && p.price <= 300;
      if (priceFilter === 'Over $300')   return p.price > 300;
      return true;
    })
    .filter(p => {
      if (ratingFilter === '4★ & Up') return p.rating >= 4;
      if (ratingFilter === '3★ & Up') return p.rating >= 3;
      return true;
    })
    .filter(p => vendorFilter === 'Any' || p.vendor === vendorFilter)
    .sort((a, b) => {
      if (sort === 'Price: Low')  return a.price - b.price;
      if (sort === 'Price: High') return b.price - a.price;
      if (sort === 'Top Rated')   return b.rating - a.rating;
      return (b.id || 0) - (a.id || 0);
    });

  // Fallback to all products if category has none
  const displayAll = filtered.length ? filtered : allProducts.slice(0, 20);
  const displayed  = displayAll.slice(0, visible);
  const hasMore    = visible < displayAll.length;

  const togglePill = key => setOpenPill(prev => prev === key ? null : key);

  const pills = [
    {
      key: 'price', label: 'Price',
      options: ['Any', 'Under $50', '$50–$150', '$150–$300', 'Over $300'],
      value: priceFilter, set: v => { setPriceFilter(v); setVisible(INITIAL_COUNT); setOpenPill(null); },
    },
    {
      key: 'rating', label: 'Review',
      options: ['Any', '4★ & Up', '3★ & Up'],
      value: ratingFilter, set: v => { setRatingFilter(v); setVisible(INITIAL_COUNT); setOpenPill(null); },
    },
    {
      key: 'vendor', label: 'Vendor',
      options: ['Any', ...vendorNames.slice(0, 6)],
      value: vendorFilter, set: v => { setVendorFilter(v); setVisible(INITIAL_COUNT); setOpenPill(null); },
    },
    {
      key: 'sort', label: 'Sort by',
      options: ['Newest', 'Price: Low', 'Price: High', 'Top Rated'],
      value: sort, set: v => { setSort(v); setOpenPill(null); },
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">

        {/* ── BREADCRUMB ── */}
        <nav className="flex items-center gap-1.5 py-4 text-xs text-gray-400">
          <Link to="/" className="hover:text-[#000666] transition-colors">Home</Link>
          <FiChevronRight size={11} />
          <Link to="/category/1" className="hover:text-[#000666] transition-colors">Categories</Link>
          <FiChevronRight size={11} />
          <span className="text-gray-700 font-semibold">{category.name}</span>
        </nav>

        {/* ── PROMO BANNER ── */}
        <div className={`relative rounded-2xl overflow-hidden bg-gradient-to-r ${theme.bg} mb-6`} style={{ minHeight: 200 }}>
          <div className="flex items-center justify-between h-full px-10 py-8">
            {/* Left text */}
            <div className="max-w-xs z-10">
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: theme.accent }}>
                Best Deals
              </p>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
                Grab Upto 50% Off<br />On Selected<br />{category.name}
              </h1>
              <Link to="/search">
                <button className="px-6 py-2.5 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-[0.97]"
                  style={{ backgroundColor: theme.accent, color: '#0d1b5e' }}>
                  Buy Now
                </button>
              </Link>
            </div>

            {/* Right — product image */}
            <div className="hidden md:block absolute right-0 top-0 bottom-0 w-[45%]">
              {displayAll[0] && (
                <img
                  src={displayAll[0].image}
                  alt={category.name}
                  className="w-full h-full object-cover opacity-80"
                  style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 30%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 30%)' }}
                />
              )}
            </div>
          </div>
        </div>

        {/* ── FILTER PILLS ROW ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-4 py-3 mb-6 flex items-center gap-2 flex-wrap relative">
          {pills.map(pill => (
            <div key={pill.key} className="relative">
              <button
                onClick={() => togglePill(pill.key)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                  pill.value !== 'Any' && pill.value !== 'Newest'
                    ? 'bg-[#000666] text-white border-[#000666]'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-[#000666] hover:text-[#000666]'
                }`}
              >
                {pill.label}
                {pill.value !== 'Any' && pill.value !== 'Newest' && (
                  <span className="opacity-75">: {pill.value}</span>
                )}
                <FiChevronDown size={12} className={`transition-transform ${openPill === pill.key ? 'rotate-180' : ''}`} />
              </button>
              {openPill === pill.key && (
                <div className="absolute top-full left-0 mt-1.5 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-30 min-w-[160px]">
                  {pill.options.map(opt => (
                    <button key={opt} onClick={() => pill.set(opt)}
                      className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                        pill.value === opt ? 'text-[#000666] font-bold bg-indigo-50' : 'text-gray-600 hover:bg-gray-50'
                      }`}>
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* All Filters */}
          <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-gray-200 text-gray-600 hover:border-[#000666] hover:text-[#000666] transition-all ml-1">
            <FiFilter size={12} /> All Filters
          </button>

          {/* Result count */}
          <span className="ml-auto text-xs text-gray-400 hidden sm:block">
            {displayAll.length} products
          </span>
        </div>

        {/* ── SECTION HEADING ── */}
        <h2 className="text-xl font-extrabold text-gray-900 mb-5">
          {category.name} For You!
        </h2>

        {/* ── PRODUCT GRID ── */}
        {displayed.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400 font-semibold">No products found in this category.</p>
            <Link to="/search" className="mt-3 inline-block text-sm text-[#000666] hover:underline">Browse all products</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayed.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}

        {/* ── LOAD MORE ── */}
        {hasMore && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setVisible(v => v + INITIAL_COUNT)}
              className="px-10 py-3 border-2 border-gray-300 rounded-full text-sm font-bold text-gray-700 hover:border-[#000666] hover:text-[#000666] transition-all"
            >
              Load More
            </button>
          </div>
        )}

      </main>

      <SharedFooter />
    </div>
  );
}
