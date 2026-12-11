import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function CartPage() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    cartSubtotal,
    discountAmount,
    shippingCost,
    cartTotal,
    FREE_SHIPPING_THRESHOLD,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [couponFeedback, setCouponFeedback] = useState(null);

  const handleApply = (e) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = applyCoupon(couponCode);
    setCouponFeedback(res);
    if (res.ok) setCouponCode('');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
          Your Selection
        </p>
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-[#161213]">
          Shopping Bag
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl bg-[#F4EDE5]/60 border border-[#E8DDD2] py-20 px-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5DADF]/60 text-[#6B1D2F]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold">Your shopping bag is empty</h2>
          <p className="mt-2 text-sm text-[#5C5355] max-w-md mx-auto">
            Discover ultra-sheer Italian tights, lace stay-ups, and cashmere lounge socks.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#161213] px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] hover:bg-[#6B1D2F] transition-colors"
          >
            Continue Shopping <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-5">
            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col sm:flex-row gap-5 rounded-3xl bg-white p-5 border border-[#E8DDD2]"
              >
                <Link
                  to={item.slug ? `/product/${item.slug}` : '/shop'}
                  className="h-32 w-24 sm:h-36 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-[#F4EDE5]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#161213]">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#5C5355]">
                        Shade: <span className="font-medium text-[#161213]">{item.color}</span> · Size:{' '}
                        <span className="font-medium text-[#161213]">{item.size}</span>
                      </p>
                      <p className="mt-1 text-xs text-[#8C7F82]">{formatPrice(item.price)} each</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="rounded-full p-2 text-[#8C7F82] hover:bg-[#F4EDE5] hover:text-[#6B1D2F] transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-[#D8C7B8] bg-[#FBF9F6]">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, -1)}
                        className="p-2 hover:text-[#6B1D2F] cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3.5 text-sm font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.key, 1)}
                        className="p-2 hover:text-[#6B1D2F] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-lg font-semibold text-[#161213]">
                      {formatPrice(item.price * item.qty)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl bg-[#F4EDE5]/75 p-7 border border-[#E8DDD2] space-y-5">
              <h2 className="font-display text-2xl font-semibold text-[#161213]">
                Order Summary
              </h2>

              <form onSubmit={handleApply} className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#5C5355]">
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8C7F82]" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="ARIHANT15 or BLUSH20"
                      className="h-11 w-full rounded-xl border border-[#D8C7B8] bg-white pl-9 pr-3 text-xs focus:border-[#6B1D2F] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#161213] px-4 text-xs font-semibold text-white hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`text-xs ${
                      couponFeedback.ok ? 'text-[#6B1D2F]' : 'text-red-700'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
                {appliedCoupon && (
                  <div className="flex items-center justify-between rounded-xl bg-[#F5DADF]/60 px-3 py-2 text-xs text-[#6B1D2F]">
                    <span className="font-semibold">
                      {appliedCoupon.code} (-{appliedCoupon.discountPercent}%)
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </form>

              <div className="space-y-2.5 border-t border-[#D8C7B8] pt-4 text-sm">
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
                  <span>Express Shipping</span>
                  <span>
                    {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-[11px] text-[#6B1D2F]">
                    Add {formatPrice(FREE_SHIPPING_THRESHOLD - cartSubtotal)} more for free shipping.
                  </p>
                )}
                <div className="flex justify-between border-t border-[#D8C7B8] pt-3 text-lg font-semibold text-[#161213]">
                  <span>Total</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#6B1D2F] text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] hover:bg-[#4F1321] transition-colors"
              >
                Proceed to Checkout <ArrowRight className="h-4 w-4" />
              </Link>

              <div className="space-y-2 pt-2 text-xs text-[#5C5355]">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-[#6B1D2F]" />
                  <span>Discreet luxury gift-ready packaging</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#6B1D2F]" />
                  <span>256-bit SSL encrypted payment gateway</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
