import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiUser, FiPackage, FiTruck, FiHeart, FiMapPin, FiLogOut,
  FiShoppingCart, FiFilter, FiPlus, FiChevronRight, FiStar
} from 'react-icons/fi';
import { MdOutlineCheckCircle, MdOutlineLocalShipping } from 'react-icons/md';
import { BsClockHistory } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';

// ── mock data ─────────────────────────────────────────────────────────────────
const mockOrders = [
  { id: '#OJ-2847', product: 'Wireless Pro Headphones X1', vendor: 'Chukwuemeka Tech Hub', price: 299, status: 'delivered', date: 'Mar 20, 2026', img: products[0]?.image },
  { id: '#OJ-2831', product: 'Vitamin C Glow Serum',       vendor: 'Zainab Beauty Lounge', price: 65,  status: 'shipped',   date: 'Mar 24, 2026', img: products[22]?.image },
  { id: '#OJ-2819', product: 'Ankara Print Tote Bag',      vendor: 'Adaeze Fashion House', price: 189, status: 'processing',date: 'Mar 26, 2026', img: products[8]?.image  },
];

const statusConfig = {
  delivered:  { label: 'Delivered',  color: 'text-emerald-700 bg-emerald-100', icon: <MdOutlineCheckCircle size={13} /> },
  shipped:    { label: 'Shipped',    color: 'text-blue-700 bg-blue-100',       icon: <MdOutlineLocalShipping size={13} /> },
  processing: { label: 'Processing', color: 'text-amber-700 bg-amber-100',     icon: <BsClockHistory size={12} /> },
};

const wishlistItems = [
  {
    id: 1, brand: 'ADAEZE FASHION', name: 'Ankara Silk Wrap Dress', price: 145, originalPrice: 195,
    badge: 'PRICE DROP', inStock: true,
    img: products[9]?.image,
    ships: 'Ships to Lagos in 3–5 days',
  },
  {
    id: 2, brand: 'CHUKWUEMEKA TECH', name: 'Wireless Pro Headphones X1', price: 299, originalPrice: null,
    badge: null, inStock: true,
    img: products[0]?.image,
    ships: 'Ships to Lagos in 2–4 days',
  },
  {
    id: 3, brand: 'EMEKA SPORTS', name: 'Ultra Boost Running Shoes', price: 220, originalPrice: 280,
    badge: null, inStock: false,
    img: products[28]?.image,
    ships: null,
  },
];

const savedAddresses = [
  { id: 1, label: 'Home', name: 'Emeka Okafor', address: '14 Adeola Odeku St, Victoria Island', city: 'Lagos, Nigeria', phone: '+234 801 000 0000', default: true },
  { id: 2, label: 'Office', name: 'Emeka Okafor', address: '3 Aminu Kano Crescent, Wuse 2', city: 'Abuja, Nigeria', phone: '+234 802 000 0000', default: false },
];

const navItems = [
  { id: 'profile',   label: 'User Profile',      icon: FiUser     },
  { id: 'orders',    label: 'Orders History',     icon: FiPackage  },
  { id: 'tracking',  label: 'Delivery Tracking',  icon: FiTruck    },
  { id: 'wishlist',  label: 'Wishlist',            icon: FiHeart    },
  { id: 'addresses', label: 'Saved Addresses',     icon: FiMapPin   },
];

