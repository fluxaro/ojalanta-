import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff,
  FiUser, FiShoppingBag, FiShield, FiTruck, FiStar
} from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';
import { MdVerifiedUser } from 'react-icons/md';
import SharedFooter from '../components/SharedFooter';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';

export default function LoginPage() {
  const [tab, setTab] = useState('login');
  const [role, setRole] = useState('customer');
  const [showPass, setShowPass] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail]       = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [regName,     setRegName]     = useState('');
  const [regEmail,    setRegEmail]    = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm,  setRegConfirm]  = useState('');
  const [regAgree,    setRegAgree]    = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError,  setFormError]  = useState('');

  const { login, register } = useAuth();
  const { t } = useLocale();
  const navigate = useNavigate();

  const handleLogin = async e => {
    e.preventDefault();
    setFormError('');
    if (!loginEmail || !loginPassword) { setFormError('Please fill in all fields.'); return; }
    setSubmitting(true);
    try {
      await login(loginEmail, loginPassword);
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message || 'Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async e => {
    e.preventDefault();
    setFormError('');
    if (!regName || !regEmail || !regPassword) { setFormError('Please fill in all fields.'); return; }
    if (regPassword !== regConfirm) { setFormError('Passwords do not match.'); return; }
    if (!regAgree) { setFormError('Please accept the terms.'); return; }
    setSubmitting(true);
    try {
      await register(regName, regEmail, regPassword, role);
      navigate('/dashboard');
    } catch (err) {
      setFormError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6fb]">
      {/* Top bar */}
      <div className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-3.5">
        <Link to="/" className="text-2xl font-black tracking-tighter text-[#000666]">
          Ojalanta
        </Link>
      </div>

      <main className="min-h-screen flex items-center justify-center p-4 md:p-12 pt-24 pb-12 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* ── LEFT PANEL ── */}
          <div className="hidden lg:flex flex-col justify-between bg-[#0d1b5e] p-12 rounded-2xl text-white overflow-hidden relative shadow-2xl">
            {/* Top */}
            <div className="relative z-20">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <FiShoppingBag size={22} className="text-emerald-400" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight mb-4 leading-tight">
                Your trusted<br />local marketplace
              </h2>
              <p className="text-indigo-200 text-sm leading-relaxed max-w-xs">
                Connect directly with verified independent sellers. Quality products, real people behind every store.
              </p>
            </div>

            {/* Trust features */}
            <div className="relative z-20 space-y-4 my-10">
              {[
                { icon: FiShield, label: 'Verified Vendors', desc: 'Every seller is screened before listing' },
                { icon: FiTruck,  label: 'Fast Delivery',    desc: 'Delivered in 2–5 days, fully tracked'  },
                { icon: FiStar,   label: '4.8 Avg Rating',   desc: 'Trusted by 180,000+ happy buyers'      },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{label}</p>
                    <p className="text-xs text-indigo-300 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom stats */}
            <div className="relative z-20 grid grid-cols-3 gap-3">
              {[['50K+', 'Products'], ['2.4K+', 'Vendors'], ['180K+', 'Buyers']].map(([n, l]) => (
                <div key={l} className="bg-white/10 rounded-xl p-3 text-center">
                  <p className="text-lg font-extrabold text-white">{n}</p>
                  <p className="text-[10px] text-indigo-300 mt-0.5">{l}</p>
                </div>
              ))}
            </div>

            {/* Decorative glow */}
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="flex flex-col gap-6">
            {/* Tab switcher */}
            <div className="inline-flex p-1 bg-white rounded-xl shadow-sm border border-gray-100 self-start">
              {[['login', t('signIn')], ['register', t('createAccount')]].map(([tab2, label]) => (
                <button key={tab2} onClick={() => setTab(tab2)}
                  className={`px-6 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    tab === tab2 ? 'bg-[#000666] text-white shadow-sm' : 'text-slate-500 hover:text-[#000666]'
                  }`}>
                  {label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {tab === 'login' ? (
                <motion.div key="login"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                  className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_8px_32px_-4px_rgba(0,6,102,0.08)] space-y-6 border border-slate-100">

                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Welcome Back</h2>
                    <p className="text-slate-500 text-sm">Sign in to your Ojalanta account.</p>
                  </div>

                  {/* Social buttons — commented out for now
                  <div className="grid grid-cols-2 gap-3">
                    <button className="flex items-center justify-center gap-2.5 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-sm font-semibold text-slate-700">
                      <FcGoogle size={18} /> Google
                    </button>
                    <button className="flex items-center justify-center gap-2.5 py-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-sm font-semibold text-slate-700">
                      <FaApple size={18} className="text-slate-800" /> Apple
                    </button>
                  </div>

                  <div className="relative">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">or with email</span>
                    </div>
                  </div>
                  */}

                  <form className="space-y-5" onSubmit={handleLogin}>
                    {formError && tab === 'login' && (
                      <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-xl">
                        {formError}
                      </div>
                    )}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Email Address</label>
                      <div className="relative">
                        <FiMail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type="email" placeholder="name@example.com"
                          value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                          className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] focus:bg-white transition-all text-sm outline-none" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
                        <a href="#" className="text-xs font-bold text-[#000666] hover:underline">Forgot password?</a>
                      </div>
                      <div className="relative">
                        <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input type={showPass ? 'text' : 'password'} placeholder="Enter your password"
                          value={loginPassword} onChange={e => setLoginPassword(e.target.value)}
                          className="w-full pl-11 pr-11 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] focus:bg-white transition-all text-sm outline-none" />
                        <button type="button" onClick={() => setShowPass(!showPass)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                          {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                        </button>
                      </div>
                    </div>
                    <button type="submit" disabled={submitting}
                      className="w-full py-4 bg-[#000666] text-white font-bold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-900 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                      {submitting ? 'Signing in…' : <> Sign In <FiArrowRight size={16} /> </>}
                    </button>
                  </form>
                </motion.div>

              ) : (
                <motion.div key="register"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}
                  className="bg-white p-8 md:p-10 rounded-2xl shadow-[0_8px_32px_-4px_rgba(0,6,102,0.08)] space-y-6 border border-slate-100">

                  <div>
                    <h2 className="text-2xl font-extrabold text-slate-800 mb-1">Create Account</h2>
                    <p className="text-slate-500 text-sm">Join the Ojalanta marketplace today.</p>
                  </div>

                  {/* Role selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">I want to</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { val: 'customer', label: 'Shop',       icon: FiShoppingBag, desc: 'Buy products' },
                        { val: 'vendor',   label: 'Sell',       icon: FiUser,        desc: 'Open a store' },
                      ].map(r => (
                        <button key={r.val} onClick={() => setRole(r.val)}
                          className={`p-4 border-2 rounded-xl text-left transition-all ${
                            role === r.val
                              ? 'border-[#000666] bg-indigo-50 text-[#000666]'
                              : 'border-slate-200 hover:border-slate-300 text-slate-600'
                          }`}>
                          <r.icon size={20} className="mb-2" />
                          <p className="text-sm font-bold">{r.label}</p>
                          <p className="text-[11px] opacity-60 mt-0.5">{r.desc}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <form className="space-y-4" onSubmit={handleRegister}>
                    {formError && tab === 'register' && (
                      <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-xl">
                        {formError}
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Full Name</label>
                        <input type="text" placeholder="John Doe" value={regName} onChange={e => setRegName(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] focus:bg-white transition-all text-sm outline-none" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Email</label>
                        <input type="email" placeholder="john@example.com" value={regEmail} onChange={e => setRegEmail(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] focus:bg-white transition-all text-sm outline-none" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Password</label>
                        <input type="password" placeholder="Enter password" value={regPassword} onChange={e => setRegPassword(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] focus:bg-white transition-all text-sm outline-none" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Confirm</label>
                        <input type="password" placeholder="Confirm password" value={regConfirm} onChange={e => setRegConfirm(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#000666]/20 focus:border-[#000666] focus:bg-white transition-all text-sm outline-none" />
                      </div>
                    </div>
                    <div className="flex items-start gap-3 pt-1">
                      <input type="checkbox" checked={regAgree} onChange={e => setRegAgree(e.target.checked)}
                        className="mt-1 w-4 h-4 rounded border-slate-300 accent-[#000666]" />
                      <p className="text-xs text-slate-500 leading-relaxed">
                        I agree to the <a href="#" className="text-[#000666] font-bold hover:underline">Terms of Service</a> and <a href="#" className="text-[#000666] font-bold hover:underline">Privacy Policy</a>.
                      </p>
                    </div>
                    <button type="submit" disabled={submitting}
                      className="w-full py-4 bg-[#000666] text-white font-bold rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-900 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
                      {submitting ? 'Creating account…' : <> Create Account <FiArrowRight size={16} /> </>}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-4">
                <a href="#" className="text-xs font-semibold text-slate-400 hover:text-[#000666] transition-colors">Privacy Policy</a>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <a href="#" className="text-xs font-semibold text-slate-400 hover:text-[#000666] transition-colors">Support</a>
              </div>
              <p className="text-xs text-slate-400">© 2026 Ojalanta</p>
            </div>
          </div>
        </div>
      </main>

      <SharedFooter />
    </div>
  );
}
