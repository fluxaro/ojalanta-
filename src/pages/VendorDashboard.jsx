import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGrid, FiPackage, FiShoppingBag, FiSettings, FiPlus, FiMoreHorizontal, FiBell, FiEye } from 'react-icons/fi';
import { MdVerifiedUser, MdOutlineStorefront } from 'react-icons/md';
import { BsShieldCheck } from 'react-icons/bs';
import { AiFillStar } from 'react-icons/ai';
import { HiOutlineLocationMarker, HiOutlineCalendar } from 'react-icons/hi';
import SharedFooter from '../components/SharedFooter';
import Logo from '../components/Logo';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <FiGrid size={17} /> },
  { id: 'orders', label: 'Orders', icon: <FiPackage size={17} /> },
  { id: 'vendors', label: 'Vendors', icon: <MdOutlineStorefront size={17} /> },
  { id: 'pricing', label: 'Price Range', icon: <FiShoppingBag size={17} /> },
  { id: 'settings', label: 'Settings', icon: <FiSettings size={17} /> },
];

const inventory = [
  { name: 'Ankara Print Tote Bag', sku: 'ANK-T-092', price: '₦89,000', units: 24, status: 'active', emoji: '👜' },
  { name: 'Adire Knit Sweater', sku: 'ADR-K-441', price: '₦65,000', units: 3, status: 'low', emoji: '👘' },
  { name: 'Agbada Premium Set', sku: 'AGB-P-102', price: '₦150,000', units: 18, status: 'active', emoji: '🥻' },
];

const recentOrders = [
  { id: '#OJ-99210', customer: 'Chidinma Obi', items: 2, amount: '₦178,000', status: 'Processing', color: 'border-[#006b5c] text-[#006b5c]' },
  { id: '#OJ-99208', customer: 'Babatunde Adeyemi', items: 1, amount: '₦65,000', status: 'Shipped', color: 'border-orange-600 text-orange-600' },
  { id: '#OJ-99195', customer: 'Ngozi Eze', items: 3, amount: '₦315,000', status: 'Shipped', color: 'border-orange-600 text-orange-600' },
];

