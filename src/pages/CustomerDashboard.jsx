import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiUser, FiHeart, FiSettings, FiChevronRight } from 'react-icons/fi';
import { MdOutlineCheckCircle, MdOutlineLocalShipping } from 'react-icons/md';
import { BsClockHistory } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';

const mockOrders = [
  { id: '#OJ-2847', product: 'Wireless Pro Headphones X1', vendor: 'Chukwuemeka Tech Hub', price: 299, status: 'delivered', date: 'Mar 20, 2026', emoji: '⚡' },
  { id: '#OJ-2831', product: 'Vitamin C Glow Serum', vendor: 'Zainab Beauty Lounge', price: 65, status: 'shipped', date: 'Mar 24, 2026', emoji: '✨' },
  { id: '#OJ-2819', product: 'Ankara Print Tote Bag', vendor: 'Adaeze Fashion House', price: 189, status: 'processing', date: 'Mar 26, 2026', emoji: '👗' },
];

const statusConfig = {
  delivered: { label: 'Delivered', color: 'text-[#006b5c] bg-teal-100', icon: <MdOutlineCheckCircle size={13} /> },
  shipped: { label: 'Shipped', color: 'text-blue-600 bg-blue-100', icon: <MdOutlineLocalShipping size={13} /> },
  processing: { label: 'Processing', color: 'text-amber-600 bg-amber-100', icon: <BsClockHistory size={12} /> },
};

const tabs = [
  { id: 'orders', label: 'Orders', icon: <FiPackage size={16} /> },
  { id: 'profile', label: 'Profile', icon: <FiUser size={16} /> },
  { id: 'wishlist', label: 'Wishlist', icon: <FiHeart size={16} /> },
  { id: 'settings', label: 'Settings', icon: <FiSettings size={16} /> },
];

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="min-h-screen bg-[#f8f9fa]" style={{ color: '#191c1d' }}>
      <SharedNav />

      <main className="pt-[57px] pb-20 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-5 py-10 border-b border-slate-200 mb-8">
          <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-[#000666] text-2xl font-black">A</div>
          <div>
            <h1 className="text-2xl font-bold text-[#000666]">Emeka Okafor</h1>
            <p className="text-slate-400 text-sm">Customer since Jan 2025 · 12 orders</p>
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-56 shrink-0">
            <nav className="bg-white rounded-2xl p-2 space-y-1 border border-slate-100 shadow-sm">
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activeTab === tab.id ? 'bg-indigo-50 text-[#000666]' : 'text-slate-500 hover:bg-slate-50 hover:text-[#000666]'
                  }`}>
                  {tab.icon} {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {activeTab === 'orders' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="font-bold text-lg text-[#000666] mb-6">My Orders</h2>
                <div className="space-y-4">
                  {mockOrders.map((order, i) => {
                    const status = statusConfig[order.status];
                    return (
                      <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                        className="bg-white rounded-2xl p-5 flex items-center gap-5 border border-slate-100 hover:shadow-sm transition-all">
                        <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center text-2xl shrink-0">{order.emoji}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-slate-400 text-xs font-mono">{order.id}</span>
                            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${status.color}`}>
                              {status.icon} {status.label}
                            </span>
                          </div>
                          <p className="font-semibold text-slate-800 text-sm truncate">{order.product}</p>
                          <p className="text-slate-400 text-xs mt-0.5">{order.vendor} · {order.date}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-black text-[#000666]">${order.price}</p>
                          <button className="text-[#006b5c] text-xs font-bold mt-1 flex items-center gap-0.5 hover:text-teal-700 transition-colors">
                            Details <FiChevronRight size={11} />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="font-bold text-lg text-[#000666] mb-6">Profile</h2>
                <div className="bg-white rounded-2xl p-6 space-y-5 max-w-lg border border-slate-100 shadow-sm">
                  {[['Full Name', 'text', 'Emeka Okafor'], ['Email', 'email', 'emeka@example.com'], ['Phone', 'tel', '+234 801 000 0000']].map(([label, type, val]) => (
                    <div key={label}>
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">{label}</label>
                      <input type={type} defaultValue={val}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#006b5c]/30 focus:border-[#006b5c] transition-all" />
                    </div>
                  ))}
                  <button className="px-6 py-3 bg-[#000666] hover:bg-indigo-900 rounded-xl text-white text-sm font-bold transition-colors">
                    Save Changes
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'wishlist' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <FiHeart size={28} className="text-[#000666]" />
                </div>
                <h3 className="text-lg font-bold text-[#000666] mb-2">Your wishlist is empty</h3>
                <p className="text-slate-400 text-sm mb-7">Save products you love for later</p>
                <Link to="/search">
                  <button className="px-7 py-3 bg-[#000666] rounded-xl text-white text-sm font-bold hover:bg-indigo-900 transition-colors">
                    Browse Products
                  </button>
                </Link>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="font-bold text-lg text-[#000666] mb-6">Settings</h2>
                <div className="bg-white rounded-2xl p-6 space-y-5 max-w-lg border border-slate-100 shadow-sm">
                  {[
                    { label: 'Email notifications', desc: 'Order updates and promotions' },
                    { label: 'SMS alerts', desc: 'Shipping and delivery updates' },
                    { label: 'Marketing emails', desc: 'New products and deals' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <div>
                        <p className="font-semibold text-slate-800 text-sm">{item.label}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                      </div>
                      <div className="w-11 h-6 rounded-full bg-[#006b5c] relative cursor-pointer shrink-0">
                        <div className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white shadow" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
