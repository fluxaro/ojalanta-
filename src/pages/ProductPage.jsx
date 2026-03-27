import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronRight, FiMinus, FiPlus, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { MdVerified, MdLocalShipping } from 'react-icons/md';
import { BsShieldCheck, BsBagPlus } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { products, vendors } from '../data/mockData';
import { useCart } from '../context/CartContext';

const tabs = ['Product Details', 'Shipping & Returns', 'Customer Reviews (48)'];

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id)) || products[0];
  const vendor = vendors.find(v => v.id === product.vendorId) || vendors[0];
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]" style={{ color: '#191c1d' }}>
      <SharedNav />

      <main className="pt-[57px] pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 py-6 text-xs font-bold uppercase tracking-widest text-slate-400">
          <Link to="/" className="hover:text-[#000666] transition-colors">Home</Link>
          <FiChevronRight size={12} />
          <Link to="/category/1" className="hover:text-[#000666] transition-colors">Living Room</Link>
          <FiChevronRight size={12} />
          <span className="text-slate-600">Ceramics</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-7 space-y-5">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 shadow-sm border border-slate-100">
              <div className="absolute top-5 left-5 z-10">
                <span className="bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-widest uppercase border border-white/30 shadow-sm text-[#000666]">
                  Handcrafted
                </span>
              </div>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {[0,1,2,3].map((_, i) => (
                <div key={i} className={`flex-shrink-0 w-20 aspect-square rounded-xl overflow-hidden border-2 cursor-pointer ${i === 0 ? 'border-[#000666]' : 'border-transparent hover:border-slate-300'} transition-all`}>
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-5 flex flex-col">
            <div className="mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-[#006b5c] text-[11px] font-bold tracking-wide">
                <MdVerified size={13} /> OFFICIAL VENDOR
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#000666] leading-tight mb-5">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-slate-800">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-lg text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>
              {discount && (
                <span className="bg-red-100 text-red-600 px-2.5 py-1 rounded-lg text-xs font-bold">-{discount}%</span>
              )}
            </div>

            {/* Vendor card */}
            <div className="p-5 rounded-2xl bg-white border border-slate-100 mb-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-[#000666] font-bold text-sm">
                    {vendor.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Sold by</p>
                    <Link to={`/vendor/${vendor.id}`} className="text-sm font-bold text-[#000666] hover:text-indigo-700 transition-colors">{vendor.name}</Link>
                  </div>
                </div>
                <Link to={`/vendor/${vendor.id}`}>
                  <button className="px-4 py-2 text-xs font-bold text-[#006b5c] border border-teal-200 rounded-xl hover:bg-teal-50 transition-colors">
                    Visit Store
                  </button>
                </Link>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                A masterpiece of intentional asymmetry. Hand-thrown in our Ojalanta studio, this piece features 48 concentric ripples symbolizing time and patience.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm mb-8">
              <BsBagPlus size={16} className="text-[#006b5c]" />
              <span className="font-medium text-slate-700">12 items left in stock</span>
            </div>

            {/* Actions */}
            <div className="space-y-4 mt-auto">
              <div className="flex items-center gap-4">
                <div className="inline-flex items-center bg-slate-100 rounded-xl p-1">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center text-[#000666] hover:bg-white rounded-lg transition-all">
                    <FiMinus size={15} />
                  </button>
                  <span className="w-12 text-center font-bold text-[#000666]">{qty}</span>
                  <button onClick={() => setQty(q => q + 1)} className="w-10 h-10 flex items-center justify-center text-[#000666] hover:bg-white rounded-lg transition-all">
                    <FiPlus size={15} />
                  </button>
                </div>
                <AnimatePresence mode="wait">
                  <motion.button key={added ? 'added' : 'add'}
                    initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    onClick={handleAdd}
                    className={`flex-1 font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 ${added ? 'bg-teal-100 text-[#006b5c]' : 'bg-[#006b5c] text-white hover:bg-teal-700 shadow-lg shadow-teal-100'}`}>
                    <BsBagPlus size={18} />
                    {added ? 'Added to Cart ✓' : 'Add to Cart'}
                  </motion.button>
                </AnimatePresence>
              </div>
              <button onClick={handleBuyNow} className="w-full bg-[#000666] text-white font-bold py-4 px-6 rounded-xl hover:bg-indigo-900 active:scale-95 transition-all shadow-lg shadow-indigo-100">
                Buy it Now
              </button>
              <p className="text-center text-[10px] uppercase tracking-[0.2em] text-slate-400 py-1">
                Free shipping on orders over $500
              </p>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-20 border-t border-slate-200 pt-10">
          <div className="flex gap-8 border-b border-slate-200 mb-8">
            {tabs.map((tab, i) => (
              <button key={tab} onClick={() => setActiveTab(i)}
                className={`pb-4 text-sm font-bold tracking-wide transition-colors ${activeTab === i ? 'border-b-2 border-[#000666] text-[#000666]' : 'text-slate-400 hover:text-[#000666]'}`}>
                {tab}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              {activeTab === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
                  <div>
                    <h3 className="font-bold text-lg mb-5 text-[#000666]">Specifications</h3>
                    <dl className="space-y-3 text-sm">
                      {[['Material', 'Obsidian Clay, Matte Glaze'], ['Dimensions', '12" H x 8" W'], ['Weight', '4.2 lbs'], ['Care', 'Hand wash only']].map(([k, v]) => (
                        <div key={k} className="flex justify-between py-3 border-b border-slate-100">
                          <dt className="text-slate-400">{k}</dt>
                          <dd className="font-semibold text-slate-700">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-5 text-[#000666]">The Artisan's Vision</h3>
                    <p className="text-slate-500 leading-relaxed text-sm italic">
                      "This vase is an exploration of the coastline at dusk. Each ridge is hand-pressed to capture the rhythm of the tide, ensuring that no two pieces are ever truly identical."
                    </p>
                  </div>
                </div>
              )}
              {activeTab === 1 && (
                <div className="space-y-4 max-w-xl">
                  <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100">
                    <MdLocalShipping size={20} className="text-[#006b5c] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">Free shipping on orders over $500</p>
                      <p className="text-slate-500 text-xs mt-1">Standard delivery 5–7 business days.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-slate-100">
                    <BsShieldCheck size={20} className="text-[#006b5c] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">30-day returns</p>
                      <p className="text-slate-500 text-xs mt-1">Returns accepted within 30 days of delivery in original condition.</p>
                    </div>
                  </div>
                </div>
              )}
              {activeTab === 2 && (
                <div className="space-y-4 max-w-2xl">
                  {[{ name: 'Alex M.', rating: 5, text: 'Absolutely stunning piece. The craftsmanship is exceptional.' }, { name: 'Sarah K.', rating: 5, text: 'Arrived beautifully packaged. Exactly as described.' }, { name: 'James R.', rating: 4, text: 'Very good quality. Packaging was excellent and arrived on time.' }].map((r, i) => (
                    <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-[#000666] font-bold text-xs">{r.name[0]}</div>
                        <div>
                          <span className="font-bold text-sm text-slate-800">{r.name}</span>
                          <div className="flex gap-0.5 mt-0.5">
                            {[...Array(r.rating)].map((_, j) => <span key={j} className="text-[#006b5c] text-xs">★</span>)}
                          </div>
                        </div>
                      </div>
                      <p className="text-slate-500 text-sm">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Related */}
        <section className="mt-24">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#000666]">Curated for You</h2>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                <FiArrowLeft size={16} className="text-slate-600" />
              </button>
              <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors">
                <FiArrowRight size={16} className="text-slate-600" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      </main>

      <SharedFooter />
    </div>
  );
}
