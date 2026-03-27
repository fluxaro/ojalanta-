import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiUser, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Shop', to: '/search' },
  { label: 'Categories', to: '/category/1' },
  { label: 'Vendors', to: '/vendor/1' },
];

export default function SharedNav() {
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleSearch = e => {
    e.preventDefault();
    if (q.trim()) { navigate(`/search?q=${encodeURIComponent(q.trim())}`); setSearchOpen(false); setQ(''); }
  };

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm border-b border-gray-100' : 'bg-white/95 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-1 shrink-0">
              <span className="text-xl font-black tracking-tight text-gray-900">
                Ojal<span className="text-[#000666]">anta</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(l => (
                <Link key={l.to} to={l.to}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname.startsWith(l.to.split('/').slice(0,2).join('/')) && l.to !== '/'
                      ? 'text-[#000666] bg-indigo-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}>
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
                <FiSearch size={19} />
              </button>

              {/* Cart */}
              <Link to="/cart" className="relative p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
                <FiShoppingBag size={19} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#000666] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link to="/login" className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-50 transition-colors">
                <FiUser size={19} />
              </Link>

              {/* Vendor CTA */}
              <Link to="/login"
                className="hidden md:flex items-center gap-1.5 ml-2 px-4 py-2 bg-[#000666] text-white text-sm font-semibold rounded-lg hover:bg-indigo-900 transition-colors">
                Sell on Ojalanta
              </Link>

              {/* Mobile toggle */}
              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors ml-1">
                {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-1">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                {l.label}
              </Link>
            ))}
            <Link to="/login"
              className="block mt-2 px-3 py-2.5 rounded-lg text-sm font-semibold text-center bg-[#000666] text-white">
              Sell on Ojalanta
            </Link>
          </div>
        )}
      </header>

      {/* Search overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}>
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleSearch} className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
              <FiSearch size={20} className="text-gray-400 shrink-0" />
              <input autoFocus value={q} onChange={e => setQ(e.target.value)}
                placeholder="Search products, brands, categories..."
                className="flex-1 text-base text-gray-900 placeholder-gray-400 outline-none bg-transparent" />
              <button type="button" onClick={() => setSearchOpen(false)}
                className="text-xs text-gray-400 hover:text-gray-600 font-medium px-2 py-1 rounded border border-gray-200">
                ESC
              </button>
            </form>
            <div className="px-5 py-3">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Popular searches</p>
              <div className="flex flex-wrap gap-2">
                {['Headphones', 'Watches', 'Skincare', 'Running shoes', 'Coffee'].map(s => (
                  <button key={s} onClick={() => { setQ(s); navigate(`/search?q=${s}`); setSearchOpen(false); }}
                    className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium hover:bg-indigo-50 hover:text-[#000666] transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
