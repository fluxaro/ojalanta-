import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiUser, FiPackage, FiTruck, FiHeart, FiMapPin, FiLogOut,
  FiShoppingCart, FiFilter, FiPlus, FiChevronRight, FiStar,
  FiEdit2, FiTrash2, FiPhone, FiGlobe, FiEye, FiEyeOff,
  FiDownload, FiSearch, FiCalendar, FiChevronLeft, FiChevronDown,
  FiMessageSquare, FiAlertCircle, FiCheckCircle, FiClock, FiTruck as FiTruckIcon
} from 'react-icons/fi';
import { MdOutlineCheckCircle, MdOutlineLocalShipping, MdCreditCard } from 'react-icons/md';
import { BsClockHistory } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';
import Img from '../components/ui/Img';

// ── Mock data ─────────────────────────────────────────────────────────────────
const mockOrders = [
  {
    id: 'ORD-2024-8901', date: 'May 15, 2024', total: 754.42, status: 'processing',
    delivery: 'Expected delivery: May 18 – May 20',
    shipTo: 'John Doe',
    vendors: [
      {
        name: 'Chukwuemeka Tech Hub', items: 2,
        products: [
          { name: 'Wireless Pro Headphones X1', color: 'Black', qty: 1, price: 298.00, img: products[0]?.image },
          { name: 'Smart Watch Series 9',       color: 'Black Titanium', qty: 1, price: 349.99, img: products[5]?.image },
        ],
      },
      {
        name: 'Adaeze Fashion House', items: 1,
        products: [
          { name: "Women's Oversized Cotton Crew Neck T-Shirt", size: 'M', color: 'Black', qty: 2, price: 45.00, img: products[9]?.image },
        ],
      },
    ],
  },
  {
    id: 'ORD-2024-7652', date: 'May 02, 2024', total: 129.99, status: 'delivered',
    delivery: 'Delivered on May 05, 2024',
    shipTo: 'John Doe',
    vendors: [
      {
        name: 'Emeka Sports Arena', items: 1,
        products: [
          { name: 'Lightweight White Running Shoes', vendor: 'Emeka Sports Arena', size: '10', qty: 1, price: 129.99, img: products[28]?.image },
        ],
      },
    ],
  },
];

const wishlistItems = [
  { id: 1, brand: 'ADAEZE FASHION', name: 'Ankara Silk Wrap Dress', price: 145, originalPrice: 195, badge: 'PRICE DROP', inStock: true, img: products[9]?.image, ships: 'Ships to Lagos in 3–5 days' },
  { id: 2, brand: 'CHUKWUEMEKA TECH', name: 'Wireless Pro Headphones X1', price: 299, originalPrice: null, badge: null, inStock: true, img: products[0]?.image, ships: 'Ships to Lagos in 2–4 days' },
  { id: 3, brand: 'EMEKA SPORTS', name: 'Ultra Boost Running Shoes', price: 220, originalPrice: 280, badge: null, inStock: false, img: products[28]?.image, ships: null },
];

const savedAddresses = [
  { id: 1, label: 'Home', icon: FiMapPin, name: 'John Doe', line1: '1234 Trend Avenue, Apt 4B', line2: 'New York, NY 10001', country: 'United States', phone: '+1 (555) 123-4567', types: ['Shipping', 'Billing'], default: true },
  { id: 2, label: 'Office', icon: FiTruck, name: 'John Doe', line1: '88 Tech Park Way, Suite 100', line2: 'San Francisco, CA 94105', country: 'United States', phone: '+1 (555) 987-6543', types: ['Shipping'], default: false },
];

const trackingSteps = [
  { label: 'Delivered',       sub: 'Pending delivery',                                    done: false, active: false },
  { label: 'Out for Delivery', sub: 'Package is out for delivery.\nMay 17, 2024 – 09:45 AM\nLocal Distribution Center, NY', done: true, active: true },
  { label: 'Shipped',         sub: 'Package has left the facility.\nMay 16, 2024 – 14:30 PM\nSorting Center, NJ',           done: true, active: false },
  { label: 'Packed',          sub: 'Order processed and packed.\nMay 15, 2024 – 11:20 AM',                                  done: true, active: false },
  { label: 'Order Placed',    sub: 'Order received successfully.\nMay 15, 2024 – 09:00 AM',                                 done: true, active: false },
];

