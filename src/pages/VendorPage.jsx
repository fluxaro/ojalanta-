import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiSearch, FiChevronDown, FiChevronUp, FiSliders, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import { BsTruck } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import { vendors, products, categories } from '../data/mockData';

function getVendorCategory(vendor) {
  const vp = products.filter(p => p.vendorId === vendor.id);
  if (!vp.length) return 'General';
  const freq = {};
  vp.forEach(p => { freq[p.category] = (freq[p.category] || 0) + 1; });
  return Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
}

const deliveryLabels = ['Next Day', '2-3 Days', '2-4 Days', '3-5 Days'];

const enriched = vendors.map((v, i) => ({
  ...v,
  category: getVendorCategory(v),
  vendorProducts: products.filter(p => p.vendorId === v.id),
  delivery: deliveryLabels[i % deliveryLabels.length],
}));

const categoryFilters = categories.map(c => ({
  name: c.name,
  count: enriched.filter(v => v.category === c.name).length,
})).filter(c => c.count > 0);

const PER_PAGE = 9;

export default function VendorPage() {
  const [search,       setSearch]       = useState('');
  const [selectedCats, setSelectedCats] = useState([]);
  const [minRating,    setMinRating]    = useState(0);
  const [sort,         setSort]         = useState('Top Rated');
  const [catOpen,      setCatOpen]      = useState(true);
  const [ratingOpen,   setRatingOpen]   = useState(true);
  const [shipsOpen,    setShipsOpen]    = useState(true);
  const [page,         setPage]         = useState(1);

  const toggleCat = cat =>
    setSelectedCats(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);

  const allFiltered = enriched
    .filter(v => {
      const matchSearch = !search || v.name.toLowerCase().includes(search.toLowerCase());
      const matchCat    = selectedCats.length === 0 || selectedCats.includes(v.category);
      const matchRating = v.rating >= minRating;
      return matchSearch && matchCat && matchRating;
    })
    .sort((a, b) => {
      if (sort === 'Top Rated')     return b.rating - a.rating;
      if (sort === 'Most Sales')    return b.sales - a.sales;
      if (sort === 'Most Products') return b.products - a.products;
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(allFiltered.length / PER_PAGE));
  const filtered   = allFiltered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goPage = p => { setPage(Math.max(1, Math.min(p, totalPages))); window.scrollTo(0, 0); };

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-6 items-start">

          {/* ── SIDEBAR ── */}
          <aside className="w-60 shrink-0 hidden md:block">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">

              <div className="flex items-center gap-2 mb-5">
                <FiSliders size={15} className="text-gray-600" />
                <h2 className="font-extrabold text-gray-900 text-sm">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-5">
                <p className="text-xs font-bold text-gray-500 mb-2">Search Vendors</p>
                <div className="relative">
                  <FiSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                    placeholder="Vendor name..."
                    className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-600 transition-colors bg-gray-50" />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-5 border-t border-gray-100 pt-4">
                <button onClick={() => setCatOpen(o => !o)} className="flex items-center justify-between w-full mb-3">
                  <p className="text-sm font-bold text-gray-900">Categories</p>
                  {catOpen ? <FiChevronUp size={13} className="text-gray-400" /> : <FiChevronDown size={13} className="text-gray-400" />}
                </button>
                {catOpen && (
                  <div className="space-y-2">
                    {categoryFilters.map(({ name, count }) => (
                      <label key={name} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" checked={selectedCats.includes(name)}
                          onChange={() => { toggleCat(name); setPage(1); }}
                          className="w-4 h-4 rounded border-gray-300 accent-orange-600" />
                        <span className={`text-sm flex-1 ${selectedCats.includes(name) ? 'font-bold text-orange-600' : 'text-gray-600'}`}>
                          {name}
                        </span>
                        <span className="text-xs text-gray-400">({count})</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="mb-5 border-t border-gray-100 pt-4">
                <button onClick={() => setRatingOpen(o => !o)} className="flex items-center justify-between w-full mb-3">
                  <p className="text-sm font-bold text-gray-900">Rating</p>
                  {ratingOpen ? <FiChevronUp size={13} className="text-gray-400" /> : <FiChevronDown size={13} className="text-gray-400" />}
                </button>
                {ratingOpen && (
                  <div className="space-y-2.5">
                    {[{ label: '5.0', value: 5 }, { label: '4.0 & Up', value: 4 }, { label: '3.0 & Up', value: 3 }].map(r => (
                      <label key={r.value} className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="rating" checked={minRating === r.value}
                          onChange={() => { setMinRating(r.value); setPage(1); }}
                          className="w-4 h-4 accent-orange-600" />
                        <div className="flex items-center gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <FiStar key={s} size={11} className={s <= r.value ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{r.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Ships From */}
              <div className="mb-5 border-t border-gray-100 pt-4">
                <button onClick={() => setShipsOpen(o => !o)} className="flex items-center justify-between w-full mb-3">
                  <p className="text-sm font-bold text-gray-900">Ships From</p>
                  {shipsOpen ? <FiChevronUp size={13} className="text-gray-400" /> : <FiChevronDown size={13} className="text-gray-400" />}
                </button>
                {shipsOpen && (
                  <select className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-orange-600 bg-gray-50 text-gray-600">
                    <option>Any Location</option>
                    <option>Lagos</option>
                    <option>Abuja</option>
                    <option>Port Harcourt</option>
                    <option>Kano</option>
                  </select>
                )}
              </div>

              <button className="w-full py-2.5 bg-orange-600 text-white rounded-xl font-bold text-sm hover:bg-orange-700 transition-colors">
                Apply Filters
              </button>
              {(selectedCats.length > 0 || minRating > 0 || search) && (
                <button onClick={() => { setSelectedCats([]); setMinRating(0); setSearch(''); setPage(1); }}
                  className="w-full py-2 mt-1.5 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors">
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* ── MAIN ── */}
          <div className="flex-1 min-w-0">

            {/* Header */}
            <div className="flex items-start justify-between mb-5 gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-gray-900">All Vendors</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Showing {allFiltered.length === 0 ? 0 : (page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, allFiltered.length)} of {allFiltered.length} vendors
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-orange-600 bg-white text-gray-700">
                  <option>Top Rated</option>
                  <option>Most Sales</option>
                  <option>Most Products</option>
                </select>
              </div>
            </div>

            {/* Empty */}
            {filtered.length === 0 && (
              <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
                <FiSearch size={36} className="text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 font-semibold">No vendors match your filters.</p>
                <button onClick={() => { setSelectedCats([]); setMinRating(0); setSearch(''); setPage(1); }}
                  className="mt-3 text-sm text-orange-600 hover:underline">Clear filters</button>
              </div>
            )}

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(v => {
                const featuredItems = v.vendorProducts.slice(0, 3);
                const extraCount    = v.vendorProducts.length - 3;
                return (
                  <Link key={v.id} to={`/vendor/${v.id}`}>
                    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-200 flex flex-col h-full">

                      {/* Banner */}
                      <div className="relative h-44 overflow-hidden bg-gray-100 shrink-0">
                        <img src={v.cover || v.image} alt={v.name}
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                        {/* Delivery badge */}
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-orange-600 text-white px-2.5 py-1 rounded-full text-[11px] font-bold shadow">
                          <BsTruck size={11} />
                          {v.delivery}
                        </div>
                        {/* Avatar — sits inside banner bottom-left, no overlap */}
                        <div className="absolute bottom-3 left-4 w-12 h-12 rounded-xl overflow-hidden border-2 border-white/80 shadow-lg bg-orange-100 flex items-center justify-center">
                          {v.image
                            ? <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                            : <span className="text-orange-700 font-black text-sm">{v.avatar}</span>
                          }
                        </div>
                        {/* Vendor name on banner */}
                        <div className="absolute bottom-3 left-20 right-3">
                          <p className="text-white font-extrabold text-sm leading-tight clamp-1 drop-shadow">{v.name}</p>
                          {v.verified && (
                            <span className="inline-flex items-center gap-0.5 text-emerald-300 text-[10px] font-bold">
                              <MdVerified size={10} /> Verified
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Body */}
                      <div className="px-4 py-4 flex flex-col flex-1">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <h3 className="font-extrabold text-gray-900 text-base leading-tight">{v.name}</h3>
                          {v.verified && <MdVerified size={14} className="text-emerald-500 shrink-0" />}
                        </div>

                        <div className="flex items-center gap-1 mb-2">
                          {[1,2,3,4,5].map(s => (
                            <FiStar key={s} size={12} className={s <= Math.round(v.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                          ))}
                          <span className="text-xs font-bold text-gray-600 ml-1">({v.rating})</span>
                        </div>

                        <p className="text-xs text-gray-500 leading-relaxed clamp-2 mb-4 flex-1">{v.description}</p>

                        {/* Featured items */}
                        {featuredItems.length > 0 && (
                          <div>
                            <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Featured Items</p>
                            <div className="flex items-center gap-2">
                              {featuredItems.map(p => (
                                <div key={p.id} className="w-[52px] h-[52px] rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                                </div>
                              ))}
                              {extraCount > 0 && (
                                <div className="w-[52px] h-[52px] rounded-xl bg-gray-100 border border-gray-100 flex items-center justify-center shrink-0">
                                  <span className="text-xs font-bold text-gray-500">+{extraCount}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* ── PAGINATION ── */}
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
                      <span key={`dot-${i}`} className="w-10 h-10 flex items-center justify-center text-gray-400 text-sm">…</span>
                    ) : (
                      <button key={p} onClick={() => goPage(p)}
                        className={`w-10 h-10 rounded-xl text-sm font-bold transition-colors ${
                          page === p
                            ? 'bg-orange-600 text-white shadow-md'
                            : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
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
      </div>

      <SharedFooter />
    </div>
  );
}
