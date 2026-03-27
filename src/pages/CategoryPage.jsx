import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiHeart } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import { AiFillStar } from 'react-icons/ai';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data/mockData';

const catProducts = [
  { label: 'Kitchenware', name: 'Lunar Surface Vase', price: '$245', vendor: 'Terra & Form Studio', badge: 'Verified Artist', badgeVerified: true, bg: 'bg-amber-50', emoji: '🏺' },
  { label: 'Furniture', name: 'Kona Walnut Plinth', price: '$1,180', vendor: 'Atelier Ojalanta', badge: 'Limited Run', badgeVerified: false, bg: 'bg-stone-100', emoji: '🪵' },
  { label: 'Textiles', name: 'Obsidian Wool Throw', price: '$320', vendor: 'Nordic Craft Collective', badge: null, bg: 'bg-slate-200', emoji: '🧶' },
  { label: 'Candles', name: 'Travertine Scent Bowl', price: '$85', vendor: "Senteur d'Or", badge: 'Top Rated', badgeVerified: true, bg: 'bg-stone-50', emoji: '🕯️' },
  { label: 'Art', name: 'Horizon No. 4 Original', price: '$4,200', vendor: 'Studio Elena Vance', badge: null, bg: 'bg-amber-100', emoji: '🎨' },
  { label: 'Glass', name: 'Amber Vessel Trio', price: '$190', vendor: 'Kindred Glass Co.', badge: null, bg: 'bg-amber-50', emoji: '🫙' },
];

const vendorFilters = ['Nordic Craft Collective', 'Atelier Ojalanta', 'Terra & Form'];

export default function CategoryPage() {
  const { id } = useParams();
  const category = categories.find(c => c.id === Number(id)) || categories[0];
  const categoryProducts = products.filter(p => p.category === category.name);
  const displayProducts = categoryProducts.length >= 6 ? categoryProducts : products.slice(0, 12);
  const [priceMax, setPriceMax] = useState(5000);
  const [selectedVendors, setSelectedVendors] = useState(['Atelier Ojalanta']);
  const [sort, setSort] = useState('Newest Arrivals');
  const [page, setPage] = useState(1);

  const toggleVendor = v => setSelectedVendors(prev => prev.includes(v) ? prev.filter(x => x !== v) : [...prev, v]);

  return (
    <div className="min-h-screen bg-[#f8f9fa]" style={{ color: '#191c1d' }}>
      <SharedNav />

      <main className="pt-[57px] pb-20 max-w-7xl mx-auto px-6">
        {/* Banner */}
        <section className="relative h-[240px] w-full rounded-2xl overflow-hidden my-8">
          <div className="absolute inset-0 bg-gradient-to-r from-[#000666]/80 via-[#000666]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-amber-800/40 to-stone-700/40" />
          <div className="absolute inset-0 flex flex-col justify-center px-12">
            <span className="text-teal-300 text-xs uppercase tracking-[0.2em] mb-3 font-bold">Curated Collections</span>
            <h1 className="text-white text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              Artisanal Living
            </h1>
            <p className="text-white/75 max-w-md leading-relaxed">
              Discover unique, handcrafted pieces from world-class independent designers and heritage workshops.
            </p>
          </div>
        </section>

        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <aside className="w-full md:w-60 flex-shrink-0">
            <div className="sticky top-20 space-y-8">
              {/* Account nav */}
              <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="font-bold text-base text-[#000666] mb-4">My Account</h3>
                <nav className="flex flex-col gap-1">
                  {[
                    { label: 'Orders', icon: '📦', to: '/dashboard' },
                    { label: 'Saved Items', icon: '❤️', to: '/dashboard' },
                    { label: 'Categories', icon: '⊞', to: '/category/1', active: true },
                  ].map(item => (
                    <Link key={item.label} to={item.to}
                      className={`flex items-center gap-3 p-3 rounded-xl text-sm font-semibold transition-all ${item.active ? 'bg-indigo-50 text-[#000666]' : 'text-slate-500 hover:bg-slate-50 hover:text-[#000666]'}`}>
                      <span>{item.icon}</span> {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Filters */}
              <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-6">
                <div>
                  <label className="block text-xs font-bold text-[#000666] mb-3 uppercase tracking-wider">Price Range</label>
                  <input type="range" min={50} max={5000} value={priceMax} onChange={e => setPriceMax(Number(e.target.value))}
                    className="w-full h-1.5 rounded-lg cursor-pointer accent-[#006b5c]" />
                  <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold">
                    <span>$50</span><span>$5,000+</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#000666] mb-3 uppercase tracking-wider">Vendors</label>
                  <div className="space-y-2.5">
                    {vendorFilters.map(v => (
                      <label key={v} className="flex items-center group cursor-pointer">
                        <input type="checkbox" checked={selectedVendors.includes(v)} onChange={() => toggleVendor(v)}
                          className="rounded border-slate-300 text-[#006b5c] focus:ring-[#006b5c] w-4 h-4 mr-3" />
                        <span className="text-sm text-slate-500 group-hover:text-[#000666] transition-colors">{v}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#000666] mb-3 uppercase tracking-wider">Rating</label>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4].map(i => <AiFillStar key={i} size={15} className="text-[#006b5c]" />)}
                    <AiFillStar size={15} className="text-slate-300" />
                    <span className="text-xs text-slate-400 ml-1">& Up</span>
                  </div>
                </div>

                <button className="w-full py-3 bg-slate-100 text-[#000666] rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-slate-200 transition-colors">
                  Clear Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Products */}
          <section className="flex-1">
            <div className="flex items-center justify-between mb-7">
              <div className="flex items-baseline gap-2">
                <h2 className="text-2xl font-bold text-[#000666]">Found Objects</h2>
                <span className="text-slate-400 text-sm">(1,248 items)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider hidden sm:block">Sort By:</span>
                <select value={sort} onChange={e => setSort(e.target.value)}
                  className="bg-white border border-slate-200 rounded-xl text-sm font-semibold text-[#000666] focus:outline-none focus:ring-2 focus:ring-[#006b5c]/20 py-2.5 px-4 shadow-sm">
                  {['Newest Arrivals', 'Price: Low to High', 'Price: High to Low', 'Popularity'].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {displayProducts.map((item, i) => (
                <ProductCard key={item.id} product={item} index={i} />
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-14 flex justify-center items-center gap-2">
              <button className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors text-[#000666]">
                <FiChevronLeft size={18} />
              </button>
              {[1, 2, 3].map(p => (
                <button key={p} onClick={() => setPage(p)}
                  className={`w-11 h-11 flex items-center justify-center rounded-xl font-bold text-sm transition-colors ${page === p ? 'bg-[#000666] text-white' : 'bg-white border border-slate-200 hover:bg-slate-50 text-[#000666]'}`}>
                  {p}
                </button>
              ))}
              <span className="px-2 text-slate-400 font-bold">...</span>
              <button className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-[#000666] font-bold text-sm transition-colors">12</button>
              <button className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-slate-200 hover:bg-slate-50 transition-colors text-[#000666]">
                <FiChevronRight size={18} />
              </button>
            </div>
          </section>
        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