const navItems = [
  { id: 'profile',   labelKey: 'profile',   icon: FiUser    },
  { id: 'orders',    labelKey: 'orders',    icon: FiPackage },
  { id: 'tracking',  labelKey: 'dashboard', icon: FiTruck   },
  { id: 'wishlist',  labelKey: 'wishlist',  icon: FiHeart   },
  { id: 'addresses', labelKey: 'settings',  icon: FiMapPin  },
];

const statusConfig = {
  processing: { label: 'Processing', color: 'text-amber-700 bg-amber-100',   dot: 'bg-amber-500'   },
  shipped:    { label: 'Shipped',    color: 'text-blue-700 bg-blue-100',     dot: 'bg-blue-500'    },
  delivered:  { label: 'Delivered',  color: 'text-emerald-700 bg-emerald-100', dot: 'bg-emerald-500' },
  cancelled:  { label: 'Cancelled',  color: 'text-red-700 bg-red-100',       dot: 'bg-red-500'     },
};

// ── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ activeTab, setActiveTab, displayName, displayInitial, handleLogout }) {
  const { t } = useLocale();
  return (
    <aside className="w-full lg:w-52 shrink-0">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100 mb-4">
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-full bg-orange-600 flex items-center justify-center text-white font-extrabold text-base">
              {displayInitial}
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
          </div>
          <div>
            <p className="font-bold text-gray-900 text-sm leading-tight">{displayName}</p>
            <p className="text-xs text-gray-400">Premium Member</p>
          </div>
        </div>
        <nav className="space-y-0.5 mb-4">
          {navItems.map(({ id, labelKey, icon: NavIcon }) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all text-left ${
                activeTab === id ? 'bg-orange-50 text-orange-600 font-bold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium'
              }`}>
              <NavIcon size={15} className={activeTab === id ? 'text-orange-600' : 'text-gray-400'} />
              {t(labelKey)}
            </button>
          ))}
        </nav>
        <div className="border-t border-gray-100 pt-3">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-500 hover:bg-red-50 transition-colors font-medium">
            <FiLogOut size={15} /> {t('signOut')}
          </button>
        </div>
      </div>
    </aside>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function CustomerDashboard() {
  const [activeTab,     setActiveTab]     = useState('orders');
  const [orderTab,      setOrderTab]      = useState('All Orders');
  const [wishlistFilter,setWishlistFilter]= useState('All Items');
  const [alerts,        setAlerts]        = useState({ 1: true, 2: false, 3: true });
  const [showPass,      setShowPass]      = useState(false);
  const [notifOrders,   setNotifOrders]   = useState(true);
  const [notifPromos,   setNotifPromos]   = useState(false);
  const [orderPage,     setOrderPage]     = useState(1);

  const { addToCart } = useCart();
  const { user, logout } = useAuth();
  const { t } = useLocale();
  const navigate = useNavigate();

  const displayName    = user?.name || user?.email?.split('@')[0] || 'John Doe';
  const displayInitial = displayName[0].toUpperCase();
  const handleLogout   = () => { logout(); navigate('/'); };
  const toggleAlert    = id => setAlerts(p => ({ ...p, [id]: !p[id] }));

  const orderTabs = ['All Orders', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = mockOrders.filter(o => {
    if (orderTab === 'All Orders') return true;
    return o.status === orderTab.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab}
            displayName={displayName} displayInitial={displayInitial} handleLogout={handleLogout} />

          <div className="flex-1 min-w-0">

            {/* ── ORDERS HISTORY ── */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-gray-100">
                  <div>
                    <h1 className="text-2xl font-extrabold text-gray-900">{t('orders')}</h1>
                    <p className="text-sm text-gray-400 mt-0.5">Manage and track all your past and current orders.</p>
                  </div>
                  <button className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                    <FiDownload size={14} /> Export
                  </button>
                </div>

                {/* Order status tabs + search */}
                <div className="flex items-center gap-2 px-6 py-3 border-b border-gray-100 overflow-x-auto scroll-hide">
                  {orderTabs.map(t => (
                    <button key={t} onClick={() => setOrderTab(t)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                        orderTab === t ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}>{t}</button>
                  ))}
                  <div className="relative ml-auto shrink-0">
                    <FiSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input placeholder="Search order ID, product..." className="pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:border-orange-600 w-48" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 rounded-xl text-xs text-gray-600 cursor-pointer hover:bg-gray-50 shrink-0">
                    <FiCalendar size={13} /> Last 30 Days <FiChevronDown size={12} />
                  </div>
                </div>

                {/* Orders */}
                <div className="divide-y divide-gray-100">
                  {filteredOrders.map(order => {
                    const st = statusConfig[order.status];
                    return (
                      <div key={order.id} className="p-6">
                        {/* Order header */}
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <div><p className="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Order Placed</p><p className="font-semibold text-gray-700 mt-0.5">{order.date}</p></div>
                            <div><p className="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Total</p><p className="font-semibold text-gray-700 mt-0.5">${order.total.toFixed(2)}</p></div>
                            <div><p className="font-bold text-gray-400 uppercase tracking-wider text-[10px]">Ship To</p><p className="font-semibold text-orange-600 mt-0.5 flex items-center gap-1">{order.shipTo} <FiChevronDown size={11} /></p></div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-400">Order # <span className="font-bold text-gray-700">{order.id}</span></p>
                            <div className="flex items-center gap-2 mt-1.5 justify-end">
                              <button className="text-xs font-semibold text-gray-500 hover:text-orange-600 border border-gray-200 px-3 py-1 rounded-lg transition-colors">Invoice</button>
                              <button className="text-xs font-bold text-orange-600 border border-orange-600 px-3 py-1 rounded-lg hover:bg-orange-600 hover:text-white transition-all">View Details</button>
                            </div>
                          </div>
                        </div>

                        {/* Status bar */}
                        <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl mb-4 text-xs font-semibold ${
                          order.status === 'delivered' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                          {st.label} {order.delivery && `/ ${order.delivery}`}
                        </div>

                        {/* Vendor groups */}
                        {order.vendors.map(vg => (
                          <div key={vg.name} className="border border-gray-100 rounded-xl mb-3 overflow-hidden">
                            <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50 border-b border-gray-100">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center text-white text-[10px] font-black">{vg.name[0]}</div>
                                <span className="text-sm font-bold text-gray-800">{vg.name}</span>
                                <span className="text-xs text-gray-400">{vg.items} {vg.items === 1 ? 'Item' : 'Items'}</span>
                              </div>
                            </div>
                            {vg.products.map((p, i) => (
                              <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-gray-50 last:border-0">
                                <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                                  <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="font-semibold text-gray-900 text-sm clamp-1">{p.name}</p>
                                  <p className="text-xs text-gray-400 mt-0.5">
                                    {p.color && `Color: ${p.color}`}{p.size && ` | Size: ${p.size}`}{p.qty && ` | Qty: ${p.qty}`}
                                  </p>
                                  <p className="text-sm font-bold text-gray-900 mt-0.5">${p.price.toFixed(2)}</p>
                                </div>
                                <button className="text-xs font-bold text-orange-600 border border-orange-600 px-3 py-1.5 rounded-lg hover:bg-orange-600 hover:text-white transition-all shrink-0">
                                  Track Delivery
                                </button>
                              </div>
                            ))}
                          </div>
                        ))}

                        {/* Delivered order actions */}
                        {order.status === 'delivered' && (
                          <div className="flex items-center justify-end gap-2 mt-2">
                            <button className="text-xs font-semibold text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">Return Item</button>
                            <button className="text-xs font-bold text-white bg-orange-600 px-3 py-1.5 rounded-lg hover:bg-orange-700 transition-colors">Buy it again</button>
                            <button className="text-xs font-bold text-orange-600 border border-orange-600 px-3 py-1.5 rounded-lg hover:bg-orange-600 hover:text-white transition-all">Write Review</button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-center gap-1.5 px-6 py-5 border-t border-gray-100">
                  <button className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                    <FiChevronLeft size={15} />
                  </button>
                  {[1,2,3].map(p => (
                    <button key={p} onClick={() => setOrderPage(p)}
                      className={`w-9 h-9 rounded-xl text-sm font-bold transition-colors ${orderPage === p ? 'bg-orange-600 text-white' : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'}`}>
                      {p}
                    </button>
                  ))}
                  <span className="text-gray-400 text-sm px-1">…</span>
                  <button className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">12</button>
                  <button className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                    <FiChevronRight size={15} />
                  </button>
                </div>
              </div>
            )}

            {/* ── DELIVERY TRACKING ── */}
            {activeTab === 'tracking' && (
              <div className="space-y-5">
                {/* Hero banner */}
                <div className="relative bg-[#4f46e5] rounded-2xl overflow-hidden p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">In Transit</span>
                        <span className="text-white/70 text-xs">Order #{mockOrders[0].id}</span>
                      </div>
                      <h2 className="text-3xl font-extrabold mb-1">Arriving Tomorrow</h2>
                      <p className="text-orange-200 text-sm">Estimated delivery: May 18, 2024 by 8:00 PM</p>
                      <div className="flex gap-4 mt-5">
                        <div className="bg-white/10 rounded-xl px-4 py-3">
                          <p className="text-[10px] text-orange-300 uppercase tracking-widest mb-1">Tracking Number</p>
                          <p className="font-bold text-sm flex items-center gap-1.5">LM03K8993 <FiChevronRight size={13} /></p>
                        </div>
                        <div className="bg-white/10 rounded-xl px-4 py-3">
                          <p className="text-[10px] text-orange-300 uppercase tracking-widest mb-1">Carrier</p>
                          <p className="font-bold text-sm flex items-center gap-1.5"><FiTruck size={13} /> FedEx Express</p>
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:block w-40 h-28 rounded-xl overflow-hidden bg-white/10 shrink-0 ml-4">
                      <div className="w-full h-full bg-gradient-to-br from-orange-400/30 to-purple-400/30 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-[10px] font-bold text-white/80 bg-emerald-500 px-2 py-0.5 rounded-full block mb-1">Live Tracking</span>
                          <p className="text-[10px] text-white/60">Delivery vehicle is 10.5km away</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Tracking history */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
                      <FiTruck size={16} className="text-orange-600" /> Tracking History
                    </h3>
                    <div className="relative">
                      <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-200" />
                      <div className="space-y-5">
                        {trackingSteps.map((step, i) => (
                          <div key={i} className="flex gap-4 relative">
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 z-10 ${
                              step.active ? 'border-orange-600 bg-orange-600' : step.done ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300 bg-white'
                            }`}>
                              {(step.done || step.active) && <div className="w-2 h-2 rounded-full bg-white" />}
                            </div>
                            <div className="flex-1 pb-1">
                              <p className={`text-sm font-bold ${step.active ? 'text-orange-600' : step.done ? 'text-gray-900' : 'text-gray-400'}`}>{step.label}</p>
                              {step.sub.split('\n').map((line, j) => (
                                <p key={j} className="text-xs text-gray-400 mt-0.5">{line}</p>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery partner */}
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">MR</div>
                        <div>
                          <p className="text-xs text-gray-400">Delivery Partner</p>
                          <p className="text-sm font-bold text-gray-900">Michael R.</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"><FiMessageSquare size={15} /></button>
                        <button className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center text-white hover:bg-orange-700 transition-colors"><FiPhone size={15} /></button>
                      </div>
                    </div>

                    {/* Delivery address */}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Delivery Address</p>
                      <p className="text-sm font-bold text-gray-900">John Doe</p>
                      <p className="text-xs text-gray-500 mt-0.5">1234 TrendHive Avenue, Apt 4B<br />Manhattan, New York<br />NY 10001, United States</p>
                      <div className="mt-3 bg-blue-50 rounded-xl p-3 flex items-start gap-2">
                        <FiAlertCircle size={14} className="text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-bold text-blue-700">Delivery Instructions</p>
                          <p className="text-xs text-blue-600 mt-0.5">Please leave the package at the front desk with the concierge. Do not ring the bell.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shipment details */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <h3 className="font-bold text-gray-900 mb-4">Shipment Details</h3>
                    {mockOrders[0].vendors.map((vg, vi) => (
                      <div key={vi} className="mb-4 border border-gray-100 rounded-xl overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-2.5 bg-gray-50">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-orange-600 flex items-center justify-center text-white text-[10px] font-black">{vg.name[0]}</div>
                            <div>
                              <p className="text-sm font-bold text-gray-800">{vg.name}</p>
                              <p className="text-[10px] text-gray-400">Package {vi + 1} of 2 • {vg.items} items</p>
                            </div>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${vi === 0 ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                            {vi === 0 ? 'In Transit' : 'Processing'}
                          </span>
                        </div>
                        {vg.products.map((p, i) => (
                          <div key={i} className="flex items-center gap-3 px-4 py-3 border-t border-gray-50">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                              <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-gray-900 clamp-1">{p.name}</p>
                              <p className="text-[10px] text-gray-400">{p.color && `Color: ${p.color}`}{p.qty && ` | Qty: ${p.qty}`}</p>
                              <p className="text-xs font-bold text-gray-900">${p.price.toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                        {vi === 1 && (
                          <div className="px-4 py-2.5 bg-amber-50 border-t border-amber-100">
                            <p className="text-[10px] text-amber-700 font-semibold flex items-center gap-1">
                              <FiClock size={11} /> Preparing for shipment — Estimated delivery: May 20 – May 22
                            </p>
                          </div>
                        )}
                        <div className="px-4 py-2.5 border-t border-gray-100">
                          <button className="w-full text-xs font-bold text-gray-600 border border-gray-200 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                            Message Vendor
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="bg-orange-50 rounded-xl p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-orange-600 flex items-center justify-center shrink-0">
                          <FiAlertCircle size={15} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">Need help with your order?</p>
                          <p className="text-xs text-gray-500">Our support team is available 24/7</p>
                        </div>
                      </div>
                      <button className="text-xs font-bold text-orange-600 border border-orange-600 px-3 py-2 rounded-xl hover:bg-orange-600 hover:text-white transition-all shrink-0">
                        Contact Support
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── WISHLIST ── */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-extrabold text-gray-900">{t('wishlist')}</h1>
                    <p className="text-sm text-gray-400 mt-0.5">{wishlistItems.length} items saved to your list</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select className="px-3 py-2 text-sm border border-gray-200 rounded-xl bg-white text-gray-700 focus:outline-none focus:border-orange-600">
                      <option>Recently Added</option><option>Price: Low to High</option><option>Price: High to Low</option>
                    </select>
                    <button className="w-9 h-9 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50"><FiFilter size={14} /></button>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                  {['All Items', 'Summer Wear', 'Sneakers'].map(f => (
                    <button key={f} onClick={() => setWishlistFilter(f)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${wishlistFilter === f ? 'bg-orange-600 text-white border-orange-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                      {f}
                    </button>
                  ))}
                  <button className="flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-bold border border-dashed border-gray-300 text-gray-400 hover:border-orange-600 hover:text-orange-600 transition-colors">
                    <FiPlus size={11} /> New List
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {wishlistItems.map(item => (
                    <div key={item.id} className="border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                      <div className="relative bg-gray-50 h-52">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                        {item.badge && <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-md">{item.badge}</span>}
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                            <span className="bg-gray-900/80 text-white text-xs font-bold px-4 py-2 rounded-xl">Out of Stock</span>
                          </div>
                        )}
                        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center">
                          <FiHeart size={14} className="text-orange-600 fill-[#ea580c]" />
                        </button>
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">{item.brand}</p>
                          <div className="text-right shrink-0">
                            <p className="font-extrabold text-gray-900 text-base">${item.price}</p>
                            {item.originalPrice && <p className="text-xs text-gray-400 line-through">${item.originalPrice}</p>}
                          </div>
                        </div>
                        <p className="font-bold text-gray-900 text-sm mb-2 clamp-1">{item.name}</p>
                        {item.ships && (
                          <div className="flex items-center gap-1.5 mb-3">
                            <FiTruck size={11} className="text-gray-400 shrink-0" />
                            <p className="text-[11px] text-gray-500">{item.ships}</p>
                          </div>
                        )}
                        {item.inStock && (
                          <div className="flex gap-2 mb-3">
                            <select className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-orange-600 bg-white text-gray-700">
                              <option>Size: M</option><option>Size: S</option><option>Size: L</option>
                            </select>
                            <select className="flex-1 px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-orange-600 bg-white text-gray-700">
                              <option>Color: Black</option><option>Color: Blue</option>
                            </select>
                          </div>
                        )}
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-xs text-gray-600 font-medium">
                            {!item.inStock ? 'Back in stock alert' : item.badge === 'PRICE DROP' ? 'Price drop alert' : 'Low stock alert'}
                          </p>
                          <button onClick={() => toggleAlert(item.id)}
                            className={`relative w-10 h-5 rounded-full transition-colors ${alerts[item.id] ? 'bg-orange-600' : 'bg-gray-200'}`}>
                            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${alerts[item.id] ? 'right-0.5' : 'left-0.5'}`} />
                          </button>
                        </div>
                        {item.inStock ? (
                          <button onClick={() => addToCart(products.find(p => p.id === item.id) || products[0])}
                            className="w-full py-2.5 bg-orange-600 text-white rounded-xl text-xs font-extrabold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2">
                            <FiShoppingCart size={13} /> Move to Cart
                          </button>
                        ) : (
                          <button disabled className="w-full py-2.5 bg-gray-100 text-gray-400 rounded-xl text-xs font-extrabold cursor-not-allowed">Out of Stock</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── USER PROFILE / ACCOUNT SETTINGS ── */}
            {activeTab === 'profile' && (
              <div className="space-y-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-extrabold text-gray-900">Account Settings</h1>
                    <p className="text-sm text-gray-400 mt-0.5">Manage your profile information and preferences</p>
                  </div>
                  <button className="px-5 py-2.5 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 transition-colors">Save Changes</button>
                </div>

                {/* Personal Info */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><MdCreditCard size={16} className="text-orange-600" /> Personal Information</h2>
                  <div className="flex items-start gap-6 mb-5">
                    <div className="text-center shrink-0">
                      <div className="w-20 h-20 rounded-full bg-orange-600 flex items-center justify-center text-white font-extrabold text-3xl mb-2">{displayInitial}</div>
                      <button className="text-xs font-bold text-orange-600 hover:underline">Change Photo</button>
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      {[['FIRST NAME', 'text', displayName.split(' ')[0] || 'John'], ['LAST NAME', 'text', displayName.split(' ')[1] || 'Doe']].map(([label, type, val]) => (
                        <div key={label}>
                          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">{label}</label>
                          <input type={type} defaultValue={val} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600 transition-colors" />
                        </div>
                      ))}
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">EMAIL ADDRESS</label>
                        <input type="email" defaultValue={user?.email || 'john.doe@example.com'} className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600 transition-colors" />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">PHONE NUMBER</label>
                        <div className="flex gap-2">
                          <select className="px-2 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600 w-16"><option>+1</option><option>+234</option></select>
                          <input type="tel" defaultValue="202-555-0104" className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600 transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Preferences */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><FiGlobe size={15} className="text-orange-600" /> Preferences</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">LANGUAGE</label>
                        <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600">
                          <option>English (US)</option><option>Yoruba</option><option>Igbo</option><option>Hausa</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">CURRENCY</label>
                        <select className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600">
                          <option>USD ($)</option><option>NGN (₦)</option><option>GBP (£)</option>
                        </select>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-700 mb-3">Notifications</p>
                        {[
                          { label: 'Order Updates', desc: 'Get notified about your order status', val: notifOrders, set: setNotifOrders },
                          { label: 'Promotions & Offers', desc: 'Receive discounts and special offers', val: notifPromos, set: setNotifPromos },
                        ].map(n => (
                          <div key={n.label} className="flex items-center justify-between py-2.5 border-t border-gray-100">
                            <div>
                              <p className="text-sm font-semibold text-gray-800">{n.label}</p>
                              <p className="text-xs text-gray-400">{n.desc}</p>
                            </div>
                            <button onClick={() => n.set(v => !v)}
                              className={`relative w-11 h-6 rounded-full transition-colors ${n.val ? 'bg-orange-600' : 'bg-gray-200'}`}>
                              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${n.val ? 'right-0.5' : 'left-0.5'}`} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Security */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-bold text-gray-900 mb-5 flex items-center gap-2"><FiAlertCircle size={15} className="text-orange-600" /> Security</h2>
                    <p className="text-sm font-bold text-gray-700 mb-3">Change Password</p>
                    <div className="space-y-3 mb-4">
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">CURRENT PASSWORD</label>
                        <div className="relative">
                          <input type={showPass ? 'text' : 'password'} defaultValue="password" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600 pr-10" />
                          <button onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5">NEW PASSWORD</label>
                        <input type="password" placeholder="Enter new password" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 focus:outline-none focus:border-orange-600" />
                      </div>
                    </div>
                    <button className="w-full py-2.5 border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors mb-5">Update Password</button>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-gray-800">Two-Factor Authentication</p>
                        <p className="text-xs text-gray-400 mt-0.5">Add an extra layer of security to your account.</p>
                      </div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">ENABLED</span>
                    </div>
                    <button className="mt-3 px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors">Manage 2FA</button>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-bold text-gray-900 flex items-center gap-2"><MdCreditCard size={16} className="text-orange-600" /> Payment Methods</h2>
                    <button className="text-sm font-bold text-orange-600 hover:underline flex items-center gap-1"><FiPlus size={13} /> Add New</button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { brand: 'Visa', last4: '4242', expires: '12/25', default: true,  color: 'bg-blue-600' },
                      { brand: 'Mastercard', last4: '8899', expires: '08/24', default: false, color: 'bg-red-500' },
                    ].map(card => (
                      <div key={card.last4} className={`border-2 rounded-2xl p-4 ${card.default ? 'border-orange-600' : 'border-gray-200'}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className={`w-10 h-7 rounded-md ${card.color} flex items-center justify-center text-white text-[10px] font-black`}>{card.brand.slice(0,4)}</div>
                          {card.default && <span className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full">Default</span>}
                        </div>
                        <p className="text-sm font-bold text-gray-900">{card.brand} ending in {card.last4}</p>
                        <p className="text-xs text-gray-400 mt-0.5">Expires {card.expires}</p>
                        <div className="flex gap-3 mt-3">
                          <button className="text-xs font-semibold text-orange-600 hover:underline">Edit</button>
                          <button className="text-xs font-semibold text-red-500 hover:underline">Delete</button>
                          {!card.default && <button className="text-xs font-semibold text-gray-500 hover:underline ml-auto">Set Default</button>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── SAVED ADDRESSES ── */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-extrabold text-gray-900">Saved Addresses</h1>
                    <p className="text-sm text-gray-400 mt-0.5">Manage your shipping and billing addresses</p>
                  </div>
                  <button className="flex items-center gap-1.5 px-5 py-2.5 bg-orange-600 text-white rounded-xl text-sm font-bold hover:bg-orange-700 transition-colors">
                    <FiPlus size={14} /> Add New Address
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {savedAddresses.map(addr => (
                    <div key={addr.id} className={`relative border-2 rounded-2xl p-5 ${addr.default ? 'border-orange-600' : 'border-gray-200'}`}>
                      {addr.default && (
                        <span className="absolute -top-3 left-4 bg-orange-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">Default</span>
                      )}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                            <addr.icon size={15} className="text-orange-600" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{addr.label}</p>
                            <p className="text-xs text-gray-400">{addr.name}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors"><FiEdit2 size={13} /></button>
                          <button className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"><FiTrash2 size={13} /></button>
                        </div>
                      </div>
                      <div className="space-y-1.5 mb-4">
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <FiMapPin size={12} className="text-gray-400 shrink-0" /> {addr.line1}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <FiGlobe size={12} className="text-gray-400 shrink-0" /> {addr.line2}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <FiGlobe size={12} className="text-gray-400 shrink-0" /> {addr.country}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <FiPhone size={12} className="text-gray-400 shrink-0" /> {addr.phone}
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          {addr.types.map(t => (
                            <span key={t} className="text-[10px] font-bold text-gray-600 border border-gray-200 px-2.5 py-1 rounded-lg">{t}</span>
                          ))}
                        </div>
                        {!addr.default && (
                          <button className="text-xs font-bold text-orange-600 hover:underline">Set as Default</button>
                        )}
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
