import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Facebook, Youtube, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Welcome to LÉORA! Use code LEORA15 for 15% off.');
    setEmail('');
  };

  return (
    <footer className="bg-[#161213] text-[#FBF9F6]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-[0.16em]">
                LÉORA
              </h3>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#D9A7B2] mt-1">
                Paris · Hosiery &amp; Intimates Atelier
              </p>
            </div>
            <p className="text-sm text-[#C8BFC1] leading-relaxed max-w-sm">
              Empowering women through effortless comfort, Italian-knit craftsmanship, and
              everyday elegance. Designed to feel like a second skin.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Instagram, label: 'Instagram', href: '#instagram' },
                { icon: Facebook, label: 'Facebook', href: '#facebook' },
                { icon: Youtube, label: 'YouTube', href: '#youtube' },
                { icon: Mail, label: 'Email', href: 'mailto:concierge@leorahosiery.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#E8DDD2] transition-colors hover:border-[#F5DADF] hover:bg-[#F5DADF] hover:text-[#161213]"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5DADF]">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8BFC1]">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=new" className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=bestsellers" className="hover:text-white transition-colors">
                  Best Sellers
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Tights" className="hover:text-white transition-colors">
                  Sheer Tights
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Stockings" className="hover:text-white transition-colors">
                  Lace Stockings
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-white transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5DADF]">
              Client Care
            </h4>
            <ul className="space-y-2.5 text-sm text-[#C8BFC1]">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Denier &amp; Size Guide
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-white transition-colors">
                  Store Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5DADF]">
              Join the LÉORA Club
            </h4>
            <p className="text-sm text-[#C8BFC1]">
              Receive 15% off your first order, early access to limited weaves, and Parisian styling notes.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center gap-2 pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="h-11 w-full rounded-lg border border-white/15 bg-white/5 px-4 text-sm text-[#FBF9F6] placeholder:text-[#8C7F82] focus:border-[#F5DADF] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-11 w-12 shrink-0 items-center justify-center rounded-lg bg-[#F5DADF] text-[#161213] transition-colors hover:bg-[#6B1D2F] hover:text-[#FBF9F6] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p className="text-[11px] text-[#8C7F82]">
              By subscribing, you agree to our Privacy Policy and Terms of Service.
            </p>
          </div>
        </div>

        {/* Bottom Legal & Payment Badges */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#8C7F82] md:flex-row">
          <p>© {new Date().getFullYear()} LÉORA Hosiery Atelier. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/about" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Cookie Settings
            </Link>
          </div>
          <div className="flex items-center gap-2">
            {['UPI', 'RUPAY', 'VISA', 'MASTERCARD', 'NETBANKING', 'COD'].map((method) => (
              <span
                key={method}
                className="rounded border border-white/15 bg-white/5 px-2 py-1 text-[10px] font-semibold tracking-wider text-[#E8DDD2]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
