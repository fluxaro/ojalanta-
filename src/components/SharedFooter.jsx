import { Link } from 'react-router-dom';
import { FiTwitter, FiInstagram, FiYoutube, FiSend } from 'react-icons/fi';

export default function SharedFooter() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="text-xl font-black text-white tracking-tight block mb-4">
              Ojalanta
            </Link>
            <p className="text-sm leading-relaxed text-gray-500 max-w-xs mb-6">
              The marketplace connecting buyers with the world's best independent vendors. Quality products, trusted sellers.
            </p>
            <div className="flex gap-3">
              {[FiTwitter, FiInstagram, FiYoutube].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-[#000666] flex items-center justify-center text-gray-400 hover:text-white transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Shop', links: [{ l: 'All Products', to: '/search' }, { l: 'Categories', to: '/category/1' }, { l: 'New Arrivals', to: '/search' }, { l: 'Best Sellers', to: '/search' }] },
            { title: 'Vendors', links: [{ l: 'Become a Vendor', to: '/login' }, { l: 'Vendor Dashboard', to: '/vendor-dashboard' }, { l: 'Seller Guide', to: '/' }, { l: 'Fees & Pricing', to: '/' }] },
            { title: 'Help', links: [{ l: 'Customer Service', to: '/' }, { l: 'Track Order', to: '/dashboard' }, { l: 'Returns', to: '/' }, { l: 'Privacy Policy', to: '/' }] },
          ].map(col => (
            <div key={col.title}>
              <p className="text-white text-sm font-semibold mb-4">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map(({ l, to }) => (
                  <li key={l}>
                    <Link to={to} className="text-sm text-gray-500 hover:text-white transition-colors">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-gray-800 pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold text-sm mb-1">Stay in the loop</p>
            <p className="text-gray-500 text-sm">New arrivals, deals, and vendor spotlights — weekly.</p>
          </div>
          <form className="flex gap-2 w-full sm:w-auto" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="your@email.com"
              className="flex-1 sm:w-60 px-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#000666] transition-colors" />
            <button type="submit"
              className="px-4 py-2.5 bg-[#000666] hover:bg-indigo-800 text-white rounded-lg transition-colors shrink-0">
              <FiSend size={15} />
            </button>
          </form>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-gray-600 text-xs">© 2026 Ojalanta Marketplace. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-gray-600">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
