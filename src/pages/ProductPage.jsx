import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiChevronRight, FiMinus, FiPlus, FiHeart, FiShare2, FiStar, FiTruck, FiRefreshCw, FiShield, FiMapPin, FiCalendar } from 'react-icons/fi';
import { MdVerified, MdLocalShipping } from 'react-icons/md';
import { BsShieldCheck, BsBagPlus, BsBoxSeam } from 'react-icons/bs';
import SharedNav from '../components/SharedNav';
import SharedFooter from '../components/SharedFooter';
import ProductCard from '../components/ProductCard';
import { products as mockProducts, vendors as mockVendors } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { productsApi, vendorsApi } from '../api';
import { useLocale } from '../context/LocaleContext';

const TABS = ['Product Details', 'Specifications', 'Reviews (48)', 'Q&A'];

const reviews = [
  { name: 'Adaeze O.', avatar: 'AO', rating: 5, date: 'Mar 20, 2026', text: 'Absolutely love this product! The quality is top-notch and delivery was super fast. Will definitely order again from this vendor.' },
  { name: 'Emeka N.', avatar: 'EN', rating: 5, date: 'Mar 18, 2026', text: 'Arrived well packaged and exactly as described. Very happy with my purchase. The vendor was responsive and professional.' },
  { name: 'Fatima B.', avatar: 'FB', rating: 4, date: 'Mar 15, 2026', text: 'Good quality product. Packaging was excellent and it arrived on time. Slightly different shade than the photo but still great.' },
  { name: 'Chidi A.', avatar: 'CA', rating: 5, date: 'Mar 12, 2026', text: 'Exceeded my expectations. Premium feel, great build quality. This is now my go-to vendor on Ojalanta.' },
];

