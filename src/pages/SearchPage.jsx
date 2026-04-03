import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  FiSearch, FiChevronDown, FiChevronUp, FiX,
  FiGrid, FiList, FiChevronLeft, FiChevronRight, FiTruck
} from 'react-icons/fi';
import { AiFillStar } from 'react-icons/ai';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { products as mockProducts, vendors as mockVendors, categories as mockCategories } from '../data/mockData';
import { productsApi, vendorsApi, categoriesApi } from '../api';
import { useLocale } from '../context/LocaleContext';
import Img from '../components/ui/Img';

const PER_PAGE = 12;

// ── Collapsible sidebar section ───────────────────────────────────────────────
function FilterSection({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0">
      <button onClick={() => setOpen(o => !o)}
        className="flex items-center justify-between w-full mb-3 group">
        <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">{title}</p>
        {open ? <FiChevronUp size={14} className="text-gray-400" /> : <FiChevronDown size={14} className="text-gray-400" />}
      </button>
      {open && children}
    </div>
  );
}

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [q,            setQ]            = useState(searchParams.get('q') || '');
  const [activeTab,    setActiveTab]    = useState('products');
  const [sort,         setSort]         = useState('Best Match');
  const [view,         setView]         = useState('grid');
  const [page,         setPage]         = useState(1);

  // Filters
  const [selectedCats,     setSelectedCats]     = useState([]);
  const [priceMin,         setPriceMin]         = useState('');
  const [priceMax,         setPriceMax]         = useState('');
  const [brandSearch,      setBrandSearch]      = useState('');
  const [selectedBrands,   setSelectedBrands]   = useState([]);
  const [minRating,        setMinRating]        = useState(0);
  const [inStockOnly,      setInStockOnly]      = useState(false);

  // API data — start with mock data immediately so page never shows blank
  const [apiProducts,   setApiProducts]   = useState(mockProducts);
  const [apiVendors,    setApiVendors]    = useState(mockVendors);
  const [apiCategories, setApiCategories] = useState(mockCategories);
  const [loading,       setLoading]       = useState(false);

  useEffect(() => {
    categoriesApi.getAll()
      .then(r => { const d = r?.data || r; if (Array.isArray(d) && d.length) setApiCategories(d); })
      .catch(() => {});
    vendorsApi.getAll()
      .then(r => { const d = r?.data || r; if (Array.isArray(d) && d.length) setApiVendors(d); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    // Always show mock data first, then try to enrich from API
    setPage(1);
    if (!q.trim()) {
      // No query — just use mock, optionally refresh from API
      productsApi.getAll()
        .then(r => { const d = r?.data || r; if (Array.isArray(d) && d.length) setApiProducts(d); })
        .catch(() => {});
      return;
    }
    // Has query — show loading only briefly
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 3000); // max 3s loading
    productsApi.search(q)
      .then(r => { const d = r?.data || r; if (Array.isArray(d) && d.length) setApiProducts(d); })
      .catch(() => {})
      .finally(() => { clearTimeout(timer); setLoading(false); });
    return () => clearTimeout(timer);
  }, [q]);

  const allProducts   = Array.isArray(apiProducts)   && apiProducts.length   ? apiProducts   : mockProducts;
  const allVendors    = Array.isArray(apiVendors)     && apiVendors.length    ? apiVendors    : mockVendors;
  const allCategories = Array.isArray(apiCategories)  && apiCategories.length ? apiCategories : mockCategories;

  // Unique brands from vendors
  const brands = [...new Set(allVendors.map(v => v.name).filter(Boolean))];
  const filteredBrands = brands.filter(b => !brandSearch || b.toLowerCase().includes(brandSearch.toLowerCase()));

  const toggleCat   = c => setSelectedCats(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c]);
  const toggleBrand = b => setSelectedBrands(p => p.includes(b) ? p.filter(x => x !== b) : [...p, b]);

  // Active filter tags
  const activeTags = [
    ...selectedCats.map(c => ({ label: `Category: ${c}`, clear: () => toggleCat(c) })),
    ...selectedBrands.map(b => ({ label: `Brand: ${b}`, clear: () => toggleBrand(b) })),
    ...(minRating > 0 ? [{ label: `Rating: ${minRating}+ Stars`, clear: () => setMinRating(0) }] : []),
    ...(inStockOnly ? [{ label: 'In Stock', clear: () => setInStockOnly(false) }] : []),
  ];

  const clearAll = () => { setSelectedCats([]); setSelectedBrands([]); setMinRating(0); setInStockOnly(false); setPriceMin(''); setPriceMax(''); };

  // Filter + sort products
  const filtered = allProducts
    .filter(p => {
      const matchQ     = !q || p.name?.toLowerCase().includes(q.toLowerCase()) || p.category?.toLowerCase().includes(q.toLowerCase());
      const matchCat   = selectedCats.length === 0 || selectedCats.includes(p.category);
      const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.vendor);
      const matchMin   = !priceMin || p.price >= Number(priceMin);
      const matchMax   = !priceMax || p.price <= Number(priceMax);
      const matchRat   = p.rating >= minRating;
      const matchStock = !inStockOnly || p.inStock;
      return matchQ && matchCat && matchBrand && matchMin && matchMax && matchRat && matchStock;
    })
    .sort((a, b) => {
      if (sort === 'Price: Low')  return a.price - b.price;
      if (sort === 'Price: High') return b.price - a.price;
      if (sort === 'Top Rated')   return b.rating - a.rating;
      if (sort === 'Newest')      return (b.id || 0) - (a.id || 0);
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated  = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const goPage     = p => { setPage(Math.max(1, Math.min(p, totalPages))); window.scrollTo(0, 0); };
  const { fmt, t } = useLocale();

  // Vendor search results
  const vendorResults = allVendors.filter(v =>
    !q || v.name?.toLowerCase().includes(q.toLowerCase()) || v.description?.toLowerCase().includes(q.toLowerCase())
  );

  // Category results
  const catResults = allCategories.filter(c =>
    !q || c.name?.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 py-4 text-xs text-gray-400">
          <Link to="/" className="hover:text-orange-600 transition-colors">{t('home')}</Link>
          <FiChevronRight size={11} />
          <span className="text-gray-700 font-semibold">Search Results</span>
        </nav>

        {/* Heading */}
        <div className="mb-5">
          <h1 className="text-2xl font-extrabold text-gray-900">
            {q ? `Results for "${q}"` : 'All Products'}
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Showing {filtered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length} results
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-gray-200 mb-6">
          {[
            { key: 'products',   label: `Products (${filtered.length})`  },
            { key: 'vendors',    label: `Vendors (${vendorResults.length})` },
            { key: 'categories', label: `Categories (${catResults.length})` },
          ].map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)}
              className={`px-5 py-3 text-sm font-bold border-b-2 -mb-px transition-colors ${
                activeTab === t.key ? 'border-orange-600 text-orange-600' : 'border-transparent text-gray-400 hover:text-gray-700'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── PRODUCTS TAB ── */}
        {activeTab === 'products' && (
          <div className="flex gap-6 items-start">

            {/* Sidebar */}
            <aside className="w-56 shrink-0 hidden md:block">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-extrabold text-gray-900 text-sm flex items-center gap-1.5">
                    <FiSearch size={13} className="text-gray-500" /> Filters
                  </h2>
                  {activeTags.length > 0 && (
                    <button onClick={clearAll} className="text-xs font-semibold text-orange-600 hover:underline">Clear All</button>
                  )}
                </div>

                {/* Category */}
                <FilterSection title="Category">
                  <div className="space-y-2">
                    {allCategories.slice(0, 6).map(c => (
                      <label key={c.id || c.name} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" checked={selectedCats.includes(c.name)}
                          onChange={() => { toggleCat(c.name); setPage(1); }}
                          className="w-4 h-4 rounded border-gray-300 accent-[#ea580c]" />
                        <span className={`text-sm flex-1 ${selectedCats.includes(c.name) ? 'font-bold text-orange-600' : 'text-gray-600 group-hover:text-gray-900'}`}>
                          {c.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* Price Range */}
                <FilterSection title="Price Range">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 flex-1 border border-gray-200 rounded-lg px-2 py-1.5 bg-gray-50">
                      <span className="text-xs text-gray-400">$</span>
                      <input type="number" placeholder="Min" value={priceMin}
                        onChange={e => { setPriceMin(e.target.value); setPage(1); }}
                        className="w-full text-xs outline-none bg-transparent text-gray-700" />
                    </div>
                    <span className="text-gray-400 text-xs">–</span>
                    <div className="flex items-center gap-1 flex-1 border border-gray-200 rounded-lg px-2 py-1.5 bg-gray-50">
                      <span className="text-xs text-gray-400">$</span>
                      <input type="number" placeholder="Max" value={priceMax}
                        onChange={e => { setPriceMax(e.target.value); setPage(1); }}
                        className="w-full text-xs outline-none bg-transparent text-gray-700" />
                    </div>
                  </div>
                </FilterSection>

                {/* Brand */}
                <FilterSection title="Brand">
                  <div className="relative mb-2">
                    <FiSearch size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input value={brandSearch} onChange={e => setBrandSearch(e.target.value)}
                      placeholder="Search brands"
                      className="w-full pl-7 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-orange-600" />
                  </div>
                  <div className="space-y-2 max-h-36 overflow-y-auto scroll-hide">
                    {filteredBrands.slice(0, 8).map(b => (
                      <label key={b} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" checked={selectedBrands.includes(b)}
                          onChange={() => { toggleBrand(b); setPage(1); }}
                          className="w-4 h-4 rounded border-gray-300 accent-[#ea580c]" />
                        <span className={`text-sm flex-1 ${selectedBrands.includes(b) ? 'font-bold text-orange-600' : 'text-gray-600'}`}>{b}</span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* Rating */}
                <FilterSection title="Rating">
                  <div className="space-y-2">
                    {[5, 4, 3].map(r => (
                      <label key={r} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="rating" checked={minRating === r}
                          onChange={() => { setMinRating(r); setPage(1); }}
                          className="w-4 h-4 accent-[#ea580c]" />
                        <div className="flex items-center gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <AiFillStar key={s} size={13} className={s <= r ? 'text-amber-400' : 'text-gray-300'} />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">& Up</span>
                      </label>
                    ))}
                  </div>
                </FilterSection>

                {/* Availability */}
                <FilterSection title="Availability" defaultOpen={true}>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={inStockOnly} onChange={e => { setInStockOnly(e.target.checked); setPage(1); }}
                        className="w-4 h-4 rounded border-gray-300 accent-[#ea580c]" />
                      <span className="text-sm text-gray-600">In Stock</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={!inStockOnly} onChange={e => { setInStockOnly(!e.target.checked); setPage(1); }}
                        className="w-4 h-4 rounded border-gray-300 accent-[#ea580c]" />
                      <span className="text-sm text-gray-600">Out of Stock</span>
                    </label>
                  </div>
                </FilterSection>

                <button className="w-full py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm hover:bg-orange-700 transition-colors mt-2">
                  {t('browse')}
                </button>
              </div>
            </aside>

            {/* Results */}
            <div className="flex-1 min-w-0">

              {/* Toolbar */}
              <div className="flex items-center justify-between mb-4 gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Sort by:</span>
                  <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}
                    className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:border-orange-600">
                    {['Best Match', 'Price: Low', 'Price: High', 'Top Rated', 'Newest'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                  <button onClick={() => setView('grid')}
                    className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-orange-600 text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                    <FiGrid size={15} />
                  </button>
                  <button onClick={() => setView('list')}
                    className={`p-2.5 transition-colors ${view === 'list' ? 'bg-orange-600 text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                    <FiList size={15} />
                  </button>
                </div>
              </div>

              {/* Active filter tags */}
              {activeTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeTags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-orange-50 text-orange-600 text-xs font-semibold rounded-full border border-orange-100">
                      {tag.label}
                      <button onClick={tag.clear} className="hover:text-red-500 transition-colors">
                        <FiX size={11} />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Empty */}
              {loading ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 opacity-50 pointer-events-none">
                  {paginated.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              ) : paginated.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                  <FiSearch size={36} className="text-gray-200 mx-auto mb-4" />
                  <p className="text-gray-500 font-semibold mb-2">No products found</p>
                  <button onClick={clearAll} className="text-sm text-orange-600 hover:underline">Clear all filters</button>
                </div>
              ) : view === 'grid' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {paginated.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              ) : (
                <div className="space-y-3">
                  {paginated.map(p => (
                    <Link key={p.id} to={`/product/${p.id}`}>
                      <div className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md transition-shadow group">
                        <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                          <Img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] font-bold text-orange-600 uppercase tracking-widest mb-0.5">{p.vendor}</p>
                          <h3 className="font-bold text-gray-900 text-sm clamp-2 group-hover:text-orange-600 transition-colors">{p.name}</h3>
                          <div className="flex items-center gap-1 mt-1 mb-2">
                            {[1,2,3,4,5].map(s => <AiFillStar key={s} size={11} className={s <= Math.round(p.rating) ? 'text-amber-400' : 'text-gray-300'} />)}
                            <span className="text-xs text-gray-400 ml-1">({p.reviews})</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-500">
                            <FiTruck size={11} className="text-emerald-500" />
                            Delivery by Thu, Oct 24
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-extrabold text-gray-900 text-lg">{fmt(p.price)}</p>
                          {p.originalPrice && <p className="text-xs text-gray-400 line-through">{fmt(p.originalPrice)}</p>}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-1.5 mt-10">
                  <button onClick={() => goPage(page - 1)} disabled={page === 1}
                    className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-colors">
                    <FiChevronLeft size={16} />
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1)
                    .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                    .reduce((acc, p, idx, arr) => {
                      if (idx > 0 && p - arr[idx - 1] > 1) acc.push('...');
                      acc.push(p);
                      return acc;
                    }, [])
                    .map((p, i) =>
                      p === '...' ? (
                        <span key={`d${i}`} className="w-10 h-10 flex items-center justify-center text-gray-400 text-sm">…</span>
                      ) : (
                        <button key={p} onClick={() => goPage(p)}
                          className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                            page === p ? 'bg-orange-600 text-white shadow-md' : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                          }`}>
                          {p}
                        </button>
                      )
                    )}
                  <button onClick={() => goPage(page + 1)} disabled={page === totalPages}
                    className="w-10 h-10 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-colors">
                    <FiChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── VENDORS TAB ── */}
        {activeTab === 'vendors' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {vendorResults.length === 0 ? (
              <div className="col-span-3 text-center py-20 text-gray-400">No vendors found.</div>
            ) : vendorResults.map(v => (
              <Link key={v.id} to={`/vendor/${v.id}`}>
                <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
                  <div className="h-32 overflow-hidden bg-gray-100">
                    <Img src={v.cover || v.image} alt={v.name} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 text-sm mb-1">{v.name}</h3>
                    <p className="text-xs text-gray-500 clamp-2">{v.description}</p>
                    <div className="flex items-center gap-1 mt-2">
                      {[1,2,3,4,5].map(s => <AiFillStar key={s} size={11} className={s <= Math.round(v.rating) ? 'text-amber-400' : 'text-gray-300'} />)}
                      <span className="text-xs text-gray-400 ml-1">{v.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* ── CATEGORIES TAB ── */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {catResults.length === 0 ? (
              <div className="col-span-4 text-center py-20 text-gray-400">No categories found.</div>
            ) : catResults.map((c, i) => (
              <Link key={c.id || i} to={`/category/${c.id || i + 1}`}>
                <div className="bg-white rounded-2xl border border-gray-100 p-5 text-center hover:border-orange-200 hover:shadow-md transition-all group">
                  <p className="font-bold text-gray-900 text-sm group-hover:text-orange-600 transition-colors">{c.name}</p>
                  {c.count && <p className="text-xs text-gray-400 mt-1">{c.count.toLocaleString()} products</p>}
                </div>
              </Link>
            ))}
          </div>
        )}

      </main>

      <SharedFooter />
    </div>
  );
}
