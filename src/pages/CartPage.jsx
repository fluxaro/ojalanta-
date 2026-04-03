import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiShoppingBag, FiMapPin, FiLock, FiChevronRight } from 'react-icons/fi';
import { MdVerified } from 'react-icons/md';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import { useCart } from '../context/CartContext';
import { vendors } from '../data/mockData';
import { useLocale } from '../context/LocaleContext';
import Img from '../components/ui/Img';

export default function CartPage() {
  const { items, removeFromCart, updateQty, cartTotal } = useCart();
  const navigate = useNavigate();
  const { fmt, t } = useLocale();

  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  // shipping method per vendor: 'standard' | 'express'
  const [shippingMethods, setShippingMethods] = useState({});

  const discount = couponApplied ? +(cartTotal * 0.1).toFixed(2) : 0;
  const shipping = 5.99;
  const tax = +((cartTotal - discount) * 0.075).toFixed(2);
  const total = +(cartTotal - discount + shipping + tax).toFixed(2);

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === 'OJALANTA10') setCouponApplied(true);
  };

  // Group items by vendorId
  const grouped = items.reduce((acc, item) => {
    const key = item.vendorId || 1;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f6fa]">
        <SharedNav />
        <main className="pt-16 pb-20 px-4 max-w-5xl mx-auto min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 bg-orange-50 rounded-3xl flex items-center justify-center mx-auto mb-5">
              <FiShoppingBag size={40} className="text-orange-600" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">{t('yourCart')}</h2>
            <p className="text-gray-400 mb-7 text-sm">{t('emptyCart')}</p>
            <Link to="/search"
              className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-orange-700 transition-colors shadow-lg shadow-orange-200">
              {t('continueShopping')} <FiArrowRight size={15} />
            </Link>
          </div>
        </main>
        <SharedFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <SharedNav />

      <main className="pt-16 pb-24 max-w-6xl mx-auto px-4 sm:px-6">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 py-5 text-sm text-gray-500">
          <Link to="/" className="hover:text-orange-600 transition-colors">{t('home')}</Link>
          <FiChevronRight size={13} />
          <span className="text-gray-900 font-semibold">{t('yourCart')}</span>
        </nav>

        {/* Page title */}
        <h1 className="text-2xl font-extrabold text-gray-900 mb-6">
          {t('yourCart')} ({items.length} {items.length === 1 ? 'Item' : 'Items'})
        </h1>

        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* ── LEFT: VENDOR GROUPS ── */}
          <div className="flex-1 min-w-0 space-y-4">
            <AnimatePresence initial={false}>
              {Object.entries(grouped).map(([vendorId, vendorItems]) => {
                const vendor = vendors.find(v => v.id === Number(vendorId));
                const vName = vendor?.name || vendorItems[0]?.vendor || 'Vendor';
                const vVerified = vendor?.verified ?? true;
                const method = shippingMethods[vendorId] || 'standard';

                return (
                  <div
                    key={vendorId}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
                  >
                    {/* Vendor header */}
                    <div className="flex items-center justify-between px-5 py-3.5 border-b border-orange-100 bg-orange-50/50">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-black text-xs shrink-0">
                          {vendor?.avatar || vName[0]}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-gray-900 text-sm">{vName}</span>
                          {vVerified && <MdVerified size={14} className="text-emerald-500" />}
                        </div>
                      </div>
                      <Link to={`/vendor/${vendorId}`}
                        className="text-xs font-bold text-orange-600 hover:underline">
                        {t('visitStore')}
                      </Link>
                    </div>

                    {/* Items */}
                    <div className="divide-y divide-gray-50">
                      {vendorItems.map(item => (
                        <div key={item.id} className="flex gap-4 px-5 py-4">
                          {/* Image */}
                          <Link to={`/product/${item.id}`}
                            className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0 block border border-gray-100">
                            <Img src={item.image} alt={item.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                          </Link>

                          {/* Details */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 flex-1">
                                <Link to={`/product/${item.id}`}>
                                  <h3 className="font-bold text-gray-900 text-sm leading-snug hover:text-orange-600 transition-colors clamp-2 mb-1">
                                    {item.name}
                                  </h3>
                                </Link>
                                <p className="text-xs text-gray-500">Color: Black</p>
                                <p className="text-xs text-gray-500 mb-3">Condition: New</p>
                              </div>
                              <button onClick={() => removeFromCart(item.id)}
                                className="text-gray-300 hover:text-red-500 transition-colors shrink-0 p-1">
                                <FiTrash2 size={15} />
                              </button>
                            </div>

                            {/* Qty + price row */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                {/* Stepper */}
                                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                  <button
                                    onClick={() => updateQty(item.id, item.quantity - 1)}
                                    className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                                    <FiMinus size={12} />
                                  </button>
                                  <span className="w-8 text-center text-sm font-bold text-gray-900 select-none">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQty(item.id, item.quantity + 1)}
                                    className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                                    <FiPlus size={12} />
                                  </button>
                                </div>
                                <button className="text-xs font-semibold text-orange-600 hover:underline">
                                  {t('saveForLater')}
                                </button>
                              </div>
                              <div className="text-right">
                                <p className="font-extrabold text-gray-900 text-base">
                                  {fmt(item.price * item.quantity)}
                                </p>
                                {item.quantity > 1 && (
                                  <p className="text-[11px] text-gray-400">({fmt(item.price)} / ea)</p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Shipping method for this vendor */}
                    <div className="px-5 py-4 bg-orange-50/40 border-t border-orange-100">
                      <p className="text-xs font-bold text-gray-600 mb-3">
                        {t('shippingMethodFor')} {vName.split(' ')[0]}
                      </p>
                      <div className="flex gap-3">
                        {/* Standard */}
                        <button
                          onClick={() => setShippingMethods(p => ({ ...p, [vendorId]: 'standard' }))}
                          className={`flex-1 flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all text-left ${
                            method === 'standard'
                              ? 'border-orange-600 bg-orange-50'
                              : 'border-gray-200 bg-white hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${method === 'standard' ? 'border-orange-600' : 'border-gray-300'}`}>
                              {method === 'standard' && <div className="w-2 h-2 rounded-full bg-orange-600" />}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-gray-800">{t('standardShipping')}</p>
                              <p className="text-[10px] text-gray-400">{t('businessDays35')}</p>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold text-emerald-600">Free</span>
                        </button>

                        {/* Express */}
                        <button
                          onClick={() => setShippingMethods(p => ({ ...p, [vendorId]: 'express' }))}
                          className={`flex-1 flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all text-left ${
                            method === 'express'
                              ? 'border-orange-600 bg-orange-50'
                              : 'border-gray-200 bg-white hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${method === 'express' ? 'border-orange-600' : 'border-gray-300'}`}>
                              {method === 'express' && <div className="w-2 h-2 rounded-full bg-orange-600" />}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-gray-800">{t('expressShipping')}</p>
                              <p className="text-[10px] text-gray-400">{t('businessDays12')}</p>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold text-gray-800">$12.00</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </AnimatePresence>

            {/* Continue shopping */}
            <Link to="/search"
              className="flex items-center justify-center gap-2 h-12 border-2 border-dashed border-gray-200 rounded-2xl text-sm font-semibold text-gray-400 hover:text-orange-600 hover:border-orange-600 transition-colors">
              ← {t('continueShopping')}
            </Link>
          </div>

          {/* ── RIGHT: ORDER SUMMARY ── */}
          <div className="w-full lg:w-[320px] shrink-0">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-24">

              {/* Header */}
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="font-extrabold text-gray-900 text-base">{t('orderSummary')}</h2>
              </div>

              <div className="px-5 py-4 space-y-4">

                {/* Delivery address */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold text-gray-700">{t('deliveryAddress')}</p>
                    <button className="text-xs font-bold text-orange-600 hover:underline">{t('change')}</button>
                  </div>
                  <div className="flex items-start gap-2 bg-gray-50 rounded-xl p-3">
                    <FiMapPin size={14} className="text-gray-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-gray-800">John Doe</p>
                      <p className="text-xs text-gray-500 leading-relaxed">
                        123 Main Street, Apt 4B<br />
                        New York, NY 10001<br />
                        +1 (555) 123-4567
                      </p>
                    </div>
                  </div>
                </div>

                {/* Promo code */}
                <div>
                  <p className="text-xs font-bold text-gray-700 mb-2">{t('promoCode')}</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={coupon}
                      onChange={e => setCoupon(e.target.value)}
                      placeholder={t('enterCode')}
                      disabled={couponApplied}
                      className="flex-1 px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-orange-600 transition-colors bg-gray-50 disabled:opacity-60"
                    />
                    <button
                      onClick={handleCoupon}
                      disabled={couponApplied}
                      className="px-4 py-2.5 bg-orange-600 text-white text-xs font-bold rounded-xl hover:bg-orange-700 transition-colors disabled:opacity-50"
                    >
                      {couponApplied ? '✓' : t('apply')}
                    </button>
                  </div>
                  {couponApplied && (
                    <p className="text-xs text-emerald-600 font-semibold mt-1.5">10% discount applied!</p>
                  )}
                </div>

                {/* Line items */}
                <div className="space-y-2.5 pt-2 border-t border-gray-100">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">{t('subtotal')} ({items.length} items)</span>
                    <span className="font-semibold text-gray-800">{fmt(cartTotal)}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between text-sm">
                      <span className="text-emerald-600 font-semibold">Discount (10%)</span>
                      <span className="font-bold text-emerald-600">-{fmt(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">{t('shipping')}</span>
                    <span className="font-semibold text-gray-800">{fmt(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">{t('estimatedTax')}</span>
                    <span className="font-semibold text-gray-800">{fmt(tax)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                  <span className="font-extrabold text-gray-900 text-base">{t('total')}</span>
                  <span className="text-2xl font-black text-gray-900">{fmt(total)}</span>
                </div>

                {/* CTA */}
                <button
                  onClick={() => navigate('/login')}
                  className="w-full bg-orange-600 text-white py-4 rounded-xl font-extrabold text-sm hover:bg-orange-700 transition-all shadow-lg shadow-orange-200 active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                  {t('checkout')}
                </button>

                {/* Secure */}
                <div className="flex items-center justify-center gap-1.5">
                  <FiLock size={12} className="text-gray-400" />
                  <p className="text-[11px] text-gray-400 font-semibold">{t('checkout')}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
