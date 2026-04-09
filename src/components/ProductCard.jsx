import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiStar, FiMinus, FiPlus, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useLocale } from '../context/LocaleContext';
import Img from './ui/Img';

const badgeColors = {
  'Best Seller': 'bg-[#FFAC1C] text-gray-900',
  'New':         'bg-emerald-500 text-white',
  'Sale':        'bg-red-500 text-white',
  'Trending':    'bg-violet-500 text-white',
  'Hot':         'bg-[#FFAC1C] text-gray-900',
};

export default function ProductCard({ product }) {
  const { addToCart, updateQty, items } = useCart();
  const { fmt, t } = useLocale();
  const [liked, setLiked] = useState(false);

  const cartItem = items.find(i => i.id === product.id);
  const qty = cartItem?.quantity || 0;

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  const handleAdd = e => { e.preventDefault(); e.stopPropagation(); if (!product.inStock) return; addToCart(product); };
  const handleInc = e => { e.preventDefault(); e.stopPropagation(); updateQty(product.id, qty + 1); };
  const handleDec = e => { e.preventDefault(); e.stopPropagation(); updateQty(product.id, qty - 1); };
  const handleLike = e => { e.preventDefault(); e.stopPropagation(); setLiked(l => !l); };

  return (
    <Link to={`/product/${product.id}`} className="group block h-full">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-250 flex flex-col h-full">

        {/* ── Image ── */}
        <div className="relative bg-gray-50 overflow-hidden" style={{ aspectRatio: '1/1' }}>
          <Img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
          />

          {/* Top-left badge */}
          {product.badge ? (
            <span className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide ${badgeColors[product.badge] || 'bg-gray-700 text-white'}`}>
              {product.badge}
            </span>
          ) : discount ? (
            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-red-500 text-white">
              -{discount}%
            </span>
          ) : null}

          {/* Wishlist */}
          <button
            onClick={handleLike}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform z-10"
          >
            <FiHeart size={14} className={liked ? 'fill-red-500 text-red-500' : 'text-gray-400'} />
          </button>

          {/* Out of stock */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/75 backdrop-blur-[2px] flex items-center justify-center">
              <span className="text-xs font-bold text-gray-500 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
                {t('outOfStock')}
              </span>
            </div>
          )}
        </div>

        {/* ── Info ── */}
        <div className="p-3.5 flex flex-col flex-1">

          {/* Vendor */}
          <p className="text-[10px] text-[#FFAC1C] font-bold uppercase tracking-widest mb-1 clamp-1">{product.vendor}</p>

          {/* Name */}
          <h3 className="text-sm font-semibold text-gray-900 clamp-2 leading-snug mb-3 group-hover:text-[#FFAC1C] transition-colors flex-1">
            {product.name}
          </h3>

          {/* Price + rating */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold text-gray-900">{fmt(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xs text-gray-400 line-through">{fmt(product.originalPrice)}</span>
              )}
            </div>
            <div className="flex items-center gap-1 bg-[#fff8e6] px-2 py-0.5 rounded-full">
              <FiStar size={10} className="text-[#FFAC1C] fill-[#FFAC1C]/70" />
              <span className="text-[11px] text-[#e09800] font-bold">{product.rating}</span>
            </div>
          </div>

          {/* Cart control */}
          {product.inStock ? (
            qty === 0 ? (
              <button
                onClick={handleAdd}
                className="w-full py-2.5 rounded-xl bg-[#FFAC1C] text-gray-900 text-xs font-bold hover:bg-[#e09800] transition-colors flex items-center justify-center gap-1.5 active:scale-[0.97]"
              >
                <FiShoppingCart size={13} /> {t('addToCart')}
              </button>
            ) : (
              <div className="flex items-center justify-between bg-[#FFAC1C] rounded-xl px-1.5 py-1.5">
                <button
                  onClick={handleDec}
                  className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors active:scale-90"
                >
                  <FiMinus size={12} />
                </button>
                <span className="text-white text-sm font-extrabold tabular-nums">{qty}</span>
                <button
                  onClick={handleInc}
                  className="w-7 h-7 rounded-lg bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors active:scale-90"
                >
                  <FiPlus size={12} />
                </button>
              </div>
            )
          ) : (
            <button disabled className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-400 text-xs font-bold cursor-not-allowed">
              {t('outOfStock')}
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
