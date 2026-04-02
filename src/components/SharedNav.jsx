import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FiSearch, FiShoppingBag, FiUser, FiMenu, FiX,
  FiLogOut, FiGrid, FiHeart, FiPhone, FiMail,
  FiChevronDown
} from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';

const NAV_KEYS = [
  { key: 'home',       to: '/'          },
  { key: 'shop',       to: '/search'    },
  { key: 'vendors',    to: '/vendors'   },
  { key: 'categories', to: '/category/1'},
];

export default function SharedNav() {
  const { cartCount, cartTotal } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const { currency, setCurrency, language, setLanguage, fmt, t, RATES, LANGUAGES } = useLocale();
  const location  = useLocation();
  const navigate  = useNavigate();

  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [q,            setQ]            = useState('');
  const [scrolled,     setScrolled]     = useState(false);

  const userMenuRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMobileOpen(false); setUserMenuOpen(false); }, [location.pathname]);

  useEffect(() => {
    const h = e => { if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const handleSearch = e => {
    e.preventDefault();
    if (q.trim()) { navigate(`/search?q=${encodeURIComponent(q.trim())}`); setQ(''); }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <>
      {/* ── TOP BAR ── */}
      <div className="bg-[#000666] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          {/* Left — contact */}
          <div className="hidden sm:flex items-center gap-5">
            <a href="tel:+2348000000000" className="flex items-center gap-1.5 text-indigo-200 hover:text-white transition-colors">
              <FiPhone size={11} /> +234 800 000 0000
            </a>
            <a href="mailto:support@ojalanta.com" className="flex items-center gap-1.5 text-indigo-200 hover:text-white transition-colors">
              <FiMail size={11} /> support@ojalanta.com
            </a>
          </div>

          {/* Right — language + currency */}
          <div className="flex items-center gap-3 ml-auto">
            <select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              className="bg-transparent text-indigo-200 text-xs border-none outline-none cursor-pointer hover:text-white"
            >
              {LANGUAGES.map(l => <option key={l} className="text-gray-900">{l}</option>)}
            </select>
            <span className="text-indigo-400">|</span>
            <select
              value={currency}
              onChange={e => setCurrency(e.target.value)}
              className="bg-transparent text-indigo-200 text-xs border-none outline-none cursor-pointer hover:text-white"
            >
              {Object.keys(RATES).map(c => <option key={c} className="text-gray-900">{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* ── MAIN NAV ── */}
      <header className={`sticky top-0 z-50 bg-white transition-shadow duration-200 ${scrolled ? 'shadow-md' : 'border-b border-gray-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 h-16">

            {/* Logo */}
            <Link to="/" className="shrink-0">
              <span className="text-xl font-black tracking-tight text-gray-900">
                Ojal<span className="text-[#000666]">anta</span>
              </span>
            </Link>

            {/* Search bar — inline, desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl items-center bg-gray-100 rounded-xl overflow-hidden border border-transparent focus-within:border-[#000666] focus-within:bg-white transition-all">
              <input
                value={q}
                onChange={e => setQ(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="flex-1 px-4 py-2.5 text-sm bg-transparent outline-none text-gray-800 placeholder-gray-400"
              />
              <button type="submit" className="px-4 py-2.5 text-gray-500 hover:text-[#000666] transition-colors">
                <FiSearch size={17} />
              </button>
            </form>

            {/* Right actions */}
            <div className="flex items-center gap-1 ml-auto">

              {/* Wishlist */}
              <Link to="/dashboard" className="relative p-2 rounded-lg text-gray-500 hover:text-[#000666] hover:bg-gray-50 transition-colors hidden sm:flex">
                <FiHeart size={19} />
              </Link>

              {/* Cart */}
              <Link to="/cart" className="relative flex items-center gap-2 px-3 py-2 rounded-xl text-gray-700 hover:bg-gray-50 transition-colors">
                <div className="relative">
                  <FiShoppingBag size={20} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#000666] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-[10px] text-gray-400 leading-none">{t('cart')}</p>
                  <p className="text-xs font-bold text-gray-900 leading-none mt-0.5">
                    {fmt(cartTotal)}
                  </p>
                </div>
              </Link>

              {/* Account */}
              {isAuthenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setUserMenuOpen(o => !o)}
                    className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#000666] flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {(user?.name || user?.email || 'U')[0].toUpperCase()}
                    </div>
                    <div className="hidden md:block text-left">
                      <p className="text-[10px] text-gray-400 leading-none">{t('hello')}</p>
                      <p className="text-xs font-bold text-gray-900 leading-none mt-0.5 max-w-[80px] truncate">
                        {user?.name?.split(' ')[0] || 'Account'}
                      </p>
                    </div>
                    <FiChevronDown size={13} className="text-gray-400 hidden md:block" />
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-50">
                      <Link to="/dashboard" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <FiUser size={14} className="text-gray-400" /> {t('myAccount')}
                      </Link>
                      <Link to="/vendor-dashboard" className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                        <FiGrid size={14} className="text-gray-400" /> {t('vendorDashboard')}
                      </Link>
                      <div className="border-t border-gray-100 my-1" />
                      <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                        <FiLogOut size={14} /> {t('signOut')}
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                    <FiUser size={16} />
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-[10px] text-gray-400 leading-none">{t('hello')}</p>
                    <p className="text-xs font-bold text-gray-900 leading-none mt-0.5">{t('signIn')}</p>
                  </div>
                </Link>
              )}

              {/* Mobile toggle */}
              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors ml-1">
                {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </div>

          {/* ── BOTTOM NAV ROW ── */}
          <nav className="hidden md:flex items-center gap-1 border-t border-gray-100 py-1.5">
            {NAV_KEYS.map(l => (
              <Link key={l.to} to={l.to}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  (l.to === '/' ? location.pathname === '/' : location.pathname.startsWith(l.to))
                    ? 'text-[#000666] font-bold'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}>
                {t(l.key)}
              </Link>
            ))}
            <Link to="/vendors" className="ml-auto px-3.5 py-1.5 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">
              {t('allVendors')}
            </Link>
            {!isAuthenticated && (
              <Link to="/login"
                className="ml-2 px-4 py-1.5 bg-[#000666] text-white text-sm font-semibold rounded-lg hover:bg-indigo-900 transition-colors">
                {t('sellOnOjalanta')}
              </Link>
            )}
          </nav>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-xl overflow-hidden mb-3">
              <input value={q} onChange={e => setQ(e.target.value)} placeholder={t('search')}
                className="flex-1 px-4 py-2.5 text-sm bg-transparent outline-none" />
              <button type="submit" className="px-3 text-gray-500"><FiSearch size={16} /></button>
            </form>
            {NAV_KEYS.map(l => (
              <Link key={l.to} to={l.to}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                {t(l.key)}
              </Link>
            ))}
            <Link to="/login" className="block mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-center bg-[#000666] text-white">
              {t('sellOnOjalanta')}
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