// ── component ─────────────────────────────────────────────────────────────────
export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState('wishlist');
  const [wishlistFilter, setWishlistFilter] = useState('All Items');
  const [alerts, setAlerts] = useState({ 1: true, 2: false, 3: true });
  const { addToCart } = useCart();

  const toggleAlert = id => setAlerts(p => ({ ...p, [id]: !p[id] }));

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      <main className="pt-16 pb-20 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* ── SIDEBAR ── */}
          <aside className="w-full lg:w-60 shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">

              {/* User info */}
              <div className="flex items-center gap-3 pb-5 border-b border-gray-100 mb-4">
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full bg-[#000666] flex items-center justify-center text-white font-extrabold text-lg">
                    E
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />
                </div>
                <div>
                  <p className="font-extrabold text-gray-900 text-sm">Emeka Okafor</p>
                  <p className="text-xs text-gray-400">Premium Member</p>
                </div>
              </div>

              {/* Nav */}
              <nav className="space-y-0.5 mb-4">
                {navItems.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                      activeTab === id
                        ? 'bg-indigo-50 text-[#000666] font-bold'
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium'
                    }`}
                  >
                    <Icon size={15} className={activeTab === id ? 'text-[#000666]' : 'text-gray-400'} />
                    {label}
                  </button>
                ))}
              </nav>

              <div className="border-t border-gray-100 pt-3">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors font-medium">
                  <FiLogOut size={15} />
                  Sign Out
                </button>
              </div>
            </div>
          </aside>

          {/* ── MAIN CONTENT ── */}
          <div className="flex-1 min-w-0">

            {/* ── WISHLIST ── */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h1 className="text-2xl font-extrabold text-gray-900">My Wishlist</h1>
                    <p className="text-sm text-gray-400 mt-0.5">{wishlistItems.length} items saved to your list</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#000666] bg-white text-gray-700"
                      value={wishlistFilter}
                      onChange={e => setWishlistFilter(e.target.value)}
                    >
                      <option>Recently Added</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                    </select>
                    <button className="w-9 h-9 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                      <FiFilter size={14} />
                    </button>
                  </div>
                </div>

                {/* List filter tabs */}
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                  {['All Items', 'Summer Wear', 'Sneakers'].map(f => (
                    <button
                      key={f}
                      onClick={() => setWishlistFilter(f)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        wishlistFilter === f
                          ? 'bg-[#000666] text-white border-[#000666]'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                  <button className="flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold border border-dashed border-gray-300 text-gray-400 hover:border-[#000666] hover:text-[#000666] transition-colors">
                    <FiPlus size={11} /> New List
                  </button>
                </div>

                {/* Product cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {wishlistItems.map(item => (
                    <div key={item.id} className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">

                      {/* Image */}
                      <div className="relative bg-gray-50 h-52">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                        {item.badge && (
                          <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md tracking-wide">
                            {item.badge}
                          </span>
                        )}
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <span className="bg-gray-900/80 text-white text-xs font-bold px-4 py-2 rounded-xl">Out of Stock</span>
                          </div>
                        )}
                        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center">
                          <FiHeart size={14} className="text-[#000666] fill-[#000666]" />
                        </button>
                      </div>

                      {/* Details */}
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">{item.brand}</p>
                          <div className="text-right shrink-0">
                            <p className="font-extrabold text-gray-900 text-base">${item.price}</p>
                            {item.originalPrice && (
                              <p className="text-xs text-gray-400 line-through">${item.originalPrice}</p>
                            )}
                          </div>
                        </div>
                        <p className="font-bold text-gray-900 text-sm mb-2 clamp-1">{item.name}</p>

                        {item.ships && (
                          <div className="flex items-center gap-1.5 mb-3">
                            <FiTruck size={11} className="text-gray-400 shrink-0" />
                            <p className="text-[11px] text-gray-500">{item.ships}</p>
                          </div>
                        )}

                        {/* Size + Color selects */}
                        {item.inStock && (
                          <div className="flex gap-2 mb-3">
                            <select className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#000666] bg-white text-gray-700">
                              <option>Size: M</option>
                              <option>Size: S</option>
                              <option>Size: L</option>
                              <option>Size: XL</option>
                            </select>
                            <select className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-[#000666] bg-white text-gray-700">
                              <option>Color: Black</option>
                              <option>Color: Blue</option>
                              <option>Color: White</option>
                            </select>
                          </div>
                        )}

                        {/* Alert toggle */}
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-xs text-gray-600 font-medium">
                            {!item.inStock ? 'Back in stock alert' : item.badge === 'PRICE DROP' ? 'Price drop alert' : 'Low stock alert'}
                          </p>
                          <button
                            onClick={() => toggleAlert(item.id)}
                            className={`relative w-10 h-5 rounded-full transition-colors ${alerts[item.id] ? 'bg-[#000666]' : 'bg-gray-200'}`}
                          >
                            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${alerts[item.id] ? 'right-0.5' : 'left-0.5'}`} />
                          </button>
                        </div>

                        {/* CTA */}
                        {item.inStock ? (
                          <button
                            onClick={() => addToCart(products.find(p => p.id === item.id) || products[0])}
                            className="w-full py-2.5 bg-[#000666] text-white rounded-xl text-xs font-extrabold hover:bg-indigo-900 transition-colors flex items-center justify-center gap-2"
                          >
                            <FiShoppingCart size={13} /> Move to Cart
                          </button>
                        ) : (
                          <button disabled className="w-full py-2.5 bg-gray-100 text-gray-400 rounded-xl text-xs font-extrabold cursor-not-allowed">
                            Out of Stock
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── USER PROFILE ── */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-xl font-extrabold text-gray-900 mb-6">User Profile</h2>
                <div className="flex items-center gap-5 mb-8 pb-6 border-b border-gray-100">
                  <div className="w-20 h-20 rounded-full bg-[#000666] flex items-center justify-center text-white font-extrabold text-3xl shrink-0">E</div>
                  <div>
                    <p className="font-extrabold text-gray-900 text-lg">Emeka Okafor</p>
                    <p className="text-sm text-gray-400">Premium Member · Joined Jan 2025</p>
                    <button className="mt-2 text-xs font-bold text-[#000666] hover:underline">Change Photo</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">
                  {[
                    ['Full Name', 'text', 'Emeka Okafor'],
                    ['Email Address', 'email', 'emeka@example.com'],
                    ['Phone Number', 'tel', '+234 801 000 0000'],
                    ['Date of Birth', 'text', 'Jan 15, 1990'],
                  ].map(([label, type, val]) => (
                    <div key={label}>
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">{label}</label>
                      <input type={type} defaultValue={val}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] transition-all" />
                    </div>
                  ))}
                </div>
                <button className="mt-6 px-8 py-3 bg-[#000666] hover:bg-indigo-900 rounded-xl text-white text-sm font-bold transition-colors">
                  Save Changes
                </button>
              </div>
            )}

            {/* ── ORDERS HISTORY ── */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-xl font-extrabold text-gray-900 mb-6">Orders History</h2>
                <div className="space-y-3">
                  {mockOrders.map(order => {
                    const status = statusConfig[order.status];
                    return (
                      <div key={order.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-2xl hover:shadow-sm transition-shadow">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0 border border-gray-100">
                          <img src={order.img} alt={order.product} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-400 font-mono">{order.id}</span>
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${status.color}`}>
                              {status.icon} {status.label}
                            </span>
                          </div>
                          <p className="font-bold text-gray-900 text-sm clamp-1">{order.product}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{order.vendor} · {order.date}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-extrabold text-[#000666] text-base">${order.price}</p>
                          <button className="text-xs font-bold text-[#000666] hover:underline mt-1 flex items-center gap-0.5 ml-auto">
                            Details <FiChevronRight size={11} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── DELIVERY TRACKING ── */}
            {activeTab === 'tracking' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="text-xl font-extrabold text-gray-900 mb-6">Delivery Tracking</h2>
                <div className="space-y-4">
                  {mockOrders.filter(o => o.status !== 'delivered').map(order => (
                    <div key={order.id} className="border border-gray-100 rounded-2xl p-5">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{order.product}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{order.id} · {order.vendor}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${statusConfig[order.status].color}`}>
                          {statusConfig[order.status].icon} {statusConfig[order.status].label}
                        </span>
                      </div>
                      {/* Progress bar */}
                      <div className="flex items-center gap-0 mb-2">
                        {['Order Placed', 'Processing', 'Shipped', 'Delivered'].map((step, i) => {
                          const stepIdx = order.status === 'processing' ? 1 : order.status === 'shipped' ? 2 : 3;
                          const active = i <= stepIdx;
                          return (
                            <div key={step} className="flex items-center flex-1">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${active ? 'border-[#000666] bg-[#000666]' : 'border-gray-300 bg-white'}`}>
                                {active && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                              </div>
                              {i < 3 && <div className={`flex-1 h-0.5 ${active && i < stepIdx ? 'bg-[#000666]' : 'bg-gray-200'}`} />}
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex justify-between">
                        {['Order Placed', 'Processing', 'Shipped', 'Delivered'].map(step => (
                          <p key={step} className="text-[10px] text-gray-400 text-center" style={{ width: '25%' }}>{step}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── SAVED ADDRESSES ── */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-extrabold text-gray-900">Saved Addresses</h2>
                  <button className="flex items-center gap-1.5 px-4 py-2 bg-[#000666] text-white rounded-xl text-xs font-bold hover:bg-indigo-900 transition-colors">
                    <FiPlus size={13} /> Add Address
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedAddresses.map(addr => (
                    <div key={addr.id} className={`border-2 rounded-2xl p-5 ${addr.default ? 'border-[#000666] bg-indigo-50' : 'border-gray-200'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${addr.default ? 'bg-[#000666] text-white' : 'bg-gray-100 text-gray-600'}`}>
                          {addr.label}
                        </span>
                        {addr.default && <span className="text-[10px] font-bold text-[#000666]">Default</span>}
                      </div>
                      <p className="font-bold text-gray-900 text-sm mb-1">{addr.name}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{addr.address}</p>
                      <p className="text-xs text-gray-500">{addr.city}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{addr.phone}</p>
                      <div className="flex gap-3 mt-4">
                        <button className="text-xs font-bold text-[#000666] hover:underline">Edit</button>
                        {!addr.default && <button className="text-xs font-bold text-red-500 hover:underline">Delete</button>}
                        {!addr.default && <button className="text-xs font-bold text-gray-500 hover:underline ml-auto">Set as Default</button>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
