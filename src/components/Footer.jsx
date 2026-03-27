import { Link } from 'react-router-dom';
import { Zap, Globe, MessageCircle, GitFork, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6c47ff] to-[#a78bfa] flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="text-white font-bold text-xl">Ojal<span className="text-[#6c47ff]">anta</span></span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              The premium marketplace connecting buyers with the world's best independent vendors.
            </p>
            <div className="flex items-center gap-3">
              {[Globe, MessageCircle, GitFork].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Marketplace', links: ['Browse Products', 'Top Vendors', 'Categories', 'Trending'] },
            { title: 'Vendors', links: ['Become a Vendor', 'Vendor Dashboard', 'Pricing', 'Success Stories'] },
            { title: 'Support', links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-white/40 hover:text-white text-sm transition-colors flex items-center gap-1 group">
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2026 Ojalanta. All rights reserved.</p>
          <p className="text-white/20 text-xs">Built with ❤️ for independent creators</p>
        </div>
      </div>
    </footer>
  );
}
