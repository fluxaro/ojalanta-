import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiArrowLeft, FiStar, FiShield, FiPackage,
  FiTrendingUp, FiGrid, FiList, FiSearch
} from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { vendors, products } from '../data/mockData';

export default function VendorPage() {
  const { id } = useParams();
  const vendor = vendors.find(v => v.id === Number(id)) || vendors[0];
  const allVendorProducts = products.filter(p => p.vendorId === vendor.id);
  const displayProducts = allVendorProducts.length ? allVendorProducts : products.slice(0, 12);

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const [view, setView] = useState('grid');

  const filtered = displayProducts
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating')     return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-white">
      <SharedNav />

      {/* ── COVER BANNER ──────────────────────────────────────────────────── */}
      <div className="pt-16">
        <div className="relative h-52 md:h-64 overflow-hidden bg-gray-200">
          <img
            src={vendor.cover || vendor.image}
            alt={vendor.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
      </div>

      {/* ── STORE HEADER ──────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative -mt-12 mb-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-2xl bg-indigo-100 border-4 border-white shadow-md flex items-center justify-center text-[#000666] font-black text-xl shrink-0">
                {vendor.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold text-gray-900">
                    {vendor.name}
                  </h1>
                  {vendor.verified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                      <MdVerified size={12} /> Verified seller
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 mb-2">
                  <FiStar size={13} className="text-amber-400 fill-amber-400" />
                  <span className="text-sm font-semibold text-gray-700">{vendor.rating}</span>
                  <span className="text-sm text-gray-400">· {vendor.sales.toLocaleString()} sales</span>
                </div>
                <p className="text-sm text-gray-500 max-w-xl leading-relaxed">{vendor.description}</p>
              </div>

              {/* Stats */}
              <div className="flex gap-6 shrink-0 sm:ml-auto">
                {[
                  { Icon: FiPackage,    value: vendor.products,             label: 'Products' },
                  { Icon: FiTrendingUp, value: vendor.sales.toLocaleString(), label: 'Sales'    },
                  { Icon: FiStar,       value: vendor.rating,               label: 'Rating'   },
                ].map(({ Icon, value, label }) => (
                  <div key={label} className="text-center">
                    <Icon size={16} className="text-[#000666] mx-auto mb-1" />
                    <p className="text-base font-bold text-gray-900">{value}</p>
                    <p className="text-xs text-gray-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── BREADCRUMB ──────────────────────────────────────────────────── */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 mb-8">
          <Link to="/" className="hover:text-gray-700 transition-colors flex items-center gap-1">
            <FiArrowLeft size={12} /> Home
          </Link>
          <span>/</span>
          <span className="text-gray-600 font-medium">{vendor.name}</span>
        </nav>

        {/* ── TOOLBAR ─────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-7">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">{filtered.length}</span> products
          </p>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:w-52">
              <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#000666] transition-colors"
              />
            </div>
            {/* Sort */}
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-[#000666] bg-white text-gray-700 transition-colors"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rated</option>
            </select>
            {/* View toggle */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setView('grid')}
                className={`p-2 transition-colors ${view === 'grid' ? 'bg-[#000666] text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                <FiGrid size={15} />
              </button>
              <button onClick={() => setView('list')}
                className={`p-2 transition-colors ${view === 'list' ? 'bg-[#000666] text-white' : 'text-gray-400 hover:bg-gray-50'}`}>
                <FiList size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* ── PRODUCTS ────────────────────────────────────────────────────── */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <FiSearch size={36} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 font-medium">No products match your search.</p>
            <button onClick={() => setSearch('')}
              className="mt-4 text-sm text-[#000666] hover:underline">
              Clear search
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pb-16">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        ) : (
          <div className="space-y-3 pb-16">
            {filtered.map(p => (
              <Link key={p.id} to={`/product/${p.id}`}>
                <div className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:border-gray-200 hover:shadow-sm transition-all bg-white group">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-400 mb-0.5">{p.category}</p>
                    <h3 className="font-medium text-gray-900 text-sm clamp-1 group-hover:text-[#000666] transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      <FiStar size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-xs text-gray-500">{p.rating} ({p.reviews})</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-gray-900">${p.price}</p>
                    {p.originalPrice && (
                      <p className="text-xs text-gray-400 line-through">${p.originalPrice}</p>
                    )}
                    {!p.inStock && (
                      <p className="text-xs text-red-500 mt-0.5">Out of stock</p>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <SharedFooter />
    </div>
  );
}
