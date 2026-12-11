import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Tag,
  ArrowRight,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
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

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState(null);
  const navigate = useNavigate();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const progressPercent = Math.min(100, (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponMsg(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCartOpen(false)}
          className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col bg-[#FBF9F6] text-[#161213] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8DDD2] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#6B1D2F]" />
                <h2 className="font-display text-2xl font-semibold">Your Shopping Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-full p-2 text-[#5C5355] hover:bg-[#F4EDE5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            <div className="bg-[#F4EDE5] px-6 py-3 border-b border-[#E8DDD2]">
              <div className="flex items-center gap-2 text-xs text-[#161213]">
                <Truck className="h-4 w-4 text-[#6B1D2F]" />
                {remainingForFreeShipping > 0 ? (
                  <span>
                    Add <strong>{formatPrice(remainingForFreeShipping)}</strong> more for{' '}
                    <span className="text-[#6B1D2F] font-semibold">Complimentary Express Shipping</span>
                  </span>
                ) : (
                  <span className="font-medium text-[#6B1D2F]">
                    You&apos;ve unlocked Complimentary Express Shipping!
                  </span>
                )}
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E8DDD2]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-full bg-[#6B1D2F]"
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4EDE5] text-[#6B1D2F] mb-4">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold">Your bag is empty</h3>
                  <p className="mt-2 text-sm text-[#5C5355] max-w-xs">
                    Explore our sheer Italian tights, cashmere socks, and French lace stockings.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-6 rounded-full bg-[#161213] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                  >
                    Explore Collection
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={item.key}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      className="flex gap-4 border-b border-[#E8DDD2]/70 pb-5"
                    >
                      <Link
                        to={item.slug ? `/product/${item.slug}` : '/shop'}
                        onClick={() => setIsCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F4EDE5]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-medium text-[#161213] leading-snug">
                              {item.name}
                            </h4>
                            <p className="mt-0.5 text-xs text-[#5C5355]">
                              {item.color} · Size {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label="Remove item"
                            className="text-[#8C7F82] hover:text-[#6B1D2F] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#E8DDD2] bg-[#F4EDE5]/60">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, -1)}
                              className="p-1.5 text-[#161213] hover:text-[#6B1D2F] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, 1)}
                              className="p-1.5 text-[#161213] hover:text-[#6B1D2F] cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold">
                            {formatPrice(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="border-t border-[#E8DDD2] bg-[#F4EDE5]/60 px-6 py-5 space-y-4">
                {/* Promo Code */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#8C7F82]" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Promo code (try ARIHANT15)"
                      className="h-10 w-full rounded-lg border border-[#D8C7B8] bg-[#FBF9F6] pl-9 pr-3 text-xs focus:border-[#6B1D2F] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#161213] px-4 text-xs font-medium text-[#FBF9F6] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </form>

                {couponMsg && (
                  <p
                    className={`text-xs ${
                      couponMsg.ok ? 'text-[#6B1D2F]' : 'text-red-700'
                    }`}
                  >
                    {couponMsg.message}
                  </p>
                )}

                {appliedCoupon && (
                  <div className="flex items-center justify-between rounded-lg bg-[#F5DADF]/50 px-3 py-2 text-xs text-[#6B1D2F]">
                    <span className="font-medium">
                      Code {appliedCoupon.code} ({appliedCoupon.discountPercent}% off)
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="underline hover:no-underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C5355]">
                    <span>Subtotal</span>
                    <span>{formatPrice(cartSubtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#6B1D2F]">
                      <span>Privilege Discount</span>
                      <span>-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C5355]">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between border-t border-[#E8DDD2] pt-2 text-base font-semibold text-[#161213]">
                    <span>Estimated Total</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center rounded-full border border-[#161213] py-3 text-xs font-semibold uppercase tracking-wider text-[#161213] hover:bg-[#E8DDD2]/50 transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#6B1D2F] py-3 text-xs font-semibold uppercase tracking-wider text-[#FBF9F6] hover:bg-[#4F1321] transition-colors"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
