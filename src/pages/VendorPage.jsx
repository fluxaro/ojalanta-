import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiSearch, FiChevronDown, FiChevronUp, FiSliders } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import { BsTruck } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import { vendors, products, categories } from '../data/mockData';

// ── helpers ──────────────────────────────────────────────────────────────────
function getVendorCategory(vendor) {
  const vp = products.filter(p => p.vendorId === vendor.id);
  if (!vp.length) return 'General';
  const freq = {};
  vp.forEach(p => { freq[p.category] = (freq[p.category] || 0) + 1; });
  return Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0];
}

function getVendorProducts(vendor) {
  return products.filter(p => p.vendorId === vendor.id);
}

const deliveryLabels = ['Next Day', '2-3 Days', '2-4 Days', '3-5 Days'];

const enriched = vendors.map((v, i) => ({
  ...v,
  category: getVendorCategory(v),
  vendorProducts: getVendorProducts(v),
  delivery: deliveryLabels[i % deliveryLabels.length],
}));

const categoryFilters = categories.map(c => ({
  name: c.name,
  count: enriched.filter(v => v.category === c.name).length,
})).filter(c => c.count > 0);

// ── component ─────────────────────────────────────────────────────────────────
export default function VendorPage() {
  const [search, setSearch] = useState('');
  const [selectedCats, setSelectedCats] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState('Top Rated');
  const [catOpen, setCatOpen] = useState(true);
  const [ratingOpen, setRatingOpen] = useState(true);
  const [shipsOpen, setShipsOpen] = useState(true);

  const toggleCat = cat =>
    setSelectedCats(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );

  const filtered = enriched
    .filter(v => {
      const matchSearch = !search || v.name.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCats.length === 0 || selectedCats.includes(v.category);
      const matchRating = v.rating >= minRating;
      return matchSearch && matchCat && matchRating;
    })
    .sort((a, b) => {
      if (sort === 'Top Rated') return b.rating - a.rating;
      if (sort === 'Most Sales') return b.sales - a.sales;
      if (sort === 'Most Products') return b.products - a.products;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-6 items-start">

          {/* ── SIDEBAR ── */}
          <aside className="w-64 shrink-0 hidden md:block">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">

              {/* Header */}
              <div className="flex items-center gap-2 mb-5">
                <FiSliders size={16} className="text-gray-700" />
                <h2 className="font-extrabold text-gray-900 text-base">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <p className="text-xs font-bold text-gray-500 mb-2">Search Vendors</p>
                <div className="relative">
                  <FiSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Vendor name..."
                    className="w-full pl-8 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#000666] transition-colors bg-gray-50"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <button
                  onClick={() => setCatOpen(o => !o)}
                  className="flex items-center justify-between w-full mb-3"
                >
                  <p className="text-sm font-extrabold text-gray-900">Categories</p>
                  {catOpen ? <FiChevronUp size={14} className="text-gray-500" /> : <FiChevronDown size={14} className="text-gray-500" />}
                </button>
                {catOpen && (
                  <div className="space-y-2.5">
                    {categoryFilters.map(({ name, count }) => (
                      <label key={name} className="flex items-center gap-2.5 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={selectedCats.includes(name)}
                          onChange={() => toggleCat(name)}
                          className="w-4 h-4 rounded border-gray-300 accent-[#000666]"
                        />
                        <span className={`text-sm transition-colors ${selectedCats.includes(name) ? 'font-bold text-[#000666]' : 'text-gray-600 group-hover:text-gray-900'}`}>
                          {name}
                        </span>
                        <span className="ml-auto text-xs text-gray-400">({count})</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="mb-6">
                <button
                  onClick={() => setRatingOpen(o => !o)}
                  className="flex items-center justify-between w-full mb-3"
                >
                  <p className="text-sm font-extrabold text-gray-900">Rating</p>
                  {ratingOpen ? <FiChevronUp size={14} className="text-gray-500" /> : <FiChevronDown size={14} className="text-gray-500" />}
                </button>
                {ratingOpen && (
                  <div className="space-y-2.5">
                    {[
                      { label: '5.0', value: 5 },
                      { label: '4.0 & Up', value: 4 },
                      { label: '3.0 & Up', value: 3 },
                    ].map(r => (
                      <label key={r.value} className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === r.value}
                          onChange={() => setMinRating(r.value)}
                          className="w-4 h-4 accent-[#000666]"
                        />
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map(s => (
                            <FiStar key={s} size={12} className={s <= r.value ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">{r.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Ships From */}
              <div className="mb-6">
                <button
                  onClick={() => setShipsOpen(o => !o)}
                  className="flex items-center justify-between w-full mb-3"
                >
                  <p className="text-sm font-extrabold text-gray-900">Ships From</p>
                  {shipsOpen ? <FiChevronUp size={14} className="text-gray-500" /> : <FiChevronDown size={14} className="text-gray-500" />}
                </button>
                {shipsOpen && (
                  <select className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#000666] bg-gray-50 text-gray-600">
                    <option>Any Location</option>
                    <option>Lagos</option>
                    <option>Abuja</option>
                    <option>Port Harcourt</option>
                    <option>Kano</option>
                  </select>
                )}
              </div>

              {/* Apply */}
              <button
                onClick={() => {}}
                className="w-full py-3 bg-[#000666] text-white rounded-xl font-bold text-sm hover:bg-indigo-900 transition-colors"
              >
                Apply Filters
              </button>

              {/* Clear */}
              {(selectedCats.length > 0 || minRating > 0 || search) && (
                <button
                  onClick={() => { setSelectedCats([]); setMinRating(0); setSearch(''); }}
                  className="w-full py-2 mt-2 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </aside>

          {/* ── MAIN CONTENT ── */}
          <div className="flex-1 min-w-0">

            {/* Header row */}
            <div className="flex items-start justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-gray-900">All Vendors</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  Showing 1–{filtered.length} of {enriched.length} vendors
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-sm text-gray-500">Sort by:</span>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#000666] bg-white text-gray-700"
                >
                  <option>Top Rated</option>
                  <option>Most Sales</option>
                  <option>Most Products</option>
                </select>
              </div>
            </div>

            {/* Empty state */}
            {filtered.length === 0 && (
              <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
                <FiSearch size={36} className="text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500 font-semibold">No vendors match your filters.</p>
                <button
                  onClick={() => { setSelectedCats([]); setMinRating(0); setSearch(''); }}
                  className="mt-3 text-sm text-[#000666] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            {/* Vendor cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(v => {
                const featuredItems = v.vendorProducts.slice(0, 3);
                const extraCount = v.vendorProducts.length - 3;

                return (
                  <Link key={v.id} to={`/vendor/${v.id}`}>
                    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-200 flex flex-col h-full">

                      {/* Banner with delivery badge */}
                      <div className="relative h-40 overflow-hidden bg-gray-100 shrink-0">
                        <img
                          src={v.cover || v.image}
                          alt={v.name}
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                        {/* Delivery badge */}
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 rounded-full shadow-sm">
                          <BsTruck size={12} className="text-[#000666]" />
                          <span className="text-[11px] font-bold text-gray-800">{v.delivery}</span>
                        </div>
                        {/* Logo overlapping */}
                        <div className="absolute -bottom-6 left-4 w-14 h-14 rounded-full bg-white border-2 border-white shadow-lg flex items-center justify-center text-[#000666] font-black text-base ring-1 ring-gray-100 overflow-hidden">
                          <span className="text-sm font-extrabold">{v.avatar}</span>
                        </div>
                      </div>

                      {/* Body */}
                      <div className="pt-8 px-4 pb-4 flex flex-col flex-1">
                        {/* Name + verified */}
                        <div className="flex items-center gap-1.5 mb-1">
                          <h3 className="font-extrabold text-gray-900 text-base leading-tight">{v.name}</h3>
                          {v.verified && <MdVerified size={15} className="text-emerald-500 shrink-0" />}
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-1.5 mb-2">
                          <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map(s => (
                              <FiStar key={s} size={12} className={s <= Math.round(v.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                            ))}
                          </div>
                          <span className="text-xs font-bold text-gray-700">({v.rating})</span>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-gray-500 leading-relaxed clamp-2 mb-4 flex-1">{v.description}</p>

                        {/* Featured items */}
                        {featuredItems.length > 0 && (
                          <div>
                            <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest mb-2">Featured Items</p>
                            <div className="flex items-center gap-2">
                              {featuredItems.map(p => (
                                <div key={p.id} className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                                </div>
                              ))}
                              {extraCount > 0 && (
                                <div className="w-14 h-14 rounded-xl bg-gray-100 border border-gray-100 flex items-center justify-center shrink-0">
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
          </div>
        </div>
      </div>

      <SharedFooter />
    </div>
  );
}
