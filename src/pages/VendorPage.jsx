import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiSearch, FiPackage, FiTrendingUp, FiChevronRight } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import {
  MdOutlineElectricBolt, MdOutlineCheckroom, MdOutlineWeekend,
  MdOutlineSpa, MdOutlineFitnessCenter, MdOutlineMenuBook,
  MdOutlineWatch, MdOutlineCoffee
} from 'react-icons/md';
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

const CATEGORY_META = {
  'Electronics':   { Icon: MdOutlineElectricBolt, color: '#2563eb', bg: '#eff6ff' },
  'Fashion':       { Icon: MdOutlineCheckroom,    color: '#db2777', bg: '#fdf2f8' },
  'Home & Living': { Icon: MdOutlineWeekend,      color: '#d97706', bg: '#fffbeb' },
  'Beauty':        { Icon: MdOutlineSpa,          color: '#7c3aed', bg: '#f5f3ff' },
  'Sports':        { Icon: MdOutlineFitnessCenter,color: '#059669', bg: '#ecfdf5' },
  'Books':         { Icon: MdOutlineMenuBook,     color: '#0369a1', bg: '#f0f9ff' },
  'Watches':       { Icon: MdOutlineWatch,        color: '#374151', bg: '#f9fafb' },
  'Food & Drinks': { Icon: MdOutlineCoffee,       color: '#b45309', bg: '#fffbeb' },
};

const enriched = vendors.map(v => ({
  ...v,
  category: getVendorCategory(v),
  vendorProducts: products.filter(p => p.vendorId === v.id),
}));

const SECTIONS = categories
  .map(cat => ({
    ...cat,
    meta: CATEGORY_META[cat.name] || { Icon: MdOutlineElectricBolt, color: '#6366f1', bg: '#eef2ff' },
    vendors: enriched.filter(v => v.category === cat.name),
  }))
  .filter(s => s.vendors.length > 0);

function VendorCard({ v }) {
  const featured = v.vendorProducts.slice(0, 3);
  const extra    = v.vendorProducts.length - 3;
  return (
    <Link to={`/vendor/${v.id}`}>
      <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#FFAC1C]/40 hover:shadow-lg transition-all duration-200 flex flex-col h-full">
        <div className="relative h-36 overflow-hidden bg-gray-100 shrink-0">
          <img src={v.cover || v.image} alt={v.name}
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          {v.verified && (
            <span className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              <MdVerified size={10} /> Verified
            </span>
          )}
          <div className="absolute bottom-2.5 left-3 right-3">
            <p className="text-white font-extrabold text-sm leading-tight clamp-1 drop-shadow">{v.name}</p>
          </div>
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(s => (
                <FiStar key={s} size={11} className={s <= Math.round(v.rating) ? 'text-[#FFAC1C] fill-[#FFAC1C]' : 'text-gray-200'} />
              ))}
              <span className="text-xs font-bold text-gray-700 ml-1">{v.rating}</span>
            </div>
            <span className="text-[10px] text-gray-400">{v.sales.toLocaleString()} sales</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed clamp-2 mb-3 flex-1">{v.description}</p>
          <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
            <span className="flex items-center gap-1"><FiPackage size={11} className="text-[#FFAC1C]" /> {v.products} products</span>
            <span className="flex items-center gap-1"><FiTrendingUp size={11} className="text-[#FFAC1C]" /> {v.sales.toLocaleString()} sold</span>
          </div>
          {featured.length > 0 && (
            <div className="flex items-center gap-1.5">
              {featured.map(p => (
                <div key={p.id} className="w-11 h-11 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-100">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
              ))}
              {extra > 0 && (
                <div className="w-11 h-11 rounded-lg bg-gray-100 border border-gray-100 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-gray-500">+{extra}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export default function VendorPage() {
  const [search,     setSearch]     = useState('');
  const [activeTab,  setActiveTab]  = useState('All');

  const tabs = ['All', ...SECTIONS.map(s => s.name)];

  const visibleSections = SECTIONS
    .filter(s => activeTab === 'All' || s.name === activeTab)
    .map(s => ({
      ...s,
      vendors: s.vendors.filter(v =>
        !search || v.name.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter(s => s.vendors.length > 0);

  const totalVendors = enriched.filter(v =>
    !search || v.name.toLowerCase().includes(search.toLowerCase())
  ).length;

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      {/* Hero */}
      <div style={{ backgroundColor: '#FFAC1C' }} className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-1">All Vendors</h1>
          <p className="text-gray-800 text-sm mb-6">{totalVendors} verified sellers across {SECTIONS.length} categories</p>
          <div className="relative max-w-md">
            <FiSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search vendors..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-white/50 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-300 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Category tab bar */}
      <div className="bg-white border-b border-gray-100 sticky top-[100px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-1 overflow-x-auto scroll-hide py-2">
            {tabs.map(tab => {
              const sec = SECTIONS.find(s => s.name === tab);
              const meta = sec?.meta;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
                    activeTab === tab
                      ? 'bg-[#FFAC1C] text-gray-900'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {meta && (
                    <span style={{ color: activeTab === tab ? '#374151' : meta.color }}>
                      <meta.Icon size={15} />
                    </span>
                  )}
                  {tab}
                  {sec && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      activeTab === tab ? 'bg-black/10 text-gray-900' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {sec.vendors.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-14">
        {visibleSections.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-2xl border border-gray-100">
            <FiSearch size={36} className="text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-semibold">No vendors found for "{search}"</p>
            <button onClick={() => setSearch('')} className="mt-3 text-sm text-[#FFAC1C] hover:underline">Clear search</button>
          </div>
        ) : visibleSections.map(section => {
          const { Icon, color, bg } = section.meta;
          return (
            <section key={section.name}>
              {/* Section header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: bg }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-gray-900">{section.name}</h2>
                    <p className="text-xs text-gray-400">{section.vendors.length} {section.vendors.length === 1 ? 'store' : 'stores'} · {section.count?.toLocaleString()} products</p>
                  </div>
                </div>
                <Link
                  to={`/category/${section.id}`}
                  className="flex items-center gap-1 text-sm font-semibold text-[#FFAC1C] hover:underline shrink-0"
                >
                  Browse {section.name} <FiChevronRight size={14} />
                </Link>
              </div>

              {/* Vendor cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {section.vendors.map(v => <VendorCard key={v.id} v={v} />)}
              </div>
            </section>
          );
        })}
      </div>

      <SharedFooter />
    </div>
  );
}
