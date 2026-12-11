import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Heart,
  ShoppingBag,
  Ruler,
  Truck,
  ShieldCheck,
  MapPin,
  Plus,
  Minus,
  ChevronDown,
  X,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { formatPrice } from '../utils/currency';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isWishlisted, addProductReview } = useStore();

  const product = products.find((p) => p.slug === slug) || products[0];

  const [activeImage, setActiveImage] = useState(0);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50, active: false });
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [fabricOpen, setFabricOpen] = useState(true);

  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState(null);

  const [reviewForm, setReviewForm] = useState({ author: '', title: '', comment: '', rating: 5 });

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedColor(product.colors?.[0]?.name || '');
      setSelectedSize(product.sizes?.[1] || product.sizes?.[0] || 'M');
      setQty(1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product?.id]);

  if (!product) return null;

  const wishlisted = isWishlisted(product.id);
  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(products.filter((p) => p.id !== product.id && p.category !== product.category))
    .slice(0, 4);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y, active: true });
  };

  const checkPincode = (e) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setDeliveryResult({
        ok: false,
        text: 'Please enter a valid 6-digit Indian PIN code (e.g. 400001 or 110001).',
      });
      return;
    }
    setDeliveryResult({
      ok: true,
      text: `Express courier & COD available to PIN ${cleaned} — Estimated delivery in 2–4 business days.`,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      qty,
      openDrawer: false,
    });
    navigate('/checkout');
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) return;
    addProductReview(product.id, reviewForm);
    setReviewForm({ author: '', title: '', comment: '', rating: 5 });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs text-[#8C7F82]">
        <Link to="/" className="hover:text-[#161213]">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#161213]">Shop</Link>
        <span>/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#161213]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-[#161213] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Gallery with Hover Zoom */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-24 shrink-0">
            {product.images?.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-[3/4] w-20 sm:w-full overflow-hidden rounded-xl border-2 transition-all cursor-pointer shrink-0 ${
                  activeImage === idx
                    ? 'border-[#6B1D2F] shadow-md'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>

          {/* Main Zoomable Image */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomPos((p) => ({ ...p, active: false }))}
            className="relative flex-1 aspect-[3/4] overflow-hidden rounded-3xl bg-[#F4EDE5] border border-[#E8DDD2] cursor-zoom-in"
          >
            <img
              src={product.images?.[activeImage] || product.images?.[0]}
              alt={product.name}
              style={{
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                transform: zoomPos.active ? 'scale(1.65)' : 'scale(1)',
              }}
              className="h-full w-full object-cover object-top transition-transform duration-200 ease-out"
            />
            {product.discountPercent > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-[#6B1D2F] px-3.5 py-1 text-xs font-semibold text-[#FBF9F6]">
                Save {product.discountPercent}%
              </span>
            )}
            <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-[#FBF9F6]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#5C5355] backdrop-blur-md">
              Hover to zoom
            </span>
          </div>
        </div>

        {/* Details Column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B1D2F]">
              {product.collection} · {product.denier}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#161213]">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-semibold text-[#161213]">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-base text-[#8C7F82] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Star className="h-4 w-4 fill-[#D9A7B2] text-[#D9A7B2]" />
                <span className="font-semibold">{product.rating}</span>
                <span className="text-[#8C7F82]">({product.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#5C5355] leading-relaxed">{product.description}</p>

          {/* Color Selector */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5355]">
              Shade: <span className="text-[#161213]">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              {product.colors?.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all cursor-pointer ${
                    selectedColor === c.name
                      ? 'border-[#6B1D2F] bg-[#F5DADF]/35 font-semibold text-[#161213]'
                      : 'border-[#E8DDD2] bg-white text-[#5C5355] hover:border-[#6B1D2F]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector + Size Guide */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5C5355]">
                Select Size: <span className="text-[#161213]">{selectedSize}</span>
              </p>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B1D2F] hover:underline cursor-pointer"
              >
                <Ruler className="h-3.5 w-3.5" /> Size &amp; Fit Guide
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes?.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`min-w-[52px] rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                    selectedSize === sz
                      ? 'border-[#161213] bg-[#161213] text-[#FBF9F6]'
                      : 'border-[#D8C7B8] bg-white text-[#161213] hover:border-[#6B1D2F]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart + Buy Now */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-[#D8C7B8] bg-white px-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2 hover:text-[#6B1D2F] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-2 hover:text-[#6B1D2F] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(product, { size: selectedSize, color: selectedColor, qty })
                }
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#161213] text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] transition-colors hover:bg-[#6B1D2F] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  wishlisted
                    ? 'border-[#6B1D2F] bg-[#6B1D2F] text-white'
                    : 'border-[#D8C7B8] text-[#161213] hover:border-[#6B1D2F]'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex h-12 w-full items-center justify-center rounded-full bg-[#6B1D2F] text-xs font-semibold uppercase tracking-widest text-[#FBF9F6] transition-colors hover:bg-[#4F1321] cursor-pointer"
            >
              Buy Now — Express Checkout
            </button>
          </div>

          {/* Pincode / Delivery Checker */}
          <div className="rounded-2xl bg-[#F4EDE5]/70 p-4 border border-[#E8DDD2]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#161213]">
              <MapPin className="h-4 w-4 text-[#6B1D2F]" />
              <span>Check Delivery Availability</span>
            </div>
            <form onSubmit={checkPincode} className="mt-2.5 flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter 6-digit PIN code (e.g. 400001 or 110001)"
                className="h-10 flex-1 rounded-xl border border-[#D8C7B8] bg-white px-3.5 text-xs focus:border-[#6B1D2F] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#161213] px-4 text-xs font-semibold text-white hover:bg-[#6B1D2F] transition-colors cursor-pointer"
              >
                Check
              </button>
            </form>
            {deliveryResult && (
              <p
                className={`mt-2 flex items-center gap-1.5 text-xs ${
                  deliveryResult.ok ? 'text-[#6B1D2F]' : 'text-red-700'
                }`}
              >
                {deliveryResult.ok && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                {deliveryResult.text}
              </p>
            )}
          </div>

          {/* Fabric & Care Details */}
          <div className="border-t border-[#E8DDD2] pt-4">
            <button
              type="button"
              onClick={() => setFabricOpen((o) => !o)}
              className="flex w-full items-center justify-between py-2 text-sm font-semibold text-[#161213] cursor-pointer"
            >
              <span>Fabric, Craft &amp; Care Details</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${fabricOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {fabricOpen && product.fabricDetails && (
              <dl className="mt-2 space-y-2 text-xs text-[#5C5355]">
                <div>
                  <dt className="font-semibold text-[#161213]">Composition:</dt>
                  <dd>{product.fabricDetails.composition}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#161213]">Construction:</dt>
                  <dd>{product.fabricDetails.finish}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#161213]">Care Instructions:</dt>
                  <dd>{product.fabricDetails.care}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#161213]">Origin:</dt>
                  <dd>{product.fabricDetails.origin}</dd>
                </div>
              </dl>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#5C5355]">
            <div className="flex items-center gap-2 rounded-xl bg-[#F4EDE5]/60 p-3">
              <Truck className="h-4 w-4 text-[#6B1D2F]" />
              <span>Free Shipping ₹1,499+</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-[#F4EDE5]/60 p-3">
              <ShieldCheck className="h-4 w-4 text-[#6B1D2F]" />
              <span>30-Day Fit Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-20 border-t border-[#E8DDD2] pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B1D2F]">
              Verified Impressions
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#161213]">
              Customer Reviews ({product.reviewCount})
            </h2>
            <p className="mt-2 text-sm text-[#5C5355]">
              Average rating <strong>{product.rating} / 5.0</strong> across verified wears.
            </p>

            {/* Add Review Form */}
            <form
              onSubmit={submitReview}
              className="mt-6 space-y-3 rounded-2xl bg-[#F4EDE5]/70 p-5 border border-[#E8DDD2]"
            >
              <h3 className="text-sm font-semibold text-[#161213]">Write a Review</h3>
              <input
                type="text"
                required
                placeholder="Your name"
                value={reviewForm.author}
                onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3.5 text-xs focus:border-[#6B1D2F] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Headline (e.g. Effortless everyday sheer)"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                className="h-10 w-full rounded-xl border border-[#D8C7B8] bg-white px-3.5 text-xs focus:border-[#6B1D2F] focus:outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Share your thoughts on fit, softness, and shade..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="w-full rounded-xl border border-[#D8C7B8] bg-white p-3.5 text-xs focus:border-[#6B1D2F] focus:outline-none"
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= reviewForm.rating
                            ? 'fill-[#6B1D2F] text-[#6B1D2F]'
                            : 'text-[#D8C7B8]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#161213] px-5 py-2 text-xs font-semibold text-white hover:bg-[#6B1D2F] transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {(product.reviews || []).length === 0 ? (
              <div className="rounded-2xl bg-[#F4EDE5]/50 p-8 text-center text-sm text-[#5C5355]">
                Be the first to review this piece using the form on the left.
              </div>
            ) : (
              product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-2xl bg-white p-6 border border-[#E8DDD2]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#D9A7B2] text-[#D9A7B2]" />
                      ))}
                    </div>
                    <span className="text-xs text-[#8C7F82]">{rev.date}</span>
                  </div>
                  {rev.title && (
                    <h4 className="mt-2 text-sm font-semibold text-[#161213]">{rev.title}</h4>
                  )}
                  <p className="mt-1.5 text-sm text-[#5C5355] leading-relaxed">{rev.comment}</p>
                  <p className="mt-3 text-xs font-medium text-[#6B1D2F]">
                    {rev.author} · Verified Buyer
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-20 border-t border-[#E8DDD2] pt-14">
        <h2 className="font-display text-3xl font-semibold text-[#161213] mb-8">
          Complete the Look
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#FBF9F6] p-6 sm:p-8 shadow-2xl border border-[#E8DDD2]"
            >
              <div className="flex items-center justify-between border-b border-[#E8DDD2] pb-3">
                <h3 className="font-display text-2xl font-semibold">Arihant Hosiery Size &amp; Fit Guide</h3>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  className="rounded-full p-1.5 hover:bg-[#F4EDE5] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-xs text-[#5C5355]">
                If you fall between two sizes, we recommend sizing up for effortless drape and
                maximum waistband comfort.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E8DDD2] text-[#6B1D2F] uppercase tracking-wider">
                      <th className="py-2.5">Size</th>
                      <th className="py-2.5">Height</th>
                      <th className="py-2.5">Weight</th>
                      <th className="py-2.5">India / UK Size</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8DDD2]/60 text-[#161213]">
                    {[
                      ['XS', '4\'11" – 5\'3"', '43 – 52 kg', 'UK 6 / XS'],
                      ['S', '5\'1" – 5\'6"', '50 – 60 kg', 'UK 8–10 / S'],
                      ['M', '5\'4" – 5\'9"', '59 – 72 kg', 'UK 12–14 / M'],
                      ['L', '5\'6" – 5\'11"', '70 – 84 kg', 'UK 16 / L'],
                      ['XL', '5\'7" – 6\'1"', '82 – 100 kg', 'UK 18–20 / XL'],
                    ].map(([sz, ht, wt, us]) => (
                      <tr key={sz}>
                        <td className="py-2.5 font-semibold">{sz}</td>
                        <td className="py-2.5">{ht}</td>
                        <td className="py-2.5">{wt}</td>
                        <td className="py-2.5">{us}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
