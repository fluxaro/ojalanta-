import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiTwitter, FiInstagram, FiFacebook, FiYoutube,
  FiPhone, FiMail, FiMapPin, FiArrowRight,
  FiShield, FiTruck, FiRefreshCw, FiHeadphones
} from 'react-icons/fi';
import { useLocale } from '../context/LocaleContext';
import Logo from './Logo';

const LINKS = {
  company: [
    { l: 'About Us',    to: '/'           },
    { l: 'Careers',     to: '/'           },
    { l: 'Blog',        to: '/'           },
    { l: 'Press',       to: '/'           },
    { l: 'Partners',    to: '/'           },
  ],
  shop: [
    { l: 'All Products',  to: '/search'     },
    { l: 'Flash Deals',   to: '/search'     },
    { l: 'New Arrivals',  to: '/search'     },
    { l: 'Collections',   to: '/category/1' },
    { l: 'Vendors',       to: '/vendors'    },
  ],
  support: [
    { l: 'My Account',     to: '/dashboard' },
    { l: 'Track Order',    to: '/dashboard' },
    { l: 'Returns Policy', to: '/'          },
    { l: 'Help Center',    to: '/'          },
    { l: 'Vendor Sign Up', to: '/login'     },
  ],
};

const SOCIALS = [
  { Icon: FiFacebook,  href: '#', label: 'Facebook'  },
  { Icon: FiInstagram, href: '#', label: 'Instagram' },
  { Icon: FiTwitter,   href: '#', label: 'Twitter'   },
  { Icon: FiYoutube,   href: '#', label: 'YouTube'   },
];

const TRUST = [
  { icon: FiTruck,       title: 'Free Shipping',   desc: 'On orders over ₦50,000' },
  { icon: FiShield,      title: 'Secure Payments', desc: '256-bit SSL encryption'  },
  { icon: FiRefreshCw,   title: 'Easy Returns',    desc: '30-day return policy'    },
  { icon: FiHeadphones,  title: '24/7 Support',    desc: 'Always here to help'     },
];

export default function SharedFooter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLocale();

  const handleSubmit = e => {
    e.preventDefault();
    if (email.trim()) { setSubmitted(true); setEmail(''); setTimeout(() => setSubmitted(false), 3000); }
  };

  return (
    <footer style={{ backgroundColor: '#C47A00' }} className="text-white">

      {/* ── TRUST BAR ── */}
      <div className="border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-white text-sm font-bold leading-tight">{title}</p>
                  <p className="text-white/75 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── NEWSLETTER BAND ── */}
      <div className="bg-black/10 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-xl font-extrabold mb-1">{t('subscribeNewsletter')}</h3>
              <p className="text-white/75 text-sm">{t('subscribeDesc')}</p>
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
                className="flex-1 md:w-72 px-4 py-3 rounded-xl bg-white/15 border border-white/20 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-white text-[#C47A00] text-sm font-extrabold rounded-xl hover:bg-white/90 transition-colors flex items-center gap-2 shrink-0"
              >
                {submitted ? '✓ Subscribed' : <>{t('subscribe')} <FiArrowRight size={14} /></>}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ── MAIN GRID ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">

          {/* Brand col */}
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <Logo size="md" dark />
            </Link>
            <p className="text-sm leading-relaxed text-white/75 mb-6 max-w-xs">
              {t('footerDesc')}
            </p>

            {/* Socials */}
            <div className="flex gap-2.5 mb-8">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label}
                  className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white border border-white/15 flex items-center justify-center text-white hover:text-[#C47A00] transition-all">
                  <Icon size={15} />
                </a>
              ))}
            </div>

            {/* Contact */}
            <ul className="space-y-3">
              <li>
                <a href="mailto:support@ojalanta.com" className="flex items-center gap-2.5 text-sm text-white/75 hover:text-white transition-colors">
                  <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <FiMail size={13} className="text-white" />
                  </div>
                  support@ojalanta.com
                </a>
              </li>
              <li>
                <a href="tel:+2348000000000" className="flex items-center gap-2.5 text-sm text-white/75 hover:text-white transition-colors">
                  <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                    <FiPhone size={13} className="text-white" />
                  </div>
                  +234 800 000 0000
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/75">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <FiMapPin size={13} className="text-white" />
                </div>
                42 Adeola Odeku St, Victoria Island, Lagos
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-white text-xs font-extrabold uppercase tracking-widest mb-5">Company</p>
            <ul className="space-y-3">
              {LINKS.company.map(({ l, to }) => (
                <li key={l}>
                  <Link to={to} className="text-sm text-white/75 hover:text-white font-medium transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <p className="text-white text-xs font-extrabold uppercase tracking-widest mb-5">{t('shop')}</p>
            <ul className="space-y-3">
              {LINKS.shop.map(({ l, to }) => (
                <li key={l}>
                  <Link to={to} className="text-sm text-white/75 hover:text-white font-medium transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <p className="text-white text-xs font-extrabold uppercase tracking-widest mb-5">{t('customerCare')}</p>
            <ul className="space-y-3">
              {LINKS.support.map(({ l, to }) => (
                <li key={l}>
                  <Link to={to} className="text-sm text-white/75 hover:text-white font-medium transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/60 text-xs">{t('allRights')}</p>
          <div className="flex items-center gap-1 flex-wrap justify-center">
            {['Visa', 'Mastercard', 'Verve', 'PayStack', 'Flutterwave'].map(p => (
              <span key={p} className="px-2.5 py-1 rounded-md bg-white/15 border border-white/15 text-[10px] font-bold text-white/80">
                {p}
              </span>
            ))}
          </div>
          <div className="flex gap-5 text-xs text-white/60">
            <a href="#" className="hover:text-white transition-colors">{t('privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('terms')}</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
