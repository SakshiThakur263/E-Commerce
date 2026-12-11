import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CreditCard,
  Lock,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function CheckoutPage() {
  const {
    cart,
    cartSubtotal,
    discountAmount,
    shippingCost,
    cartTotal,
    placeOrder,
    user,
  } = useStore();

  const [form, setForm] = useState({
    fullName: user.isAuthenticated ? user.name : '',
    email: user.isAuthenticated ? user.email : '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    paymentMethod: 'UPI',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });

  const [placedOrder, setPlacedOrder] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = placeOrder(form);
    setPlacedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (placedOrder) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-2xl px-4 py-20 text-center"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5DADF] text-[#6B1D2F]">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-[#6B1D2F]">
          Merci · Order Confirmed
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#161213]">
          Thank You, {placedOrder.customerName}
        </h1>
        <p className="mt-3 text-sm text-[#5C5355]">
          Your Arihant Hosiery parcel is being lovingly prepared. Order reference{' '}
          <strong className="text-[#161213]">{placedOrder.id}</strong> has been sent to{' '}
          <strong>{placedOrder.customerEmail}</strong>.
        </p>

        <div className="mt-8 rounded-3xl bg-[#F4EDE5]/70 p-6 border border-[#E8DDD2] text-left space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-[#5C5355]">Shipping Destination</span>
            <span className="font-medium text-right">{placedOrder.address}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5C5355]">Payment Method</span>
            <span className="font-medium">{placedOrder.paymentMethod}</span>
          </div>
          <div className="flex justify-between border-t border-[#D8C7B8] pt-3 text-base font-semibold">
            <span>Total Paid</span>
            <span className="text-[#6B1D2F]">{formatPrice(placedOrder.total)}</span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/shop"
            className="rounded-full bg-[#161213] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white hover:bg-[#6B1D2F] transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            to="/account"
            className="rounded-full border border-[#161213] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#161213] hover:bg-[#F4EDE5] transition-colors"
          >
            View Order History
          </Link>
        </div>
      </motion.div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-semibold">Your bag is empty</h1>
        <p className="mt-2 text-sm text-[#5C5355]">Add pieces to your bag before checking out.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-[#161213] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white"
        >
          Return to Boutique
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#6B1D2F] hover:underline mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Shopping Bag
      </Link>

      <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#161213] mb-10">
        Atelier Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form Fields */}
        <div className="lg:col-span-7 space-y-8">
          {/* Customer Details */}
          <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E8DDD2] space-y-4">
            <h2 className="font-display text-2xl font-semibold">1. Client Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Ananya Sharma"
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="ananya@ateliermail.in"
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98201 54321"
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E8DDD2] space-y-4">
            <h2 className="font-display text-2xl font-semibold">2. Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                  House / Flat No., Building &amp; Street *
                </label>
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="14 Pali Hill, Bandra West"
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1.5">City *</label>
                <input
                  required
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Mumbai"
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                  PIN Code *
                </label>
                <input
                  required
                  type="text"
                  maxLength={6}
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  placeholder="400050"
                  className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Structure */}
          <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#E8DDD2] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold">3. Payment Method</h2>
              <span className="inline-flex items-center gap-1 text-xs text-[#6B1D2F] font-medium">
                <Lock className="h-3.5 w-3.5" /> Encrypted Gateway Ready
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'UPI', label: 'UPI / QR', icon: Wallet },
                { id: 'Card', label: 'Card / RuPay', icon: CreditCard },
                { id: 'COD', label: 'Cash on Delivery', icon: Sparkles },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: m.id })}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl border p-3.5 text-xs font-semibold transition-all cursor-pointer ${
                    form.paymentMethod === m.id
                      ? 'border-[#6B1D2F] bg-[#F5DADF]/40 text-[#161213]'
                      : 'border-[#E8DDD2] text-[#5C5355] hover:border-[#6B1D2F]'
                  }`}
                >
                  <m.icon className="h-4 w-4 text-[#6B1D2F]" />
                  {m.label}
                </button>
              ))}
            </div>

            {form.paymentMethod === 'Card' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                    Card Number
                  </label>
                  <input
                    required
                    type="text"
                    value={form.cardNumber}
                    onChange={(e) => setForm({ ...form, cardNumber: e.target.value })}
                    placeholder="4242 •••• •••• 4242"
                    className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1.5">
                    Expiration (MM/YY)
                  </label>
                  <input
                    required
                    type="text"
                    value={form.expiry}
                    onChange={(e) => setForm({ ...form, expiry: e.target.value })}
                    placeholder="09/29"
                    className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5355] mb-1.5">CVC</label>
                  <input
                    required
                    type="text"
                    value={form.cvc}
                    onChange={(e) => setForm({ ...form, cvc: e.target.value })}
                    placeholder="842"
                    className="h-11 w-full rounded-xl border border-[#D8C7B8] px-4 text-sm focus:border-[#6B1D2F] focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-3xl bg-[#F4EDE5]/75 p-7 border border-[#E8DDD2] space-y-5">
            <h2 className="font-display text-2xl font-semibold">Order Summary</h2>
            <div className="divide-y divide-[#E8DDD2] max-h-80 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.key} className="flex items-center gap-3.5 py-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-14 rounded-xl object-cover bg-white"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#161213] truncate">{item.name}</p>
                    <p className="text-xs text-[#5C5355]">
                      {item.color} · {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <p className="text-sm font-semibold">{formatPrice(item.price * item.qty)}</p>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[#D8C7B8] pt-4 text-sm">
              <div className="flex justify-between text-[#5C5355]">
                <span>Subtotal</span>
                <span>{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#6B1D2F]">
                  <span>Discount</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5C5355]">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</span>
              </div>
              <div className="flex justify-between border-t border-[#D8C7B8] pt-3 text-lg font-semibold">
                <span>Total (incl. GST)</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#6B1D2F] text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] shadow-lg hover:bg-[#4F1321] transition-colors cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" /> Complete Order — {formatPrice(cartTotal)}
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
}