export default function VendorDashboard() {
  const [activeNav, setActiveNav] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-[#f8f9fa]" style={{ color: '#191c1d' }}>
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col p-4 w-60 bg-white fixed left-0 top-0 h-full z-40 border-r border-slate-100 shadow-sm">
        <div className="mb-8 px-2 py-4">
          <Link to="/"><Logo size="sm" /></Link>
        </div>
        <div className="mb-6 px-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">AV</div>
            <div>
              <p className="text-orange-600 font-bold text-sm leading-none">My Account</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Manage your marketplace</p>
            </div>
          </div>
        </div>
        <nav className="flex flex-col gap-1 flex-1">
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveNav(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                activeNav === item.id
                  ? 'bg-orange-50 text-orange-600'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-orange-600 hover:translate-x-0.5'
              }`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <div className="px-2 pb-4">
          <Link to="/" className="flex items-center gap-2 text-xs text-slate-400 hover:text-orange-600 transition-colors font-semibold">
            ← Back to Store
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 md:ml-60 min-h-screen">
        {/* Top bar */}
        <header className="fixed top-0 right-0 left-0 md:left-60 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
          <div className="flex items-center justify-between px-8 py-3.5">
            <div className="flex items-center gap-4">
              <h1 className="text-lg font-bold text-orange-600">Vendor Central</h1>
              <div className="hidden md:flex items-center gap-1.5 bg-teal-100 px-3 py-1 rounded-full">
                <MdVerifiedUser size={12} className="text-[#006b5c]" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#006b5c]">KYC Verified</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative cursor-pointer p-2 hover:bg-slate-50 rounded-xl transition-all">
                <FiBell size={20} className="text-orange-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </div>
              <Link to="/search">
                <button className="flex items-center gap-2 text-xs font-bold text-orange-600 border border-slate-200 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors">
                  <FiEye size={14} /> View Store
                </button>
              </Link>
              <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm cursor-pointer">AV</div>
            </div>
          </div>
        </header>

        <div className="pt-[57px] pb-12 px-8 max-w-6xl mx-auto space-y-10">
          {/* Store info + earnings */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-7 pt-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-2 bg-white rounded-2xl p-7 flex flex-col md:flex-row gap-7 items-center md:items-start border border-slate-100 shadow-sm">
              <div className="relative shrink-0">
                <div className="w-28 h-28 rounded-2xl bg-slate-100 flex items-center justify-center text-5xl shadow-sm">🪑</div>
                <div className="absolute -bottom-2 -right-2 bg-white p-1.5 rounded-xl shadow-md border border-slate-100">
                  <AiFillStar size={16} className="text-[#006b5c]" />
                </div>
              </div>
              <div className="text-center md:text-left space-y-2">
                <h2 className="text-2xl font-extrabold text-orange-600">Adaeze Fashion House</h2>
                <p className="text-slate-500 text-sm max-w-sm leading-relaxed">Premium Ankara, Aso-oke and contemporary fashion from independent Lagos designers.</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold">
                    <HiOutlineLocationMarker size={14} /> Lagos, Nigeria
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-semibold">
                    <HiOutlineCalendar size={14} /> Member since 2023
                  </div>
                  <div className="flex items-center gap-1.5 text-[#006b5c] text-xs font-bold">
                    <AiFillStar size={13} /> 4.9 (1.2k Reviews)
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-[#1a237e] text-white rounded-2xl p-7 flex flex-col justify-between overflow-hidden relative shadow-lg">
              <div className="relative z-10">
                <p className="text-sm font-medium text-orange-200 mb-1">Total Revenue</p>
                <h3 className="text-4xl font-black tracking-tighter mb-7">$142,850.00</h3>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                  <p className="text-[10px] uppercase tracking-widest text-orange-200 mb-1">Available Balance</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold">$12,402.50</span>
                    <button className="bg-teal-400 text-slate-900 text-[11px] font-bold px-4 py-2 rounded-lg hover:bg-teal-300 transition-colors">WITHDRAW</button>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-orange-500/20 rounded-full blur-2xl pointer-events-none" />
            </motion.div>
          </section>

          {/* Inventory + Orders */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            <div className="xl:col-span-3 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-orange-600">Inventory Management</h3>
                <button className="bg-orange-600 text-white flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-orange-700 transition-colors">
                  <FiPlus size={15} /> Add Product
                </button>
              </div>
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      {['Product', 'Price', 'Inventory', 'Status', ''].map(h => (
                        <th key={h} className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {inventory.map((item, i) => (
                      <motion.tr key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}
                        className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-xl">{item.emoji}</div>
                            <div>
                              <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                              <p className="text-xs text-slate-400">SKU: {item.sku}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 font-semibold text-sm text-slate-700">{item.price}</td>
                        <td className="px-5 py-4 text-center">
                          <span className={`text-sm font-semibold ${item.status === 'low' ? 'text-red-500' : 'text-slate-700'}`}>
                            {item.units} Units
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {item.status === 'active'
                            ? <span className="bg-teal-100 text-[#006b5c] px-2.5 py-1 rounded-lg text-[10px] font-black uppercase">Active</span>
                            : <span className="bg-red-100 text-red-600 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase">Low Stock</span>
                          }
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button className="text-slate-300 hover:text-orange-600 transition-colors"><FiMoreHorizontal size={18} /></button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Orders + KYC */}
            <div className="xl:col-span-1 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-orange-600">Recent Orders</h3>
                <a href="#" className="text-[#006b5c] font-bold text-[11px] uppercase tracking-wider hover:text-teal-700 transition-colors">View All</a>
              </div>
              <div className="space-y-3">
                {recentOrders.map((order, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    className={`bg-white p-4 rounded-xl border-l-4 ${order.color.split(' ')[0]} hover:translate-x-0.5 transition-transform shadow-sm`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-black text-slate-400">{order.id}</span>
                      <span className={`text-[10px] font-bold ${order.color.split(' ')[1]}`}>{order.status}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-800 mb-1">{order.customer}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">{order.items} Item{order.items > 1 ? 's' : ''}</span>
                      <span className="text-sm font-bold text-orange-600">{order.amount}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-orange-50 p-5 rounded-2xl border border-orange-100 space-y-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                  <BsShieldCheck size={20} className="text-orange-600" />
                </div>
                <h4 className="font-bold text-orange-600 text-sm">Trust & Security</h4>
                <p className="text-xs text-slate-500 leading-relaxed">Your business is KYC verified. This grants you the "Verified Merchant" badge and unlocks higher withdrawal limits.</p>
                <button className="w-full py-2.5 text-xs font-bold text-orange-600 border-2 border-orange-200 rounded-xl hover:bg-white transition-colors">
                  Review Credentials
                </button>
              </div>
            </div>
          </div>
        </div>

        <SharedFooter />
      </main>
    </div>
  );
}
