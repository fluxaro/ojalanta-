import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMail, FiLock, FiArrowRight, FiEye, FiEyeOff,
  FiUser, FiShoppingBag, FiShield, FiTruck, FiStar, FiCheck
} from 'react-icons/fi';
import SharedFooter from '../components/SharedFooter';
import { useAuth } from '../context/AuthContext';
import { useLocale } from '../context/LocaleContext';
import Logo from '../components/Logo';

// Warm amber-brown — not harsh orange, not cold navy
const BRAND = '#FFAC1C'; // [#FFAC1C] — rich, warm, readable

export default function LoginPage() {
  const [tab,         setTab]         = useState('login');
  const [role,        setRole]        = useState('customer');
  const [showPass,    setShowPass]    = useState(false);
  const [loginEmail,  setLoginEmail]  = useState('');
  const [loginPass,   setLoginPass]   = useState('');
  const [regName,     setRegName]     = useState('');
  const [regEmail,    setRegEmail]    = useState('');
  const [regPass,     setRegPass]     = useState('');
  const [regConfirm,  setRegConfirm]  = useState('');
  const [regAgree,    setRegAgree]    = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [formError,   setFormError]   = useState('');

  const { login, register } = useAuth();
  const { t } = useLocale();
  const navigate = useNavigate();

  const handleLogin = async e => {
    e.preventDefault();
    setFormError('');
    if (!loginEmail || !loginPass) { setFormError('Please fill in all fields.'); return; }
    setSubmitting(true);
    try { await login(loginEmail, loginPass); navigate('/dashboard'); }
    catch (err) { setFormError(err.message || 'Login failed. Please try again.'); }
    finally { setSubmitting(false); }
  };

  const handleRegister = async e => {
    e.preventDefault();
    setFormError('');
    if (!regName || !regEmail || !regPass) { setFormError('Please fill in all fields.'); return; }
    if (regPass !== regConfirm) { setFormError('Passwords do not match.'); return; }
    if (!regAgree) { setFormError('Please accept the terms.'); return; }
    setSubmitting(true);
    try { await register(regName, regEmail, regPass, role); navigate('/dashboard'); }
    catch (err) { setFormError(err.message || 'Registration failed. Please try again.'); }
    finally { setSubmitting(false); }
  };

  const inputCls = "w-full px-4 py-3.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#FFAC1C]/20 focus:border-[#FFAC1C] focus:bg-white transition-all text-sm outline-none text-gray-800 placeholder-gray-400";
  const labelCls = "text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1.5";

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top bar */}
      <div className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-3">
        <Link to="/"><Logo size="md" /></Link>
      </div>

      <main className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-0 rounded-3xl overflow-hidden shadow-xl border border-gray-100">

          {/* ── LEFT — brand panel ── */}
          <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden"
            style={{ backgroundColor: '#FFAC1C' }}>

            {/* Logo */}
            <div className="relative z-10">
              <Logo size="md" dark />
              <div className="mt-10">
                <h2 className="text-3xl font-extrabold text-gray-900 leading-tight mb-3">
                  Nigeria's trusted<br />local marketplace
                </h2>
                <p className="text-gray-800 text-sm leading-relaxed max-w-xs">
                  Shop directly from verified independent sellers. Real people, quality products, fast delivery.
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="relative z-10 space-y-4 my-8">
              {[
                { icon: FiShield, label: 'Verified Vendors',  desc: 'Every seller is screened' },
                { icon: FiTruck,  label: 'Fast Delivery',     desc: '2–5 days, fully tracked'  },
                { icon: FiStar,   label: '4.8 Avg Rating',    desc: '180,000+ happy buyers'    },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-center gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-black/10 flex items-center justify-center shrink-0">
                    <Icon size={15} className="text-gray-900" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900 leading-none">{label}</p>
                    <p className="text-xs text-gray-800 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="relative z-10 grid grid-cols-3 gap-2">
              {[['50K+', 'Products'], ['2.4K+', 'Vendors'], ['180K+', 'Buyers']].map(([n, l]) => (
                <div key={l} className="bg-black/10 rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-gray-900">{n}</p>
                  <p className="text-[10px] text-gray-800 mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — form panel ── */}
          <div className="bg-white flex flex-col justify-center p-8 md:p-12">

            {/* Tab switcher */}
            <div className="flex p-1 bg-gray-100 rounded-2xl mb-8 border border-gray-200">
              {[['login', t('signIn')], ['register', t('createAccount')]].map(([key, label]) => (
                <button key={key} onClick={() => { setTab(key); setFormError(''); }}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    tab === key
                      ? 'bg-white text-gray-900 shadow-sm border border-gray-200'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}>
                  {label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {tab === 'login' ? (
                <motion.div key="login"
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.18 }}>

                  <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Welcome back</h2>
                  <p className="text-gray-500 text-sm mb-7">Sign in to your Ojalanta account.</p>

                  {formError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-xl mb-5">
                      {formError}
                    </div>
                  )}

                  <form className="space-y-5" onSubmit={handleLogin}>
                    <div>
                      <label className={labelCls}>Email Address</label>
                      <div className="relative">
                        <FiMail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="email" placeholder="name@example.com"
                          value={loginEmail} onChange={e => setLoginEmail(e.target.value)}
                          className={`${inputCls} pl-11`} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className={labelCls.replace('mb-1.5', '')}>Password</label>
                        <a href="#" className="text-xs font-bold text-[#FFAC1C] hover:text-[#e09800] hover:underline">Forgot password?</a>
                      </div>
                      <div className="relative">
                        <FiLock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type={showPass ? 'text' : 'password'} placeholder="Enter your password"
                          value={loginPass} onChange={e => setLoginPass(e.target.value)}
                          className={`${inputCls} pl-11 pr-11`} />
                        <button type="button" onClick={() => setShowPass(s => !s)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                          {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                        </button>
                      </div>
                    </div>
                    <button type="submit" disabled={submitting}
                      className="w-full py-3.5 rounded-xl font-bold text-sm text-gray-900 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60"
                      style={{ backgroundColor: '#FFAC1C' }}>
                      {submitting ? 'Signing in…' : <>{t('signIn')} <FiArrowRight size={15} /></>}
                    </button>
                  </form>

                  <p className="text-center text-xs text-gray-400 mt-6">
                    Don't have an account?{' '}
                    <button onClick={() => setTab('register')} className="font-bold text-[#FFAC1C] hover:underline">
                      {t('createAccount')}
                    </button>
                  </p>
                </motion.div>

              ) : (
                <motion.div key="register"
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.18 }}>

                  <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Create account</h2>
                  <p className="text-gray-500 text-sm mb-6">Join the Ojalanta marketplace today.</p>

                  {/* Role selector */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { val: 'customer', label: 'I want to Shop', icon: FiShoppingBag, desc: 'Buy from vendors' },
                      { val: 'vendor',   label: 'I want to Sell', icon: FiUser,        desc: 'Open a store'    },
                    ].map(r => (
                      <button key={r.val} type="button" onClick={() => setRole(r.val)}
                        className={`p-4 rounded-2xl text-left transition-all border-2 relative ${
                          role === r.val
                            ? 'border-[#e09800] bg-[#fff8e6]'
                            : 'border-gray-100 bg-gray-50 hover:border-[#fde9a0]'
                        }`}>
                        {role === r.val && (
                          <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#e09800] flex items-center justify-center">
                            <FiCheck size={11} className="text-white" />
                          </span>
                        )}
                        <r.icon size={18} className={`mb-2 ${role === r.val ? 'text-[#e09800]' : 'text-gray-400'}`} />
                        <p className={`text-sm font-bold ${role === r.val ? 'text-[#b87800]' : 'text-gray-700'}`}>{r.label}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{r.desc}</p>
                      </button>
                    ))}
                  </div>

                  {formError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-4 py-3 rounded-xl mb-4">
                      {formError}
                    </div>
                  )}

                  <form className="space-y-4" onSubmit={handleRegister}>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Full Name</label>
                        <input type="text" placeholder="John Doe" value={regName}
                          onChange={e => setRegName(e.target.value)} className={inputCls} />
                      </div>
                      <div>
                        <label className={labelCls}>Email</label>
                        <input type="email" placeholder="john@example.com" value={regEmail}
                          onChange={e => setRegEmail(e.target.value)} className={inputCls} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className={labelCls}>Password</label>
                        <input type="password" placeholder="Create password" value={regPass}
                          onChange={e => setRegPass(e.target.value)} className={inputCls} />
                      </div>
                      <div>
                        <label className={labelCls}>Confirm</label>
                        <input type="password" placeholder="Repeat password" value={regConfirm}
                          onChange={e => setRegConfirm(e.target.value)} className={inputCls} />
                      </div>
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" checked={regAgree} onChange={e => setRegAgree(e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded accent-[#FFAC1C] shrink-0" />
                      <p className="text-xs text-gray-500 leading-relaxed">
                        I agree to the{' '}
                        <a href="#" className="text-[#FFAC1C] font-bold hover:underline">Terms of Service</a>
                        {' '}and{' '}
                        <a href="#" className="text-[#FFAC1C] font-bold hover:underline">Privacy Policy</a>.
                      </p>
                    </label>
                    <button type="submit" disabled={submitting}
                      className="w-full py-3.5 rounded-xl font-bold text-sm text-gray-900 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-60"
                      style={{ backgroundColor: '#FFAC1C' }}>
                      {submitting ? 'Creating account…' : <>{t('createAccount')} <FiArrowRight size={15} /></>}
                    </button>
                  </form>

                  <p className="text-center text-xs text-gray-400 mt-5">
                    Already have an account?{' '}
                    <button onClick={() => setTab('login')} className="font-bold text-[#FFAC1C] hover:underline">
                      {t('signIn')}
                    </button>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <a href="#" className="text-xs text-gray-400 hover:text-[#FFAC1C] transition-colors">Privacy</a>
                <a href="#" className="text-xs text-gray-400 hover:text-[#FFAC1C] transition-colors">Support</a>
              </div>
              <p className="text-xs text-gray-300">© 2026 Ojalanta</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
