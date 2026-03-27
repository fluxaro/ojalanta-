import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockData';

const sortOptions = ['Most Relevant', 'Price: Low to High', 'Price: High to Low', 'Newest Arrivals'];
const categoryFilters = ['Mobile Devices', 'Accessories', 'Smart Home'];
const vendorFilters = ['ElectroLuxe', 'Apex Tech', 'Global Gadgets'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [sort, setSort] = useState('Most Relevant');
  const [priceMax, setPriceMax] = useState(500);

  const results = products.filter(p => {
    const match = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.category.toLowerCase().includes(q.toLowerCase());
    return match && p.price <= priceMax;
  }).sort((a, b) => {
    if (sort === 'Price: Low to High') return a.price - b.price;
    if (sort === 'Price: High to Low') return b.price - a.price;
    if (sort === 'Best Rated') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="min-h-screen bg-[#f8f9fa]" style={{ color: '#191c1d' }}>
      <SharedNav />

      <main className="pt-[57px] pb-20 max-w-7xl mx-auto px-6">
        {/* Header */}
        <header className="pt-10 mb-10">
          <nav className="flex text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 gap-2">
            <Link to="/" className="hover:text-[#000666] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-600">Search Results</span>
          </nav>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-[#000666]">
                {results.length} results{q ? ` for '${q}'` : ''}
              </h1>
              <p className="text-slate-500 mt-2 text-sm">Showing top curated products from verified global vendors.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-slate-500">Sort by:</span>
              <select value={sort} onChange={e => setSort(e.target.value)}
                className="bg-white border border-slate-200 text-sm font-semibold rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#006b5c]/30 cursor-pointer text-slate-700">
                {sortOptions.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar */}
          <aside className="w-full lg:w-60 flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 flex flex-col gap-7 sticky top-20 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-lg text-[#000666]">Filters</h3>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">Categories</label>
                <div className="flex flex-col gap-2.5">
                  {categoryFilters.map((cat, i) => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" defaultChecked={i === 0}
                        className="rounded text-[#006b5c] focus:ring-[#006b5c] w-4 h-4 border-slate-300" />
                      <span className={`text-sm font-medium ${i === 0 ? 'text-[#000666]' : 'text-slate-500'} group-hover:text-[#006b5c] transition-colors`}>{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">Price Range</label>
                <input type="range" min={0} max={500} value={priceMax} onChange={e => setPriceMax(Number(e.target.value))}
                  className="w-full accent-[#006b5c] h-1.5 rounded-lg cursor-pointer" />
                <div className="flex justify-between text-xs font-semibold text-[#000666] mt-2">
                  <span>$0</span><span>$2,500+</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">Vendors</label>
                <div className="flex flex-col gap-2.5">
                  {vendorFilters.map(v => (
                    <label key={v} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="rounded text-[#006b5c] focus:ring-[#006b5c] w-4 h-4 border-slate-300" />
                      <span className="text-sm font-medium text-slate-500 group-hover:text-[#000666] transition-colors">{v}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full bg-[#006b5c] text-white py-3 rounded-xl font-bold text-sm hover:bg-teal-700 transition-colors">
                Apply Filters
              </button>
            </div>
          </aside>

          {/* Grid */}
          <section className="flex-grow">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {results.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>

            {/* Empty state */}
            <div className="mt-16 p-12 bg-white rounded-2xl border-2 border-dashed border-slate-200 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 shadow-sm">
                <FiSearch size={26} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-[#000666] mb-2">Looking for something else?</h3>
              <p className="text-slate-500 mt-2 max-w-md mx-auto text-sm">Try adjusting your filters or search terms for broader results, or reach out to our Concierge for custom sourcing.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button onClick={() => { setQ(''); setPriceMax(500); }}
                  className="bg-white border border-slate-300 text-[#000666] px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors">
                  Clear All Filters
                </button>
                <button className="bg-[#000666] text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-indigo-900 transition-colors">
                  Contact Concierge
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
