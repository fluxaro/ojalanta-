import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiStar, FiPackage, FiTrendingUp, FiGrid, FiList, FiSearch } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import Img from '../components/ui/Img';
import { vendors as mockVendors, products as mockProducts } from '../data/mockData';
import { vendorsApi, productsApi } from '../api';
import { useLocale } from '../context/LocaleContext';

export default function VendorStorePage() {
  const { id } = useParams();
  const { fmt } = useLocale();

  const [apiVendor,   setApiVendor]   = useState(null);
  const [apiProducts, setApiProducts] = useState(null);

  useEffect(() => {
    Promise.all([
      vendorsApi.getById(id).then(r => setApiVendor(r?.data || r)).catch(() => {}),
      productsApi.getAll().then(r => setApiProducts(r?.data || r)).catch(() => {}),
    ]);
  }, [id]);

  const vendor = apiVendor || mockVendors.find(v => v.id === Number(id)) || mockVendors[0];
  const allProducts = Array.isArray(apiProducts) && apiProducts.length ? apiProducts : mockProducts;
  const vendorProducts = allProducts.filter(p => p.vendorId === Number(id) || p.vendorId === vendor?.id);
  const displayProducts = vendorProducts.length ? vendorProducts : mockProducts.filter(p => p.vendorId === Number(id));

  const [search, setSearch]   = useState('');
  const [sort, setSort]       = useState('default');
  const [view, setView]       = useState('grid');
  const [activeCategory, setActiveCategory] = useState('All');

  // Derive unique categories from this vendor's products
  const categories = ['All', ...Array.from(new Set(displayProducts.map(p => p.category).filter(Boolean)))];

  const filtered = displayProducts
    .filter(p => activeCategory === 'All' || p.category === activeCategory)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating')     return b.rating - a.rating;
      return 0;
    });

  // Group filtered products by category for section view
  const grouped = categories
    .filter(c => c !== 'All')
    .map(cat => ({
      category: cat,
      products: filtered.filter(p => p.category === cat),
    }))
    .filter(g => g.products.length > 0);

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      {/* ── COVER BANNER ── */}
      <div className="relative h-56 md:h-72 overflow-hidden bg-orange-100">
        <Img src={vendor.cover || vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── STORE HEADER — logo overlays banner ── */}
        <div className="relative -mt-16 mb-8 z-10">
          <div className="bg-white rounded-2xl border border-orange-100 shadow-lg p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-6">

              {/* Logo overlapping banner */}
              <div className="w-24 h-24 rounded-2xl bg-orange-50 border-4 border-white shadow-xl flex items-center justify-center text-orange-600 font-black text-2xl shrink-0 overflow-hidden -mt-14 ring-2 ring-orange-100">
                <Img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-2xl font-extrabold text-gray-900">{vendor.name}</h1>
                  {vendor.verified && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      <MdVerified size={13} /> Verified
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 mb-2">
                  {[1,2,3,4,5].map(s => (
                    <FiStar key={s} size={13} className={s <= Math.round(vendor.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />
                  ))}
                  <span className="text-sm font-bold text-gray-700 ml-1">{vendor.rating}</span>
                  <span className="text-sm text-gray-400">· {vendor.sales.toLocaleString()} sales</span>
                </div>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xl">{vendor.description}</p>
              </div>

              {/* Stats */}
              <div className="flex gap-6 shrink-0 sm:ml-auto">
                {[
                  { Icon: FiPackage,    value: vendor.products,               label: 'Products' },
                  { Icon: FiTrendingUp, value: vendor.sales.toLocaleString(),  label: 'Sales'    },
                  { Icon: FiStar,       value: vendor.rating,                  label: 'Rating'   },
                ].map(({ Icon, value, label }) => (
                  <div key={label} className="text-center">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center mx-auto mb-1">
                      <Icon size={16} className="text-orange-600" />
                    </div>
                    <p className="text-base font-extrabold text-gray-900">{value}</p>
                    <p className="text-xs text-gray-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BREADCRUMB ── */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
          <Link to="/" className="hover:text-orange-600 transition-colors flex items-center gap-1">
            <FiArrowLeft size={12} /> Home
          </Link>
          <span>/</span>
          <Link to="/vendors" className="hover:text-orange-600 transition-colors">Vendors</Link>
          <span>/</span>
          <span className="text-gray-700 font-semibold">{vendor.name}</span>
        </nav>

        {/* ── CATEGORY TABS ── */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto scroll-hide pb-1">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-200'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600'
              }`}>
              {cat}
            </button>
          ))}
        </div>

        {/* ── TOOLBAR ── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <p className="text-sm text-gray-500">
            <span className="font-bold text-gray-900">{filtered.length}</span> products
            {activeCategory !== 'All' && <span className="text-orange-600 font-semibold"> in {activeCategory}</span>}
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-52">
              <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 transition-colors bg-white" />
            </div>
            <select value={sort} onChange={e => setSort(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-orange-400 bg-white text-gray-700">
              <option value="default">Default</option>
              <option value="price-asc">Price ↑</option>
              <option value="price-desc">Price ↓</option>
              <option value="rating">Best Rated</option>
            </select>
            <div className="flex border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setView('grid')} className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-orange-600 text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                <FiGrid size={15} />
              </button>
              <button onClick={() => setView('list')} className={`p-2.5 transition-colors ${view === 'list' ? 'bg-orange-600 text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                <FiList size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* ── PRODUCTS — sectioned by category ── */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
            <FiSearch size={36} className="text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No products found.</p>
            <button onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="mt-4 text-sm text-orange-600 hover:underline">Clear filters</button>
          </div>
        ) : activeCategory !== 'All' ? (
          /* Single category — flat grid/list */
          view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pb-16">
              {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          ) : (
            <div className="space-y-3 pb-16">
              {filtered.map(p => (
                <Link key={p.id} to={`/product/${p.id}`}>
                  <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl hover:shadow-md hover:border-orange-200 transition-all group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                      <Img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-orange-500 font-bold mb-0.5">{p.category}</p>
                      <h3 className="font-semibold text-gray-900 text-sm clamp-1 group-hover:text-orange-600 transition-colors">{p.name}</h3>
                      <div className="flex items-center gap-1 mt-1">
                        <FiStar size={11} className="text-amber-400 fill-amber-400" />
                        <span className="text-xs text-gray-500">{p.rating} ({p.reviews})</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-extrabold text-gray-900">{fmt(p.price)}</p>
                      {p.originalPrice && <p className="text-xs text-gray-400 line-through">{fmt(p.originalPrice)}</p>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )
        ) : (
          /* All categories — sectioned */
          <div className="space-y-12 pb-16">
            {grouped.map(({ category, products: catProducts }) => (
              <section key={category}>
                {/* Section header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-1 h-6 rounded-full bg-orange-500" />
                    <h2 className="text-lg font-extrabold text-gray-900">{category}</h2>
                    <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
                      {catProducts.length} items
                    </span>
                  </div>
                  <button onClick={() => setActiveCategory(category)}
                    className="text-sm font-bold text-orange-600 hover:underline">
                    View all →
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {catProducts.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <SharedFooter />
    </div>
  );
}
