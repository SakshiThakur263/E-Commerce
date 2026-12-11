import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, Heart, LogOut, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function AccountPage() {
  const { user, login, logout, orders, wishlist } = useStore();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('ananya.sharma@ateliermail.in');
  const [name, setName] = useState('Ananya Sharma');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ email, name: mode === 'register' ? name : 'Ananya Sharma', role: 'customer' });
  };

  if (!user.isAuthenticated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md px-4 py-16"
      >
        <div className="rounded-3xl bg-white p-8 border border-[#E8DDD2] shadow-lg">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F] text-center">
            Arihant Hosiery Client Club
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-center text-[#161213]">
            {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
          </h1>

          <div className="mt-5 grid grid-cols-2 rounded-full bg-[#F4EDE5] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-full py-2 transition-colors cursor-pointer ${
                mode === 'login' ? 'bg-[#161213] text-white' : 'text-[#5C5355]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-full py-2 transition-colors cursor-pointer ${
                mode === 'register' ? 'bg-[#161213] text-white' : 'text-[#5C5355]'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#5C5355] mb-1">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C5355] mb-1">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-12 w-full rounded-full bg-[#6B1D2F] text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#4F1321] transition-colors cursor-pointer"
            >
              {mode === 'login' ? 'Sign In' : 'Join Atelier Club'}
            </button>
          </form>

          <div className="mt-6 border-t border-[#E8DDD2] pt-4 text-center">
            <button
              type="button"
              onClick={() =>
                login({ email: 'admin@arihanthosiery.in', name: 'Arihant Store Director', role: 'admin' })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B1D2F] hover:underline cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" /> Quick Demo Sign-In as Atelier VIP
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-[#F4EDE5]/75 p-7 border border-[#E8DDD2]">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#6B1D2F] text-white">
            <User className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B1D2F]">
              Atelier VIP Member
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#161213]">{user.name}</h1>
            <p className="text-xs text-[#5C5355]">{user.email}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#161213] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#6B1D2F] transition-colors"
          >
            <ShieldCheck className="h-3.5 w-3.5" /> Open Admin Dashboard
          </Link>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D8C7B8] bg-white px-5 py-2.5 text-xs font-semibold text-[#161213] hover:border-[#6B1D2F] cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 border border-[#E8DDD2]">
          <Package className="h-5 w-5 text-[#6B1D2F]" />
          <p className="mt-3 text-2xl font-semibold">{orders.length}</p>
          <p className="text-xs text-[#5C5355]">Recent Atelier Orders</p>
        </div>
        <Link
          to="/wishlist"
          className="rounded-2xl bg-white p-6 border border-[#E8DDD2] hover:border-[#6B1D2F] transition-colors"
        >
          <Heart className="h-5 w-5 text-[#6B1D2F]" />
          <p className="mt-3 text-2xl font-semibold">{wishlist.length}</p>
          <p className="text-xs text-[#5C5355]">Saved Wishlist Pieces</p>
        </Link>
        <div className="rounded-2xl bg-white p-6 border border-[#E8DDD2]">
          <Sparkles className="h-5 w-5 text-[#6B1D2F]" />
          <p className="mt-3 text-2xl font-semibold">ARIHANT15</p>
          <p className="text-xs text-[#5C5355]">Active VIP Member Code (15% Off)</p>
        </div>
      </div>

      {/* Order History */}
      <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E8DDD2]">
        <h2 className="font-display text-2xl font-semibold mb-5">Order History</h2>
        <div className="space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-[#FBF9F6] p-4 border border-[#E8DDD2]"
            >
              <div>
                <p className="text-sm font-semibold text-[#161213]">{ord.id}</p>
                <p className="text-xs text-[#5C5355]">
                  {ord.date} · {ord.items.length} item(s) · {ord.address}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="rounded-full bg-[#F5DADF]/70 px-3 py-1 text-xs font-semibold text-[#6B1D2F]">
                  {ord.status}
                </span>
                <span className="text-sm font-semibold">{formatPrice(ord.total)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