export default function ProductPage() {
  const { id } = useParams();

  const [apiProduct, setApiProduct] = useState(null);
  const [apiVendor,  setApiVendor]  = useState(null);
  const [allProducts, setAllProducts] = useState(mockProducts);

  useEffect(() => {
    productsApi.getById(id)
      .then(r => { const p = r?.data || r; setApiProduct(p); })
      .catch(() => {});
    productsApi.getAll()
      .then(r => { const ps = r?.data || r; if (Array.isArray(ps) && ps.length) setAllProducts(ps); })
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    if (apiProduct?.vendorId) {
      vendorsApi.getById(apiProduct.vendorId)
        .then(r => setApiVendor(r?.data || r))
        .catch(() => {});
    }
  }, [apiProduct]);

  const product = apiProduct || mockProducts.find(p => p.id === Number(id)) || mockProducts[0];
  const vendor  = apiVendor  || mockVendors.find(v => v.id === product.vendorId) || mockVendors[0];
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { fmt, t } = useLocale();

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  // Simulate 4 gallery images using the same image
  const galleryImgs = [product.image, product.image, product.image, product.image];

  return (
    <div className="min-h-screen bg-white">
      <SharedNav />

      <main className="pt-16 pb-20 max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── BREADCRUMB ── */}
        <nav className="flex items-center gap-1.5 py-5 text-xs text-gray-400 flex-wrap">
          <Link to="/" className="hover:text-[#000666] transition-colors">{t('home')}</Link>
          <FiChevronRight size={11} />
          <Link to="/category/1" className="hover:text-[#000666] transition-colors">Categories</Link>
          <FiChevronRight size={11} />
          <Link to={`/category/1`} className="hover:text-[#000666] transition-colors">{product.category}</Link>
          <FiChevronRight size={11} />
          <span className="text-gray-600 font-medium clamp-1">{product.name}</span>
        </nav>

        {/* ── PRODUCT SECTION ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">

          {/* LEFT — Gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative bg-gray-50 rounded-2xl overflow-hidden aspect-square border border-gray-100">
              <img
                src={galleryImgs[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {/* Wishlist */}
              <button
                onClick={() => setLiked(l => !l)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform"
              >
                <FiHeart size={16} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
              </button>
              {discount && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-lg">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {galleryImgs.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImg === i ? 'border-[#000666] shadow-md' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT — Product info */}
          <div className="flex flex-col">

            {/* Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                <MdVerified size={12} /> Official Vendor
              </span>
              {product.badge && (
                <span className="px-2.5 py-1 rounded-full bg-[#000666] text-white text-[11px] font-bold">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight mb-3">
              {product.name}
            </h1>

            {/* Rating row */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <FiStar key={s} size={14} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-700">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews.toLocaleString()} reviews)</span>
              <span className="text-sm text-emerald-600 font-semibold">· {Math.floor(product.reviews * 0.04)} sold</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-gray-100">
              <span className="text-4xl font-extrabold text-gray-900">{fmt(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through">{fmt(product.originalPrice)}</span>
              )}
              {discount && (
                <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-lg">Save {discount}%</span>
              )}
            </div>

            {/* Color options */}
            <div className="mb-6">
              <p className="text-sm font-bold text-gray-700 mb-3">Available Colors</p>
              <div className="flex gap-2">
                {['#1a1a2e', '#4a90d9', '#2d5a27'].map((color, i) => (
                  <button
                    key={color}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${i === 0 ? 'border-[#000666] scale-110 shadow-md' : 'border-transparent hover:border-gray-400'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Qty + Actions */}
            <div className="flex items-center gap-3 mb-4">
              {/* Qty stepper */}
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <FiMinus size={14} />
                </button>
                <span className="w-12 text-center font-bold text-gray-900 text-sm">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  <FiPlus size={14} />
                </button>
              </div>
              <span className="text-xs text-gray-400">Only 12 left in stock</span>
            </div>

            <div className="flex gap-3 mb-6">
              <button
                onClick={handleAdd}
                className={`flex-1 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  added
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#000666] text-white hover:bg-indigo-900 shadow-lg shadow-indigo-200'
                }`}
              >
                <BsBagPlus size={16} />
                {added ? 'Added to Cart ✓' : t('cart')}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 rounded-xl font-bold text-sm border-2 border-[#000666] text-[#000666] hover:bg-[#000666] hover:text-white transition-all active:scale-[0.98]"
              >
                Buy Now
              </button>
            </div>

            {/* Description */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <p className="text-sm font-bold text-gray-700 mb-2">Description</p>
              <ul className="space-y-1.5">
                {[
                  'Premium quality materials sourced from verified suppliers',
                  'Designed for everyday use with durability in mind',
                  'Compatible with all standard accessories and add-ons',
                  'Backed by our 30-day buyer protection guarantee',
                ].map(point => (
                  <li key={point} className="flex items-start gap-2 text-sm text-gray-500">
                    <span className="text-[#000666] mt-0.5 shrink-0">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Shipping info */}
            <div className="mb-6 pb-6 border-b border-gray-100">
              <p className="text-sm font-bold text-gray-700 mb-3">Shipping Information</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: FiMapPin,    label: 'Ships from', val: 'Lagos, NG' },
                  { icon: FiTruck,     label: 'Shipping',   val: 'Standard' },
                  { icon: FiCalendar,  label: 'Est. Arrival', val: 'Oct 27, 2026' },
                ].map(({ icon: Icon, label, val }) => (
                  <div key={label} className="flex items-start gap-2">
                    <Icon size={14} className="text-gray-400 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-400">{label}</p>
                      <p className="text-xs font-semibold text-gray-700">{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Share */}
            <button className="flex items-center gap-2 text-xs text-gray-400 hover:text-[#000666] transition-colors self-start">
              <FiShare2 size={14} /> Share this product
            </button>
          </div>
        </div>

        {/* ── SELLER + RETURN POLICY ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">

          {/* Sold By */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Sold By</p>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center text-[#000666] font-black text-lg shrink-0">
                {vendor.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <Link to={`/vendor/${vendor.id}`} className="font-extrabold text-gray-900 hover:text-[#000666] transition-colors">
                    {vendor.name}
                  </Link>
                  {vendor.verified && <MdVerified size={15} className="text-emerald-500 shrink-0" />}
                </div>
                <div className="flex items-center gap-1">
                  <FiStar size={12} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs font-semibold text-gray-700">{vendor.rating}</span>
                  <span className="text-xs text-gray-400">· {vendor.sales.toLocaleString()} sales</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4 text-center">
              <div className="bg-gray-50 rounded-xl py-2.5">
                <p className="text-base font-extrabold text-gray-900">{vendor.sales.toLocaleString()}</p>
                <p className="text-[10px] text-gray-400">Followers</p>
              </div>
              <div className="bg-gray-50 rounded-xl py-2.5">
                <p className="text-base font-extrabold text-gray-900">{vendor.products}</p>
                <p className="text-[10px] text-gray-400">Products</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Link to={`/vendor/${vendor.id}`} className="flex-1">
                <button className="w-full py-2.5 border border-[#000666] text-[#000666] rounded-xl text-xs font-bold hover:bg-[#000666] hover:text-white transition-all">
                  Visit Store
                </button>
              </Link>
              <button className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-xs font-bold hover:bg-gray-200 transition-colors">
                Message
              </button>
            </div>
          </div>

          {/* Return & Warranty */}
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Return & Warranty Policies</p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: FiRefreshCw, title: '30 Days Return', desc: 'Return within 30 days for a full refund if not satisfied.' },
                { icon: FiShield,    title: '1 Year Warranty', desc: 'All items are covered against manufacturing defects.' },
                { icon: BsShieldCheck, title: 'Secure Payment', desc: 'Your payment information is always encrypted.' },
                { icon: BsBoxSeam,   title: 'Support 24/7', desc: 'Contact our support team anytime for assistance.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon size={15} className="text-[#000666]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-800">{title}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── TABS ── */}
        <div className="mb-16">
          <div className="flex gap-0 border-b border-gray-200 mb-8 overflow-x-auto">
            {TABS.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-6 py-3.5 text-sm font-bold whitespace-nowrap transition-colors border-b-2 -mb-px ${
                  activeTab === i
                    ? 'border-[#000666] text-[#000666]'
                    : 'border-transparent text-gray-400 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 0 && (
            <div className="max-w-3xl">
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {product.name} is crafted with premium materials to deliver exceptional performance and durability.
                Whether you're using it daily or for special occasions, this product is designed to meet the highest standards
                of quality and reliability. Each unit undergoes rigorous quality control before shipping.
              </p>
              <div className="space-y-2">
                {[
                  'Dual Noise Sensor Technology for superior performance',
                  'Optimised processing for enhanced user experience',
                  'Wireless connectivity up to 30 metres range',
                  'Adaptive control automatically adjusts to your environment',
                ].map(f => (
                  <div key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-[#000666] font-bold mt-0.5 shrink-0">›</span>
                    <span><span className="font-semibold text-gray-800">{f.split(' ').slice(0,3).join(' ')}:</span> {f.split(' ').slice(3).join(' ')}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 1 && (
            <div className="max-w-lg">
              <dl className="divide-y divide-gray-100">
                {[
                  ['Brand', vendor.name],
                  ['Category', product.category],
                  ['Rating', `${product.rating} / 5`],
                  ['Reviews', product.reviews.toLocaleString()],
                  ['In Stock', product.inStock ? 'Yes' : 'No'],
                  ['Vendor', vendor.name],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-3 text-sm">
                    <dt className="text-gray-400 font-medium">{k}</dt>
                    <dd className="font-semibold text-gray-800">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {activeTab === 2 && (
            <div>
              {/* Rating summary */}
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-gray-100">
                <div className="text-center">
                  <p className="text-5xl font-extrabold text-gray-900">{product.rating}</p>
                  <div className="flex justify-center gap-0.5 my-1">
                    {[1,2,3,4,5].map(s => (
                      <FiStar key={s} size={14} className={s <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <p className="text-xs text-gray-400">{product.reviews.toLocaleString()} reviews</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5,4,3,2,1].map(star => (
                    <div key={star} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-3">{star}</span>
                      <FiStar size={10} className="text-amber-400 fill-amber-400 shrink-0" />
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full"
                          style={{ width: `${star === 5 ? 72 : star === 4 ? 18 : star === 3 ? 6 : star === 2 ? 3 : 1}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-gray-400 w-6">{star === 5 ? '72%' : star === 4 ? '18%' : star === 3 ? '6%' : star === 2 ? '3%' : '1%'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Review cards — 2 col */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-[#000666] flex items-center justify-center text-white font-bold text-sm shrink-0">
                        {r.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm text-gray-900">{r.name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex gap-0.5">
                            {[1,2,3,4,5].map(s => (
                              <FiStar key={s} size={10} className={s <= r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
                            ))}
                          </div>
                          <span className="text-[10px] text-gray-400">{r.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 3 && (
            <div className="max-w-2xl">
              <div className="space-y-4">
                {[
                  { q: 'Does this come with a warranty?', a: 'Yes, all products from verified vendors come with a minimum 1-year warranty.' },
                  { q: 'Can I return this if it doesn\'t fit?', a: 'Absolutely. We offer 30-day hassle-free returns on all eligible items.' },
                  { q: 'How long does delivery take?', a: 'Standard delivery takes 3–7 business days depending on your location.' },
                ].map(({ q, a }, i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                    <p className="font-bold text-sm text-gray-900 mb-2">Q: {q}</p>
                    <p className="text-sm text-gray-600">A: {a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ── YOU MIGHT ALSO LIKE ── */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">{t('youMightAlsoLike')}</h2>
            <Link to="/search" className="text-sm font-semibold text-[#000666] hover:underline">{t('viewAll')}</Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

      </main>

      <SharedFooter />
    </div>
  );
}
