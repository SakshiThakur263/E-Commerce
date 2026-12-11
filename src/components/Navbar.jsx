import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ANNOUNCEMENTS = [
  'Complimentary Express Shipping across India on orders over ₹1,499 · Easy 30-Day Returns',
  'Winter Atelier Event · Enjoy 15% Off Sitewide with code LEORA15',
  'New Parisian Couture Collection · Ultra-Sheer 15D & Thermal Fleece Tights',
];

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'New Arrivals', to: '/shop?filter=new' },
  { label: 'Best Sellers', to: '/shop?filter=bestsellers' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, user } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const useTransparentHeroHeader = isHome && !scrolled;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* A. Announcement Bar */}
      <div className="bg-[#6B1D2F] text-[#FBF9F6] px-4 py-2 text-center text-[11px] sm:text-xs tracking-[0.12em] uppercase font-medium overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={announcementIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex items-center justify-center gap-2"
          >
            <Sparkles className="h-3 w-3 text-[#F5DADF] hidden sm:inline" />
            <span>{ANNOUNCEMENTS[announcementIndex]}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* B. Main Navigation Header */}
      <div
        className={`transition-all duration-300 ${
          useTransparentHeroHeader
            ? 'bg-[#161213]/35 backdrop-blur-md text-[#FBF9F6] border-b border-white/10'
            : 'bg-[#FBF9F6]/92 backdrop-blur-lg text-[#161213] border-b border-[#E8DDD2]/80 shadow-[0_4px_30px_rgba(22,18,19,0.04)]'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 -ml-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex flex-col items-start group">
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[0.16em] leading-none">
              LÉORA
            </span>
            <span
              className={`text-[9px] uppercase tracking-[0.28em] mt-0.5 transition-colors ${
                useTransparentHeroHeader ? 'text-[#F5DADF]' : 'text-[#6B1D2F]'
              }`}
            >
              Paris · Hosiery Atelier
            </span>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7 text-[13px] font-medium tracking-wide">
            {NAV_LINKS.map((item) => {
              const active =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname + location.search === item.to ||
                    (item.to === '/shop' &&
                      location.pathname === '/shop' &&
                      !location.search);

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={`relative py-1 transition-colors hover:opacity-75 ${
                    active ? 'font-semibold' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                        useTransparentHeroHeader ? 'bg-[#F5DADF]' : 'bg-[#6B1D2F]'
                      }`}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              to="/admin"
              title="Admin Dashboard"
              className={`hidden sm:inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium border transition-colors ${
                useTransparentHeroHeader
                  ? 'border-white/25 text-[#FBF9F6] hover:bg-white/10'
                  : 'border-[#E8DDD2] text-[#5C5355] hover:border-[#6B1D2F] hover:text-[#6B1D2F]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>

            <Link
              to="/account"
              aria-label="User account"
              className="relative p-2 rounded-full hover:bg-black/5 transition-colors"
            >
              <User className="h-[18px] w-[18px]" />
              {user.isAuthenticated && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#6B1D2F]" />
              )}
            </Link>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 rounded-full hover:bg-black/5 transition-colors"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D9A7B2] px-1 text-[10px] font-bold text-[#161213]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              className="relative p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6B1D2F] px-1 text-[10px] font-bold text-[#FBF9F6]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-80 max-w-[85vw] flex-col justify-between bg-[#FBF9F6] p-6 text-[#161213] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E8DDD2] pb-4">
                  <div>
                    <p className="font-display text-2xl font-semibold tracking-[0.16em]">
                      LÉORA
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B1D2F]">
                      Paris · Hosiery Atelier
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-full p-2 hover:bg-[#F4EDE5]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-3">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.label}
                      to={link.to}
                      className="rounded-xl px-3 py-2.5 text-base font-medium hover:bg-[#F4EDE5] hover:text-[#6B1D2F] transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <hr className="my-2 border-[#E8DDD2]" />
                  <Link
                    to="/account"
                    className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#F4EDE5]"
                  >
                    My Account &amp; Orders
                  </Link>
                  <Link
                    to="/wishlist"
                    className="rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#F4EDE5]"
                  >
                    Wishlist ({wishlist.length})
                  </Link>
                  <Link
                    to="/admin"
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#6B1D2F] hover:bg-[#F5DADF]/40"
                  >
                    Admin Dashboard
                  </Link>
                </nav>
              </div>

              <div className="rounded-2xl bg-[#F4EDE5] p-4 text-xs text-[#5C5355]">
                <p className="font-semibold text-[#161213]">Complimentary Shipping</p>
                <p className="mt-1">On all orders above ₹1,499 across India. Free 30-day returns.</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
