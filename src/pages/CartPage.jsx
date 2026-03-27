import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FiMinus, FiPlus, FiArrowRight, FiShoppingBag, FiTag, FiTrash2, FiChevronRight } from 'react-icons/fi';
import { MdAddCircleOutline } from 'react-icons/md';
import { BsShieldCheck, BsTruck, BsLightningCharge } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQty, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const shipping = cartTotal > 50 ? 0 : 9.99;
  const tax = +(cartTotal * 0.08).toFixed(2);
  const total = cartTotal + shipping + tax;
  const savings = items.reduce((s, i) => s + (i.originalPrice ? (i.originalPrice - i.price) * i.quantity : 0), 0);

  /* ── Empty state ── */
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#f4f6fb]">
        <SharedNav />
        <main className="pt-16 pb-20 px-4 max-w-7xl mx-auto min-h-[70vh] flex items-center justify-center">
          <div className="text-center">
            <div className="w-28 h-28 bg-indigo-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">
              <FiShoppingBag size={44} className="text-[#000666]" />
            </div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-400 mb-8 text-sm">Add some items and they'll show up here.</p>
            <Link to="/search"
              className="inline-flex items-center gap-2 bg-[#000666] text-white px-8 py-3.5 rounded-xl font-bold text-sm hover:bg-indigo-900 transition-colors shadow-lg shadow-indigo-200">
              Start Shopping <FiArrowRight size={15} />
            </Link>
          </div>
        </main>
        <SharedFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      <SharedNav />

      <main className="pt-16 pb-28 px-4 max-w-7xl mx-auto">

        {/* ── Page header ── */}
        <div className="pt-10 mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-bold text-[#000666] uppercase tracking-widest mb-1">Review & Checkout</p>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Shopping Cart
              <span className="ml-3 text-base font-semibold text-gray-400">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </h1>
          </div>
          <button onClick={clearCart}
            className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors">
            <FiTrash2 size={14} /> Clear all
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ── CART ITEMS ── */}
          <div className="lg:col-span-8 space-y-3">
            <AnimatePresence initial={false}>
              {items.map((item, i) => {
                const lineTotal = (item.price * item.quantity).toFixed(2);
                const saved = item.originalPrice ? ((item.originalPrice - item.price) * item.quantity).toFixed(2) : null;
                const discount = item.originalPrice
                  ? Math.round((1 - item.price / item.originalPrice) * 100)
                  : null;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -30, scale: 0.96 }}
                    transition={{ delay: i * 0.04, duration: 0.25 }}
                    className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex gap-0">

                      {/* Image */}
                      <Link
                        to={`/product/${item.id}`}
                        className="relative shrink-0 w-[120px] sm:w-[140px] self-stretch overflow-hidden bg-gray-50 block"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-400"
                        />
                        {discount && (
                          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md">
                            -{discount}%
                          </span>
                        )}
                      </Link>

                      {/* Content */}
                      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between min-w-0">

                        {/* Top row */}
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="min-w-0">
                            <p className="text-[10px] font-bold text-[#000666] uppercase tracking-widest mb-1">{item.vendor}</p>
                            <Link to={`/product/${item.id}`}>
                              <h3 className="font-bold text-gray-900 text-sm leading-snug hover:text-[#000666] transition-colors clamp-2">
                                {item.name}
                              </h3>
                            </Link>

                            {/* Price row */}
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-base font-extrabold text-gray-900">${item.price}</span>
                              {item.originalPrice && (
                                <span className="text-xs text-gray-400 line-through">${item.originalPrice}</span>
                              )}
                              {saved && (
                                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                                  Save ${saved}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Line total */}
                          <div className="text-right shrink-0">
                            <p className="text-lg font-extrabold text-[#000666]">${lineTotal}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">total</p>
                          </div>
                        </div>

                        {/* Bottom row — qty + remove */}
                        <div className="flex items-center justify-between">
                          {/* Qty stepper */}
                          <div className="flex items-center gap-0 bg-gray-100 rounded-xl overflow-hidden">
                            <button
                              onClick={() => updateQty(item.id, item.quantity - 1)}
                              className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors active:scale-90"
                            >
                              <FiMinus size={13} />
                            </button>
                            <span className="w-10 text-center text-sm font-extrabold text-gray-900 select-none">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.quantity + 1)}
                              className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors active:scale-90"
                            >
                              <FiPlus size={13} />
                            </button>
                          </div>

                          {/* Remove */}
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-red-500 transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
                          >
                            <FiTrash2 size={13} /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Continue shopping */}
            <Link to="/search"
              className="flex items-center justify-center gap-2 h-14 border-2 border-dashed border-gray-200 rounded-2xl text-sm font-semibold text-gray-400 hover:text-[#000666] hover:border-[#000666] transition-colors group">
              <MdAddCircleOutline size={18} className="group-hover:scale-110 transition-transform" />
              Continue Shopping
            </Link>
          </div>

          {/* ── ORDER SUMMARY ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24 rounded-2xl overflow-hidden shadow-[0_8px_48px_-8px_rgba(0,6,102,0.12)] border border-gray-100">

              {/* Header */}
              <div className="bg-[#000666] px-6 py-5">
                <h2 className="text-base font-extrabold text-white">Order Summary</h2>
                <p className="text-indigo-300 text-xs mt-0.5">{items.length} {items.length === 1 ? 'item' : 'items'} in your cart</p>
              </div>

              <div className="bg-white px-6 py-5 space-y-3">

                {/* Line items */}
                {[
                  { label: 'Subtotal',   val: `$${cartTotal.toFixed(2)}`,                        highlight: false },
                  { label: 'Shipping',   val: shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`, highlight: shipping === 0 },
                  { label: 'Tax (8%)',   val: `$${tax.toFixed(2)}`,                               highlight: false },
                ].map(({ label, val, highlight }) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-500">{label}</span>
                    <span className={`font-semibold ${highlight ? 'text-emerald-600' : 'text-gray-800'}`}>{val}</span>
                  </div>
                ))}

                {/* Savings callout */}
                {savings > 0 && (
                  <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2.5">
                    <BsLightningCharge size={13} className="text-emerald-600 shrink-0" />
                    <p className="text-xs font-semibold text-emerald-700">
                      You're saving <span className="font-extrabold">${savings.toFixed(2)}</span> on this order
                    </p>
                  </div>
                )}

                {/* Free shipping nudge */}
                {shipping > 0 && (
                  <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2.5">
                    <FiTag size={13} className="text-amber-600 shrink-0" />
                    <p className="text-xs text-amber-700 font-medium">
                      Add <span className="font-extrabold">${(50 - cartTotal).toFixed(2)}</span> more for free shipping
                    </p>
                  </div>
                )}

                {/* Total */}
                <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-black text-[#000666]">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-white px-6 pb-6">
                <button
                  onClick={() => navigate('/login')}
                  className="w-full bg-[#000666] text-white py-4 rounded-xl font-extrabold text-sm hover:bg-indigo-900 transition-all shadow-lg shadow-indigo-200 active:scale-[0.98] flex items-center justify-center gap-2 group"
                >
                  Proceed to Checkout
                  <FiArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
                <p className="text-[10px] text-center text-gray-400 font-semibold uppercase tracking-widest mt-3">
                  Secured by Ojalanta Pay
                </p>
              </div>

              {/* Trust row */}
              <div className="bg-gray-50 border-t border-gray-100 px-6 py-4 grid grid-cols-2 gap-3">
                {[
                  { icon: BsShieldCheck, title: 'Buyer Protection', desc: 'Full refund guarantee' },
                  { icon: BsTruck,       title: 'Insured Delivery', desc: 'Tracked & insured' },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-2">
                    <Icon size={15} className="text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11px] font-bold text-gray-800">{title}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </motion.div>
        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
